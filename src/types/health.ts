export type BiologicalSex = 'male' | 'female';
export type HeightUnit = 'ft_in' | 'cm';
export type WeightUnit = 'kg' | 'lbs';
export type BmiStandard = 'icmr' | 'who';

export type ActivityId =
  | 'sedentary'
  | 'lightly_active'
  | 'moderately_active'
  | 'very_active'
  | 'extra_active';

export interface ActivityOption {
  id: ActivityId;
  label: string;
  multiplier: number;
  description: string;
}

export type GoalId =
  | 'gentle_loss'
  | 'steady_loss'
  | 'maintain'
  | 'lean_gain';

export interface GoalOption {
  id: GoalId;
  label: string;
  pillDetail: string;
  deltaKcal: number;
  weeklyChangeKg: number;
  weeklyChangeLbs: number;
  description: string;
}

export interface PlannerInputs {
  sex: BiologicalSex;
  age: number;
  heightUnit: HeightUnit;
  heightCm: number;
  heightFeet: number;
  heightInches: number;
  weightUnit: WeightUnit;
  weightKg: number;
  weightLbs: number;
  activityId: ActivityId;
  useBodyFat: boolean;
  bodyFatPct: number;
  goalId: GoalId;
  bmiStandard: BmiStandard;
}

export type BmiCategoryId = 'underweight' | 'normal' | 'overweight' | 'obese';

export interface BmiStandardAssessment {
  standard: BmiStandard;
  standardLabel: string;
  shortLabel: string;
  categoryId: BmiCategoryId;
  categoryLabel: string;
  tone: 'emerald' | 'amber' | 'rose';
  healthyMinKg: number;
  healthyMaxKg: number;
  healthyMinLbs: number;
  healthyMaxLbs: number;
  normalRangeText: string;
  pointerPercent: number;
  thresholds: {
    underweight: string;
    normal: string;
    overweight: string;
    obese: string;
  };
}

export interface BmiResult {
  value: number;
  active: BmiStandardAssessment;
  icmr: BmiStandardAssessment;
  who: BmiStandardAssessment;
}

export interface TimelineEstimate {
  status: 'above_range' | 'below_range' | 'in_range';
  weeksToHealthyRange: number | null;
  targetWeightKg: number;
  targetWeightLbs: number;
  weightDeltaKg: number;
  weightDeltaLbs: number;
  effectiveWeeklyKg: number;
  effectiveWeeklyLbs: number;
  message: string;
}

export interface CalculationResult {
  isValid: boolean;
  heightCm: number;
  weightKg: number;
  bmi: BmiResult;
  bmr: number;
  bmrFormula: 'Mifflin-St Jeor' | 'Katch-McArdle';
  leanBodyMassKg: number | null;
  leanBodyMassLbs: number | null;
  tdee: number;
  activityMultiplier: number;
  rawGoalCalories: number;
  goalCalories: number;
  goalDeltaKcal: number;
  effectiveDeltaKcal: number;
  safetyFloorEnforced: boolean;
  safetyFloorKcal: number;
  timeline: TimelineEstimate;
}

export interface CheckInEntry {
  id: string;
  dateIso: string;
  dateLabel: string;
  weightKg: number;
  weightLbs: number;
  bmi: number;
  targetCalories: number;
  goalLabel: string;
}
