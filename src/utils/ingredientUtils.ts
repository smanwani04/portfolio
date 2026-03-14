import { Product, RoutineItem } from '../models/types';

export type IngredientFlagType =
  | 'comedogenic'
  | 'irritant'
  | 'fragrance'
  | 'drying_alcohol'
  | 'allergen'
  | 'pregnancy_caution';

export interface IngredientFlag {
  ingredient: string;
  type: IngredientFlagType;
  severity: 'low' | 'moderate' | 'high';
  message: string;
}

export interface RoutineInteractionWarning {
  id: string;
  severity: 'info' | 'caution' | 'high';
  message: string;
  rationale: string;
}

const comedogenicIngredients = ['isopropyl myristate', 'coconut oil', 'myristyl myristate'];
const fragranceIndicators = ['fragrance', 'parfum', 'perfume'];
const dryingAlcohols = ['denat. alcohol', 'alcohol denat', 'sd alcohol', 'isopropyl alcohol'];
const commonIrritants = ['limonene', 'linalool', 'citral', 'cinnamal'];
const pregnancyCautionActives = ['retinol', 'tretinoin', 'adapalene', 'salicylic acid'];

export function getIngredientFlagsForProduct(
  product: Product,
  userAllergiesOrAvoid: string[]
): IngredientFlag[] {
  const lowerAllergies = userAllergiesOrAvoid.map((a) => a.toLowerCase());
  const flags: IngredientFlag[] = [];

  for (const raw of product.parsedIngredients) {
    const ingredient = raw.toLowerCase();

    if (comedogenicIngredients.some((c) => ingredient.includes(c))) {
      flags.push({
        ingredient: raw,
        type: 'comedogenic',
        severity: 'moderate',
        message: 'Contains ingredients that may clog pores for some people.',
      });
    }
    if (fragranceIndicators.some((f) => ingredient.includes(f))) {
      flags.push({
        ingredient: raw,
        type: 'fragrance',
        severity: 'moderate',
        message: 'Contains fragrance, which can be irritating for sensitive skin.',
      });
    }
    if (dryingAlcohols.some((a) => ingredient.includes(a))) {
      flags.push({
        ingredient: raw,
        type: 'drying_alcohol',
        severity: 'moderate',
        message: 'Contains drying alcohols that may disrupt the skin barrier.',
      });
    }
    if (commonIrritants.some((i) => ingredient.includes(i))) {
      flags.push({
        ingredient: raw,
        type: 'irritant',
        severity: 'low',
        message: 'Contains fragrance components that can be irritating for some.',
      });
    }
    if (pregnancyCautionActives.some((p) => ingredient.includes(p))) {
      flags.push({
        ingredient: raw,
        type: 'pregnancy_caution',
        severity: 'high',
        message: 'Typically avoided during pregnancy; discuss with your doctor.',
      });
    }
    if (lowerAllergies.some((a) => ingredient.includes(a))) {
      flags.push({
        ingredient: raw,
        type: 'allergen',
        severity: 'high',
        message: 'Matches something you said you are allergic to or want to avoid.',
      });
    }
  }

  return flags;
}

export function getRoutineInteractionWarnings(
  routine: RoutineItem[],
  products: Product[]
): RoutineInteractionWarning[] {
  const byProductId = new Map(products.map((p) => [p.id, p]));
  const warnings: RoutineInteractionWarning[] = [];

  const activesByProduct = new Map<string, string[]>();
  for (const product of products) {
    const lowerIngredients = product.parsedIngredients.map((i) => i.toLowerCase());
    const actives: string[] = [];
    if (lowerIngredients.some((i) => i.includes('retinol') || i.includes('retinal'))) {
      actives.push('retinoid');
    }
    if (lowerIngredients.some((i) => i.includes('salicylic acid'))) {
      actives.push('bha');
    }
    if (lowerIngredients.some((i) => i.includes('glycolic acid') || i.includes('lactic acid'))) {
      actives.push('aha');
    }
    if (lowerIngredients.some((i) => i.includes('benzoyl peroxide'))) {
      actives.push('benzoyl_peroxide');
    }
    if (actives.length > 0) {
      activesByProduct.set(product.id, actives);
    }
  }

  const amProducts = routine
    .filter((r) => r.timeOfDay === 'am')
    .map((r) => byProductId.get(r.productId))
    .filter((p): p is Product => Boolean(p));
  const pmProducts = routine
    .filter((r) => r.timeOfDay === 'pm')
    .map((r) => byProductId.get(r.productId))
    .filter((p): p is Product => Boolean(p));

  const hasActive = (prods: Product[], active: string) =>
    prods.some((p) => (activesByProduct.get(p.id) ?? []).includes(active));

  // High‑level rules
  if (hasActive(pmProducts, 'retinoid') && (hasActive(pmProducts, 'aha') || hasActive(pmProducts, 'bha'))) {
    warnings.push({
      id: 'retinoid-plus-acid',
      severity: 'high',
      message: 'Strong retinoids plus exfoliating acids at night can be very irritating.',
      rationale:
        'You have both a retinoid and an AHA/BHA in your PM routine. Consider alternating nights or moving one to AM (if appropriate).',
    });
  }

  if (hasActive(pmProducts, 'benzoyl_peroxide') && hasActive(pmProducts, 'retinoid')) {
    warnings.push({
      id: 'bp-plus-retinoid',
      severity: 'caution',
      message: 'Benzoyl peroxide and retinoids together may increase dryness and irritation.',
      rationale:
        'Try using benzoyl peroxide in the morning and your retinoid at night, or alternate days, to protect your barrier.',
    });
  }

  const exfoliantCount =
    Number(hasActive(amProducts, 'aha')) +
    Number(hasActive(amProducts, 'bha')) +
    Number(hasActive(pmProducts, 'aha')) +
    Number(hasActive(pmProducts, 'bha'));
  if (exfoliantCount >= 3) {
    warnings.push({
      id: 'too-many-exfoliants',
      severity: 'caution',
      message: 'Multiple exfoliating acids across AM/PM may be too much at once.',
      rationale:
        'Stacking several AHA/BHA products can lead to redness and barrier damage. Consider simplifying to one leave‑on exfoliant.',
    });
  }

  return warnings;
}

