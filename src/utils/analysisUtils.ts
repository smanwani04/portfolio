import { Product, RoutineItem, SkinLog } from '../models/types';

export type ProductEffectVerdict = 'not_enough_data' | 'likely_helping' | 'no_clear_effect' | 'possibly_worsening';

export interface ProductEffectInsight {
  product: Product;
  verdict: ProductEffectVerdict;
  explanation: string;
}

export interface RoutineTrendInsight {
  trend: 'improving' | 'stable' | 'worsening' | 'not_enough_data';
  explanation: string;
}

function averageMetric(logs: SkinLog[], key: keyof SkinLog['metrics']): number {
  if (logs.length === 0) return 0;
  const sum = logs.reduce((acc, log) => acc + log.metrics[key], 0);
  return sum / logs.length;
}

export function getRoutineTrendInsight(logs: SkinLog[]): RoutineTrendInsight {
  if (logs.length < 4) {
    return {
      trend: 'not_enough_data',
      explanation: 'Log your skin at least a few times over a couple of weeks to see clear trends.',
    };
  }

  const sorted = [...logs].sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  const midIndex = Math.floor(sorted.length / 2);
  const earlier = sorted.slice(0, midIndex);
  const recent = sorted.slice(midIndex);

  const earlyBreakouts = averageMetric(earlier, 'breakouts');
  const recentBreakouts = averageMetric(recent, 'breakouts');

  const delta = recentBreakouts - earlyBreakouts;

  if (Math.abs(delta) < 0.3) {
    return {
      trend: 'stable',
      explanation: 'Breakouts look fairly stable over the last few weeks.',
    };
  }

  if (delta <= -0.3) {
    return {
      trend: 'improving',
      explanation: 'Overall breakout severity appears to be trending down. Keep going with your routine.',
    };
  }

  return {
    trend: 'worsening',
    explanation:
      'Breakouts look a bit worse recently. It may be time to simplify your routine or talk to a dermatologist.',
  };
}

export function getProductEffectInsights(
  routine: RoutineItem[],
  products: Product[],
  logs: SkinLog[]
): ProductEffectInsight[] {
  if (logs.length < 4) {
    return [];
  }

  const sortedLogs = [...logs].sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  const midIndex = Math.floor(sortedLogs.length / 2);
  const earlier = sortedLogs.slice(0, midIndex);
  const recent = sortedLogs.slice(midIndex);

  const earlyBreakouts = averageMetric(earlier, 'breakouts');
  const recentBreakouts = averageMetric(recent, 'breakouts');
  const breakoutsDelta = recentBreakouts - earlyBreakouts;

  const byProductId = new Map(products.map((p) => [p.id, p]));

  // In this MVP, we assume all current routine products have been used over the same window.
  // We distribute the overall change signal across products with cautious language.
  return routine
    .map((item) => byProductId.get(item.productId))
    .filter((p): p is Product => Boolean(p))
    .map((product) => {
      let verdict: ProductEffectVerdict = 'no_clear_effect';
      let explanation =
        'Hard to say yet. Keep logging your skin and we’ll get a clearer picture over time.';

      if (Math.abs(breakoutsDelta) < 0.3) {
        verdict = 'no_clear_effect';
        explanation =
          'Your breakouts look fairly stable overall, so this product may be maintaining rather than clearly changing things.';
      } else if (breakoutsDelta <= -0.3) {
        verdict = 'likely_helping';
        explanation =
          'Breakouts are trending down while this product has been in your routine. That’s a good sign to keep it for now.';
      } else if (breakoutsDelta >= 0.6) {
        verdict = 'possibly_worsening';
        explanation =
          'Breakouts look worse over this period. This product might be contributing, but purging or other factors could also be involved.';
      }

      return { product, verdict, explanation };
    });
}

