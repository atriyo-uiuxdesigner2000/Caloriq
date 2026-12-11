import { BmiStandard, GoalId } from '../types/health';

export interface FormulaItem {
  title: string;
  equation: string;
  explanation: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CalculatorPageConfig {
  slug: string;
  navLabel: string;
  h1: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  presetOverrides: {
    bmiStandard?: BmiStandard;
    goalId?: GoalId;
  };
  guideTitle: string;
  guideParagraphs: string[];
  howItWorksSteps: { title: string; detail: string }[];
  formulas: FormulaItem[];
  faqs: FaqItem[];
}

export const CALCULATOR_PAGES: CalculatorPageConfig[] = [
  {
    slug: '/',
    navLabel: 'BMI & Calorie Planner',
    h1: 'BMI, BMR & Daily Calorie Calculator',
    subtitle:
      'Find your healthy weight range, resting metabolism, and daily calorie goal for fat loss, maintenance, or lean gain.',
    metaTitle: 'Caloriq — BMI, BMR & Daily Calorie Calculator',
    metaDescription:
      'Calculate your Indian ICMR or WHO BMI, Resting Burn (BMR), and daily calorie target for weight loss, maintenance, or lean muscle gain privately in your browser.',
    presetOverrides: {},
    guideTitle: 'Quick Guide: What Your Numbers Mean',
    guideParagraphs: [
      'Your Resting Burn (BMR) is the energy your body uses just to stay alive—like breathing and pumping blood—even if you rest all day. Adding daily movement like walking, school, or sports gives your Total Daily Burn (TDEE).',
      'To keep the same weight, eat near your TDEE. Eat a little less to lose weight safely, or a little more to gain healthy weight. Caloriq uses Indian (ICMR) BMI rules by default because Indian body types have a slightly tighter healthy range (18.5–22.9) than global WHO rules (18.5–24.9).',
    ],
    howItWorksSteps: [
      {
        title: '1. Enter Your Details',
        detail: 'Pick your gender, age, height, and weight.',
      },
      {
        title: '2. Pick Activity Level',
        detail: 'Choose how much you move or play sports each week.',
      },
      {
        title: '3. Choose Your Goal',
        detail: 'Pick Lose, Maintain, or Gain to see your daily calories.',
      },
    ],
    formulas: [
      {
        title: 'BMI Formula',
        equation: 'BMI = weight (kg) ÷ height (m)²',
        explanation: 'Checks if your weight matches your height.',
      },
      {
        title: 'Resting Burn (BMR)',
        equation: '10 × kg + 6.25 × cm − 5 × age (+5 male / −161 female)',
        explanation: 'Mifflin-St Jeor math for calories burned at rest.',
      },
      {
        title: 'Daily Burn (TDEE)',
        equation: 'TDEE = BMR × Activity (1.2 to 1.9)',
        explanation: 'Adds walking, school, work, and exercise to BMR.',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between BMR and Daily Calorie Target?',
        answer:
          'BMR is what you burn just resting. Your Daily Calorie Target also counts walking and exercise, then adjusts up or down for your goal.',
      },
      {
        question: 'Why does it show Indian (ICMR) BMI first?',
        answer:
          'Indian doctors recommend a 18.5–22.9 healthy range for South Asians. You can switch to Global WHO (18.5–24.9) anytime.',
      },
      {
        question: 'Why does it stop at 1,200 or 1,500 calories?',
        answer:
          'Eating less than 1,200 kcal (girls/women) or 1,500 kcal (boys/men) is unsafe without a doctor, so the tool stops there.',
      },
      {
        question: 'Is my data saved online?',
        answer:
          'No. Everything stays 100% inside your own browser on your device.',
      },
    ],
  },
  {
    slug: '/indian-bmi-calculator',
    navLabel: 'Indian BMI (ICMR)',
    h1: 'Indian BMI Calculator (ICMR)',
    subtitle:
      'Check your BMI with Indian ICMR limits and see your ideal weight range.',
    metaTitle: 'Indian BMI Calculator (ICMR Cut-Offs) — Caloriq',
    metaDescription:
      'Check your BMI with official Indian ICMR guidelines (18.5–22.9 healthy range), compare Global WHO cut-offs, and find your ideal weight and daily calorie target.',
    presetOverrides: {
      bmiStandard: 'icmr',
    },
    guideTitle: 'Why Indian BMI Limits Are Different',
    guideParagraphs: [
      'Global charts say a BMI up to 24.9 is normal. But Indian health experts (ICMR) found that Indian and South Asian bodies face health risks like diabetes slightly earlier.',
      'Under Indian ICMR rules, 18.5–22.9 is Healthy, 23.0–24.9 is Overweight, and 25.0 or more is High (Obese). You can flip the switch anytime to compare with Global WHO.',
    ],
    howItWorksSteps: [
      {
        title: '1. Add Height & Weight',
        detail: 'Enter height in ft/in or cm, and weight in kg or lbs.',
      },
      {
        title: '2. Check the Color Bar',
        detail: 'See where your pin lands on the green healthy zone.',
      },
      {
        title: '3. Compare Standards',
        detail: 'Tap Indian (ICMR) or Global WHO to see both limits.',
      },
    ],
    formulas: [
      {
        title: 'BMI Formula',
        equation: 'BMI = weight (kg) ÷ height (m)²',
        explanation: 'Same math everywhere—only the healthy cut-offs change.',
      },
      {
        title: 'Indian Healthy Weight',
        equation: '18.5 × (height m)² to 22.9 × (height m)²',
        explanation: 'Gives your ideal weight range in kg or lbs.',
      },
    ],
    faqs: [
      {
        question: 'Why does 23.5 show Overweight in India but Normal in WHO?',
        answer:
          'South Asians often carry extra tummy fat at lower weights, so Indian doctors set 23.0 as an early warning sign.',
      },
      {
        question: 'Is BMI right for very muscular people?',
        answer:
          'Muscle is heavy, so fit athletes can score high on BMI. Add Body Fat % if you know it for a better calorie estimate.',
      },
      {
        question: 'Can kids or teens use this BMI chart?',
        answer:
          'Adult BMI rules are for ages 18+. Kids and teens grow fast and need a doctor’s age-based growth chart.',
      },
    ],
  },
  {
    slug: '/bmr-tdee-calculator',
    navLabel: 'BMR & TDEE',
    h1: 'BMR & TDEE Calculator',
    subtitle:
      'See how many calories you burn at rest (BMR) and in a full day (TDEE).',
    metaTitle: 'BMR & TDEE Calculator (Mifflin-St Jeor) — Caloriq',
    metaDescription:
      'Calculate your exact Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) with Mifflin-St Jeor or Katch-McArdle equations.',
    presetOverrides: {
      goalId: 'maintain',
    },
    guideTitle: 'BMR vs TDEE Made Simple',
    guideParagraphs: [
      'Your Resting Burn (BMR) is the calories your body uses just to stay awake, breathe, and keep your heart beating. It makes up most of the energy you burn every day.',
      'Your Total Daily Burn (TDEE) takes your BMR and adds all your daily movement—walking to class, chores, and sports. Eat near your TDEE to stay at the same weight.',
    ],
    howItWorksSteps: [
      {
        title: '1. Find Resting Burn',
        detail: 'Your age, height, weight, and gender set your BMR.',
      },
      {
        title: '2. Pick Daily Movement',
        detail: 'Choose the activity level that matches your normal week.',
      },
      {
        title: '3. See Full Daily Burn',
        detail: 'Your Daily Calorie Target matches TDEE when set to Maintain.',
      },
    ],
    formulas: [
      {
        title: 'Mifflin-St Jeor BMR',
        equation: '10W + 6.25H − 5A (+5 male / −161 female)',
        explanation: 'Standard formula using weight (kg), height (cm), and age.',
      },
      {
        title: 'Katch-McArdle BMR',
        equation: '370 + 21.6 × Lean Weight (kg)',
        explanation: 'Used automatically if you enter your Body Fat %.',
      },
      {
        title: 'Total Daily Burn (TDEE)',
        equation: 'BMR × Activity Multiplier (1.2 to 1.9)',
        explanation: 'Total calories burned in a normal 24-hour day.',
      },
    ],
    faqs: [
      {
        question: 'Should I eat extra food on workout days?',
        answer:
          'No need—your activity choice already averages your weekly workouts across every day.',
      },
      {
        question: 'Which activity level fits daily walking?',
        answer:
          'Walking around 6,000–8,000 steps a day usually matches Light Exercise (×1.375).',
      },
      {
        question: 'Does BMR change if my weight changes?',
        answer:
          'Yes! Check again after every 4–5 kg change to keep your calorie number fresh.',
      },
    ],
  },
  {
    slug: '/weight-loss-calorie-calculator',
    navLabel: 'Weight Loss',
    h1: 'Weight Loss Calorie Calculator',
    subtitle:
      'Find a safe daily calorie target to lose weight steadily without starving.',
    metaTitle: 'Weight Loss Calorie Deficit Calculator — Caloriq',
    metaDescription:
      'Find your exact daily calorie deficit for safe weight loss (~0.25 to 0.45 kg/week), built-in safety calorie floors, and estimated weeks to your healthy range.',
    presetOverrides: {
      goalId: 'gentle_loss',
    },
    guideTitle: 'How Safe Weight Loss Works',
    guideParagraphs: [
      'Healthy weight loss comes from eating slightly fewer calories than your body burns each day—never from skipping meals. A small gap lets your body burn stored fat while keeping your energy up for study and play.',
      'Pick Gentle (−500 kcal/day, about 0.45 kg per week) or Mild (−275 kcal/day, about 0.25 kg per week). To protect your health, the tool never goes below 1,200 kcal for females or 1,500 kcal for males.',
    ],
    howItWorksSteps: [
      {
        title: '1. Check Daily Burn',
        detail: 'First we find how many calories your body burns each day.',
      },
      {
        title: '2. Pick Your Pace',
        detail: 'Choose Gentle or Mild fat loss under the Goal toggle.',
      },
      {
        title: '3. Save Weekly Check-Ins',
        detail: 'Log your weight once a week locally to watch steady progress.',
      },
    ],
    formulas: [
      {
        title: 'Daily Weight-Loss Goal',
        equation: 'TDEE − 500 kcal (Gentle) or − 275 kcal (Mild)',
        explanation: 'Never drops below 1,200 kcal (female) or 1,500 kcal (male).',
      },
      {
        title: 'Weeks Estimate',
        equation: 'Weeks ≈ (Extra kg × 7,700) ÷ (Daily Cut × 7)',
        explanation: 'About 7,700 calories equals 1 kg of body fat.',
      },
    ],
    faqs: [
      {
        question: 'Is a 500-calorie cut safe?',
        answer:
          'Yes for most adults above their healthy range. If it feels too hard, switch to Mild (−275 kcal) and add a daily walk.',
      },
      {
        question: 'Why does my weight go up and down on some days?',
        answer:
          'Water from salty food or exercise changes daily scale weight. Look at weekly trends, not one single day.',
      },
      {
        question: 'What happens when I reach my healthy weight?',
        answer:
          'Switch Goal to Maintain so you know how much to eat to stay at your new weight.',
      },
    ],
  },
  {
    slug: '/muscle-gain-calorie-calculator',
    navLabel: 'Muscle Gain',
    h1: 'Muscle Gain Calorie Calculator',
    subtitle:
      'Add a clean +275 kcal daily boost to build strength and healthy weight.',
    metaTitle: 'Lean Muscle Gain Calorie Calculator — Caloriq',
    metaDescription:
      'Calculate your daily calorie surplus for lean muscle gain (+275 kcal/day over TDEE), check your BMR, and track healthy weight gain cleanly.',
    presetOverrides: {
      goalId: 'lean_gain',
    },
    guideTitle: 'How Healthy Weight & Muscle Gain Works',
    guideParagraphs: [
      'To build muscle or gain healthy weight, your body needs a little extra food energy above what it burns—along with regular strength exercise and good sleep.',
      'Eating way too much junk food just adds unwanted fat. A steady +275 kcal/day boost gives your muscles fuel to grow slowly at about 0.25 kg per week.',
    ],
    howItWorksSteps: [
      {
        title: '1. Match Your Workouts',
        detail: 'Pick Regular Exercise (×1.55) if you work out 3–5 days a week.',
      },
      {
        title: '2. Add the +275 Boost',
        detail: 'Your target adds 275 kcal to your daily maintenance burn.',
      },
      {
        title: '3. Track Every 2 Weeks',
        detail: 'Save check-ins to make sure weight rises slowly (~1 kg/month).',
      },
    ],
    formulas: [
      {
        title: 'Lean Gain Target',
        equation: 'Daily Target = TDEE + 275 kcal',
        explanation: 'A small extra boost for clean strength and weight gain.',
      },
      {
        title: 'Weekly Gain Pace',
        equation: '(+275 kcal × 7) ÷ 7,700 ≈ +0.25 kg per week',
        explanation: 'Steady growth without sudden unwanted fat gain.',
      },
    ],
    faqs: [
      {
        question: 'Is +275 extra calories enough to gain muscle?',
        answer:
          'Yes! Muscles grow slowly, so a small steady boost works better than stuffing yourself.',
      },
      {
        question: 'What if my weight stays flat after 3 weeks?',
        answer:
          'You might burn more energy moving around. Step up your activity level or add 150 extra calories a day.',
      },
      {
        question: 'Can I use this if I am underweight?',
        answer:
          'Yes—if your BMI is under 18.5, it estimates how many weeks it takes to reach your healthy range.',
      },
    ],
  },
];

export function getPageConfigBySlug(pathname: string): CalculatorPageConfig {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname || '/';
  return (
    CALCULATOR_PAGES.find((page) => page.slug === normalized) ??
    CALCULATOR_PAGES[0]
  );
}
