import {
  ActivityOption,
  BmiCategoryId,
  BmiResult,
  BmiStandardAssessment,
  CalculationResult,
  GoalId,
  GoalOption,
  PlannerInputs,
  TimelineEstimate,
  WeightUnit,
} from '../types/health';

export const CM_PER_INCH = 2.54;
export const LBS_PER_KG = 2.20462262185;
export const KCAL_PER_KG = 7700;

export const ACTIVITY_OPTIONS: ActivityOption[] = [
  {
    id: 'sedentary',
    label: 'Little or No Exercise',
    multiplier: 1.2,
    description: 'Mostly sitting, studying, or desk work',
  },
  {
    id: 'lightly_active',
    label: 'Light Exercise',
    multiplier: 1.375,
    description: 'Walking or light sports 1–3 days a week',
  },
  {
    id: 'moderately_active',
    label: 'Regular Exercise',
    multiplier: 1.55,
    description: 'Sports or workouts 3–5 days a week',
  },
  {
    id: 'very_active',
    label: 'Very Active',
    multiplier: 1.725,
    description: 'Hard workouts or sports 6–7 days a week',
  },
  {
    id: 'extra_active',
    label: 'Super Active',
    multiplier: 1.9,
    description: 'Heavy physical work or intense daily training',
  },
];

export const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'gentle_loss',
    label: 'Gentle Fat Loss',
    pillDetail: '~0.45 kg/wk · -500 kcal',
    deltaKcal: -500,
    weeklyChangeKg: -0.45,
    weeklyChangeLbs: -1.0,
    description: 'Gentle ~0.45 kg (1 lb) per week fat loss',
  },
  {
    id: 'steady_loss',
    label: 'Mild Fat Loss',
    pillDetail: '~0.25 kg/wk · -275 kcal',
    deltaKcal: -275,
    weeklyChangeKg: -0.25,
    weeklyChangeLbs: -0.55,
    description: 'Slower, lighter ~0.25 kg per week deficit',
  },
  {
    id: 'maintain',
    label: 'Maintain Weight',
    pillDetail: '0 kcal',
    deltaKcal: 0,
    weeklyChangeKg: 0,
    weeklyChangeLbs: 0,
    description: 'Matches your daily energy burn',
  },
  {
    id: 'lean_gain',
    label: 'Lean Muscle Gain',
    pillDetail: '+0.25 kg/wk · +275 kcal',
    deltaKcal: 275,
    weeklyChangeKg: 0.25,
    weeklyChangeLbs: 0.55,
    description: 'Controlled lean surplus (+275 kcal/day)',
  },
];

export const DEFAULT_INPUTS: PlannerInputs = {
  sex: 'male',
  age: 30,
  heightUnit: 'ft_in',
  heightCm: 172.72,
  heightFeet: 5,
  heightInches: 8,
  weightUnit: 'kg',
  weightKg: 72,
  weightLbs: 72 * LBS_PER_KG,
  activityId: 'moderately_active',
  useBodyFat: false,
  bodyFatPct: 18,
  goalId: 'maintain',
  bmiStandard: 'icmr',
};

export function cmToFeetInches(cm: number): { feet: number; inches: number } {
  const safeCm = Number.isFinite(cm) ? Math.max(90, Math.min(250, cm)) : 170;
  const totalInches = Math.round(safeCm / CM_PER_INCH);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return { feet, inches };
}

export function feetInchesToCm(feet: number, inches: number): number {
  const safeFeet = Number.isFinite(feet) ? Math.max(0, feet) : 0;
  const safeInches = Number.isFinite(inches) ? Math.max(0, inches) : 0;
  return (safeFeet * 12 + safeInches) * CM_PER_INCH;
}

export function kgToLbs(kg: number): number {
  if (!Number.isFinite(kg) || kg <= 0) return 0;
  return kg * LBS_PER_KG;
}

export function lbsToKg(lbs: number): number {
  if (!Number.isFinite(lbs) || lbs <= 0) return 0;
  return lbs / LBS_PER_KG;
}

export function getCanonicalHeightCm(inputs: PlannerInputs): number {
  if (inputs.heightUnit === 'cm') {
    return inputs.heightCm;
  }
  return (inputs.heightFeet * 12 + inputs.heightInches) * CM_PER_INCH;
}

export function getCanonicalWeightKg(inputs: PlannerInputs): number {
  if (inputs.weightUnit === 'kg') {
    return inputs.weightKg;
  }
  return inputs.weightLbs / LBS_PER_KG;
}

function assessBmiForStandard(
  bmiValue: number,
  heightM: number,
  standard: 'icmr' | 'who'
): BmiStandardAssessment {
  const isIcmr = standard === 'icmr';
  const normalMax = isIcmr ? 22.9 : 24.9;
  const overweightUpperBoundary = isIcmr ? 25.0 : 30.0;
  const normalUpperBoundary = isIcmr ? 23.0 : 25.0;

  let categoryId: BmiCategoryId = 'normal';
  let categoryLabel = 'Healthy';
  let tone: 'emerald' | 'amber' | 'rose' = 'emerald';

  if (bmiValue < 18.5) {
    categoryId = 'underweight';
    categoryLabel = 'Underweight';
    tone = 'amber';
  } else if (bmiValue < normalUpperBoundary) {
    categoryId = 'normal';
    categoryLabel = 'Healthy';
    tone = 'emerald';
  } else if (bmiValue < overweightUpperBoundary) {
    categoryId = 'overweight';
    categoryLabel = 'Overweight';
    tone = 'amber';
  } else {
    categoryId = 'obese';
    categoryLabel = 'High (Obese)';
    tone = 'rose';
  }

  const healthyMinKg = Math.round(18.5 * heightM * heightM * 10) / 10;
  const healthyMaxKg = Math.round(normalMax * heightM * heightM * 10) / 10;
  const healthyMinLbs = Math.round(healthyMinKg * LBS_PER_KG * 10) / 10;
  const healthyMaxLbs = Math.round(healthyMaxKg * LBS_PER_KG * 10) / 10;

  let pointerPercent = 0;
  if (isIcmr) {
    if (bmiValue <= 14.0) {
      pointerPercent = 1.5;
    } else if (bmiValue < 18.5) {
      pointerPercent = ((bmiValue - 14.0) / 4.5) * 25;
    } else if (bmiValue < 23.0) {
      pointerPercent = 25 + ((bmiValue - 18.5) / 4.5) * 25;
    } else if (bmiValue < 25.0) {
      pointerPercent = 50 + ((bmiValue - 23.0) / 2.0) * 20;
    } else if (bmiValue < 34.0) {
      pointerPercent = 70 + ((bmiValue - 25.0) / 9.0) * 30;
    } else {
      pointerPercent = 98.5;
    }
  } else {
    if (bmiValue <= 14.0) {
      pointerPercent = 1.5;
    } else if (bmiValue < 18.5) {
      pointerPercent = ((bmiValue - 14.0) / 4.5) * 22;
    } else if (bmiValue < 25.0) {
      pointerPercent = 22 + ((bmiValue - 18.5) / 6.5) * 30;
    } else if (bmiValue < 30.0) {
      pointerPercent = 52 + ((bmiValue - 25.0) / 5.0) * 24;
    } else if (bmiValue < 38.0) {
      pointerPercent = 76 + ((bmiValue - 30.0) / 8.0) * 24;
    } else {
      pointerPercent = 98.5;
    }
  }

  return {
    standard,
    standardLabel: isIcmr ? 'Indian (ICMR)' : 'Global WHO',
    shortLabel: isIcmr ? 'ICMR' : 'WHO',
    categoryId,
    categoryLabel,
    tone,
    healthyMinKg,
    healthyMaxKg,
    healthyMinLbs,
    healthyMaxLbs,
    normalRangeText: isIcmr ? '18.5 – 22.9' : '18.5 – 24.9',
    pointerPercent: Math.max(1.5, Math.min(98.5, pointerPercent)),
    thresholds: isIcmr
      ? {
          underweight: '< 18.5',
          normal: '18.5 – 22.9',
          overweight: '23.0 – 24.9',
          obese: '≥ 25.0',
        }
      : {
          underweight: '< 18.5',
          normal: '18.5 – 24.9',
          overweight: '25.0 – 29.9',
          obese: '≥ 30.0',
        },
  };
}

export function calculateBmi(
  weightKg: number,
  heightCm: number,
  activeStandard: 'icmr' | 'who' = 'icmr'
): BmiResult {
  const heightM = heightCm / 100;
  const rawBmi = heightM > 0 ? weightKg / (heightM * heightM) : 0;
  const value = Math.round(rawBmi * 10) / 10;

  const icmr = assessBmiForStandard(value, heightM, 'icmr');
  const who = assessBmiForStandard(value, heightM, 'who');

  return {
    value,
    active: activeStandard === 'icmr' ? icmr : who,
    icmr,
    who,
  };
}

function buildTimelineEstimate(
  weightKg: number,
  activeBmi: BmiStandardAssessment,
  goalId: GoalId,
  goalCalories: number,
  effectiveDeltaKcal: number,
  weightUnit: WeightUnit
): TimelineEstimate {
  const effectiveWeeklyKg = (effectiveDeltaKcal * 7) / KCAL_PER_KG;
  const effectiveWeeklyLbs = effectiveWeeklyKg * LBS_PER_KG;

  const formatDelta = (kgVal: number) =>
    weightUnit === 'kg'
      ? `${Math.abs(kgVal).toFixed(1)} kg`
      : `${Math.abs(kgVal * LBS_PER_KG).toFixed(1)} lbs`;

  const formatRate = (weeklyKg: number) =>
    weightUnit === 'kg'
      ? `${Math.abs(weeklyKg).toFixed(2).replace(/0$/, '')} kg/wk`
      : `${Math.abs(weeklyKg * LBS_PER_KG).toFixed(1)} lbs/wk`;

  const isAbove = weightKg > activeBmi.healthyMaxKg + 0.05;
  const isBelow = weightKg < activeBmi.healthyMinKg - 0.05;

  const weightDeltaKg = isAbove
    ? weightKg - activeBmi.healthyMaxKg
    : isBelow
    ? activeBmi.healthyMinKg - weightKg
    : 0;
  const targetWeightKg = isAbove
    ? activeBmi.healthyMaxKg
    : isBelow
    ? activeBmi.healthyMinKg
    : Math.round(weightKg * 10) / 10;

  // 1. Maintain mode
  if (goalId === 'maintain') {
    return {
      status: isAbove ? 'above_range' : isBelow ? 'below_range' : 'in_range',
      weeksToHealthyRange: null,
      targetWeightKg,
      targetWeightLbs: Math.round(targetWeightKg * LBS_PER_KG * 10) / 10,
      weightDeltaKg: Math.round(weightDeltaKg * 10) / 10,
      weightDeltaLbs: Math.round(weightDeltaKg * LBS_PER_KG * 10) / 10,
      effectiveWeeklyKg: 0,
      effectiveWeeklyLbs: 0,
      message: `You are maintaining your current weight (${goalCalories.toLocaleString(
        'en-US'
      )} kcal/day). Select 'Lose' or 'Gain' above to see a target calorie adjustment and timeline.`,
    };
  }

  // 2. Lose mode
  if (goalId === 'gentle_loss' || goalId === 'steady_loss') {
    if (isAbove && effectiveWeeklyKg < -0.01) {
      const weeks = Math.max(
        1,
        Math.round(weightDeltaKg / Math.abs(effectiveWeeklyKg))
      );
      return {
        status: 'above_range',
        weeksToHealthyRange: weeks,
        targetWeightKg,
        targetWeightLbs: activeBmi.healthyMaxLbs,
        weightDeltaKg: Math.round(weightDeltaKg * 10) / 10,
        weightDeltaLbs: Math.round(weightDeltaKg * LBS_PER_KG * 10) / 10,
        effectiveWeeklyKg: Math.round(effectiveWeeklyKg * 100) / 100,
        effectiveWeeklyLbs: Math.round(effectiveWeeklyLbs * 100) / 100,
        message: `You are ${formatDelta(
          weightDeltaKg
        )} above your ideal weight range — at ~${formatRate(
          effectiveWeeklyKg
        )}, it will take about ${weeks} ${weeks === 1 ? 'week' : 'weeks'}.`,
      };
    }

    if (isBelow) {
      return {
        status: 'below_range',
        weeksToHealthyRange: null,
        targetWeightKg,
        targetWeightLbs: activeBmi.healthyMinLbs,
        weightDeltaKg: Math.round(weightDeltaKg * 10) / 10,
        weightDeltaLbs: Math.round(weightDeltaKg * LBS_PER_KG * 10) / 10,
        effectiveWeeklyKg: Math.round(effectiveWeeklyKg * 100) / 100,
        effectiveWeeklyLbs: Math.round(effectiveWeeklyLbs * 100) / 100,
        message: `You are currently ${formatDelta(
          weightDeltaKg
        )} below your ideal weight range — consider Maintain or Gain instead.`,
      };
    }

    return {
      status: 'in_range',
      weeksToHealthyRange: 0,
      targetWeightKg,
      targetWeightLbs: Math.round(targetWeightKg * LBS_PER_KG * 10) / 10,
      weightDeltaKg: 0,
      weightDeltaLbs: 0,
      effectiveWeeklyKg: Math.round(effectiveWeeklyKg * 100) / 100,
      effectiveWeeklyLbs: Math.round(effectiveWeeklyLbs * 100) / 100,
      message: `You are already inside your ideal weight range — this pace trims about ${formatRate(
        effectiveWeeklyKg
      )}.`,
    };
  }

  // 3. Gain mode
  if (isBelow && effectiveWeeklyKg > 0.01) {
    const weeks = Math.max(1, Math.round(weightDeltaKg / effectiveWeeklyKg));
    return {
      status: 'below_range',
      weeksToHealthyRange: weeks,
      targetWeightKg,
      targetWeightLbs: activeBmi.healthyMinLbs,
      weightDeltaKg: Math.round(weightDeltaKg * 10) / 10,
      weightDeltaLbs: Math.round(weightDeltaKg * LBS_PER_KG * 10) / 10,
      effectiveWeeklyKg: Math.round(effectiveWeeklyKg * 100) / 100,
      effectiveWeeklyLbs: Math.round(effectiveWeeklyLbs * 100) / 100,
      message: `You are ${formatDelta(
        weightDeltaKg
      )} below your ideal weight range — at +${formatRate(
        effectiveWeeklyKg
      )}, it will take about ${weeks} ${weeks === 1 ? 'week' : 'weeks'}.`,
    };
  }

  if (isAbove) {
    return {
      status: 'above_range',
      weeksToHealthyRange: null,
      targetWeightKg,
      targetWeightLbs: activeBmi.healthyMaxLbs,
      weightDeltaKg: Math.round(weightDeltaKg * 10) / 10,
      weightDeltaLbs: Math.round(weightDeltaKg * LBS_PER_KG * 10) / 10,
      effectiveWeeklyKg: Math.round(effectiveWeeklyKg * 100) / 100,
      effectiveWeeklyLbs: Math.round(effectiveWeeklyLbs * 100) / 100,
      message: `Steady surplus (+${effectiveDeltaKcal} kcal/day) adds ~+${formatRate(
        effectiveWeeklyKg
      )} — you are currently ${formatDelta(
        weightDeltaKg
      )} above your ideal weight range.`,
    };
  }

  return {
    status: 'in_range',
    weeksToHealthyRange: 0,
    targetWeightKg,
    targetWeightLbs: Math.round(targetWeightKg * LBS_PER_KG * 10) / 10,
    weightDeltaKg: 0,
    weightDeltaLbs: 0,
    effectiveWeeklyKg: Math.round(effectiveWeeklyKg * 100) / 100,
    effectiveWeeklyLbs: Math.round(effectiveWeeklyLbs * 100) / 100,
    message: `Steady surplus (+${effectiveDeltaKcal} kcal/day) adds ~+${formatRate(
      effectiveWeeklyKg
    )} gradually within your ideal range.`,
  };
}

export function computeHealthMetrics(inputs: PlannerInputs): CalculationResult {
  const heightCm = getCanonicalHeightCm(inputs);
  const weightKg = getCanonicalWeightKg(inputs);
  const age = inputs.age;

  const isValid =
    Number.isFinite(heightCm) &&
    heightCm >= 90 &&
    heightCm <= 260 &&
    Number.isFinite(weightKg) &&
    weightKg >= 25 &&
    weightKg <= 350 &&
    Number.isFinite(age) &&
    age >= 18 &&
    age <= 80;

  const activity =
    ACTIVITY_OPTIONS.find((a) => a.id === inputs.activityId) ??
    ACTIVITY_OPTIONS[2];
  const goal =
    GOAL_OPTIONS.find((g) => g.id === inputs.goalId) ?? GOAL_OPTIONS[2];

  const bmi = calculateBmi(weightKg, heightCm, inputs.bmiStandard ?? 'icmr');

  const hasValidBodyFat =
    inputs.useBodyFat &&
    Number.isFinite(inputs.bodyFatPct) &&
    inputs.bodyFatPct >= 3 &&
    inputs.bodyFatPct <= 65;

  let bmrRaw: number;
  let bmrFormula: CalculationResult['bmrFormula'] = 'Mifflin-St Jeor';
  let leanBodyMassKg: number | null = null;
  let leanBodyMassLbs: number | null = null;

  if (hasValidBodyFat) {
    bmrFormula = 'Katch-McArdle';
    leanBodyMassKg = weightKg * (1 - inputs.bodyFatPct / 100);
    leanBodyMassLbs = leanBodyMassKg * LBS_PER_KG;
    bmrRaw = 370 + 21.6 * leanBodyMassKg;
  } else {
    const sexOffset = inputs.sex === 'male' ? 5 : -161;
    bmrRaw = 10 * weightKg + 6.25 * heightCm - 5 * age + sexOffset;
  }

  const bmr = Math.max(0, Math.round(bmrRaw));
  const tdee = Math.max(0, Math.round(bmrRaw * activity.multiplier));

  const safetyFloorKcal = inputs.sex === 'male' ? 1500 : 1200;
  const rawGoalCalories = Math.max(0, tdee + goal.deltaKcal);
  const safetyFloorEnforced =
    isValid && goal.deltaKcal < 0 && rawGoalCalories < safetyFloorKcal;

  const goalCalories = safetyFloorEnforced
    ? safetyFloorKcal
    : rawGoalCalories;
  const effectiveDeltaKcal = goalCalories - tdee;

  const timeline = buildTimelineEstimate(
    weightKg,
    bmi.active,
    goal.id,
    goalCalories,
    effectiveDeltaKcal,
    inputs.weightUnit
  );

  return {
    isValid,
    heightCm: Math.round(heightCm * 10) / 10,
    weightKg: Math.round(weightKg * 10) / 10,
    bmi,
    bmr,
    bmrFormula,
    leanBodyMassKg:
      leanBodyMassKg !== null ? Math.round(leanBodyMassKg * 10) / 10 : null,
    leanBodyMassLbs:
      leanBodyMassLbs !== null ? Math.round(leanBodyMassLbs * 10) / 10 : null,
    tdee,
    activityMultiplier: activity.multiplier,
    rawGoalCalories,
    goalCalories,
    goalDeltaKcal: goal.deltaKcal,
    effectiveDeltaKcal,
    safetyFloorEnforced,
    safetyFloorKcal,
    timeline,
  };
}
