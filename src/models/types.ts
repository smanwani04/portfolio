export type SkinType = 'oily' | 'dry' | 'combination' | 'normal' | 'sensitive';

export type SkinConcern =
  | 'acne'
  | 'hyperpigmentation'
  | 'redness'
  | 'sensitivity'
  | 'oiliness'
  | 'dryness'
  | 'texture';

export type FitzpatrickType = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';

export type RoutineStepType = 'cleanser' | 'treatment' | 'moisturizer' | 'spf' | 'other';

export type RoutineTimeOfDay = 'am' | 'pm';

export interface SkinProfile {
  skinType: SkinType;
  sensitivityLevel: 1 | 2 | 3 | 4 | 5;
  fitzpatrick?: FitzpatrickType;
  concerns: SkinConcern[];
  allergies: string[];
  ingredientAvoidList: string[];
}

export interface HormoneProfile {
  enabled: boolean;
  cycleLengthDays?: number;
  periodLengthDays?: number;
  regularity?: 'regular' | 'somewhat_irregular' | 'very_irregular';
  contraceptionType?: string;
  conditions?: string[];
}

export interface Product {
  id: string;
  name: string;
  brand?: string;
  category: RoutineStepType;
  ingredientListRaw: string;
  parsedIngredients: string[];
  comedogenicScore?: number;
  irritancyScore?: number;
  activeTags: string[];
  userRatingAvg?: number;
  efficacyScoreByConcern?: Partial<Record<SkinConcern, number>>;
  isSponsored?: boolean;
  isEligibleForSponsorship?: boolean;
}

export interface RoutineItem {
  id: string;
  productId: string;
  timeOfDay: RoutineTimeOfDay;
  stepType: RoutineStepType;
  order: number;
  frequency: 'daily' | 'alternate_days' | 'weekly' | 'custom';
}

export interface SkinLogMetrics {
  oiliness: number; // 1–5
  breakouts: number; // 1–5
  redness: number; // 1–5
  dryness: number; // 1–5
  sensitivity: number; // 1–5
}

export interface SkinLog {
  id: string;
  userId: string;
  timestamp: string; // ISO string
  metrics: SkinLogMetrics;
  notes?: string;
  cyclePhase?: 'follicular' | 'ovulation' | 'luteal' | 'menstruation';
}

export interface Dermatologist {
  id: string;
  name: string;
  location: string;
  telehealthAvailable: boolean;
  specialties: string[];
  insuranceAccepted: string[];
  pricingRange?: string;
  bookingLink?: string;
  contactPhone?: string;
}

export interface UserProfile {
  id: string;
  skinProfile?: SkinProfile;
  hormoneProfile?: HormoneProfile;
  concerns: SkinConcern[];
  createdAt: string;
}

