/**
 * Fitness & Body Composition Calculators
 * All functions accept standardized metric inputs (kg, cm) and return clean numerical results.
 * Helper conversions handle Imperial <-> Metric seamlessly.
 */

export const lbToKg = (lb) => lb * 0.45359237;
export const kgToLb = (kg) => kg / 0.45359237;
export const inToCm = (inches) => inches * 2.54;
export const cmToIn = (cm) => cm / 2.54;
export const ftInToCm = (ft, inches) => (ft * 12 + inches) * 2.54;

export function calculateBMI(weightKg, heightCm) {
  if (!weightKg || !heightCm || heightCm <= 0) return null;
  const hM = heightCm / 100;
  const bmi = weightKg / (hM * hM);
  let category = 'Normal';
  let color = '#C6FF00';
  if (bmi < 18.5) {
    category = 'Underweight';
    color = '#38BDF8';
  } else if (bmi < 25) {
    category = 'Normal';
    color = '#C6FF00';
  } else if (bmi < 30) {
    category = 'Overweight';
    color = '#FF9F1C';
  } else {
    category = 'Obese';
    color = '#FF5A1F';
  }

  const minHealthyKg = 18.5 * hM * hM;
  const maxHealthyKg = 24.9 * hM * hM;

  return {
    bmi: Number(bmi.toFixed(1)),
    category,
    color,
    minHealthyKg: Math.round(minHealthyKg),
    maxHealthyKg: Math.round(maxHealthyKg),
  };
}

export const ACTIVITY_MULTIPLIERS = [
  { id: 'sedentary', label: 'Sedentary (desk job, little exercise)', factor: 1.2 },
  { id: 'light', label: 'Lightly Active (1–3 days/week)', factor: 1.375 },
  { id: 'moderate', label: 'Moderately Active (3–5 days/week)', factor: 1.55 },
  { id: 'very', label: 'Very Active (6–7 days/week)', factor: 1.725 },
  { id: 'athlete', label: 'Athlete (2x/day intense training)', factor: 1.9 },
];

export function calculateCalories({ weightKg, heightCm, age, gender, activityFactor, goal }) {
  if (!weightKg || !heightCm || !age) return null;
  // Mifflin-St Jeor Equation
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const bmr = gender === 'female' ? base - 161 : base + 5;
  const tdee = bmr * activityFactor;

  let target = tdee;
  if (goal === 'lose') target = tdee - 500;
  if (goal === 'gain') target = tdee + 350;

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    target: Math.max(1200, Math.round(target)),
  };
}

export function calculateProtein({ weightKg, goal, activityLevel }) {
  if (!weightKg) return null;
  let minMult = 1.6;
  let maxMult = 2.0;
  if (goal === 'lose') {
    minMult = 1.8;
    maxMult = 2.3;
  } else if (goal === 'gain') {
    minMult = 1.8;
    maxMult = 2.2;
  } else if (activityLevel === 'sedentary') {
    minMult = 1.2;
    maxMult = 1.6;
  }
  return {
    minGrams: Math.round(weightKg * minMult),
    maxGrams: Math.round(weightKg * maxMult),
    optimalGrams: Math.round(weightKg * ((minMult + maxMult) / 2)),
  };
}

export function calculateMacros({ calories, splitPreset }) {
  if (!calories) return null;
  const presets = {
    balanced: { p: 0.3, c: 0.4, f: 0.3 },
    highProtein: { p: 0.4, c: 0.35, f: 0.25 },
    lowCarb: { p: 0.4, c: 0.2, f: 0.4 },
    performance: { p: 0.25, c: 0.5, f: 0.25 },
  };
  const ratio = presets[splitPreset] || presets.balanced;
  const proteinCal = Math.round(calories * ratio.p);
  const carbsCal = Math.round(calories * ratio.c);
  const fatCal = Math.round(calories * ratio.f);

  return {
    proteinG: Math.round(proteinCal / 4),
    carbsG: Math.round(carbsCal / 4),
    fatG: Math.round(fatCal / 9),
    proteinCal,
    carbsCal,
    fatCal,
    percentages: {
      protein: Math.round(ratio.p * 100),
      carbs: Math.round(ratio.c * 100),
      fat: Math.round(ratio.f * 100),
    },
  };
}

export function calculateWaterIntake({ weightKg, exerciseMinutes }) {
  if (!weightKg) return null;
  const baseLiters = weightKg * 0.033;
  const workoutLiters = (exerciseMinutes / 30) * 0.35;
  const totalLiters = baseLiters + workoutLiters;
  return {
    liters: Number(totalLiters.toFixed(2)),
    ounces: Math.round(totalLiters * 33.814),
    cups: Math.round((totalLiters * 1000) / 250),
  };
}

export function calculateBodyFatNavy({ gender, heightCm, neckCm, waistCm, hipCm }) {
  if (!heightCm || !neckCm || !waistCm) return null;
  if (gender === 'male') {
    if (waistCm <= neckCm) return null;
    const bf =
      495 /
        (1.0324 - 0.19077 * Math.log10(waistCm - neckCm) + 0.15456 * Math.log10(heightCm)) -
      450;
    return Math.max(2, Math.min(60, Number(bf.toFixed(1))));
  } else {
    if (!hipCm || waistCm + hipCm <= neckCm) return null;
    const bf =
      495 /
        (1.29579 -
          0.35004 * Math.log10(waistCm + hipCm - neckCm) +
          0.221 * Math.log10(heightCm)) -
      450;
    return Math.max(5, Math.min(65, Number(bf.toFixed(1))));
  }
}

export function calculateIdealWeight({ heightCm, gender }) {
  if (!heightCm || heightCm < 120) return null;
  const inchesOver5Ft = Math.max(0, cmToIn(heightCm) - 60);
  // Devine formula
  const devine = gender === 'female' ? 45.5 + 2.3 * inchesOver5Ft : 50 + 2.3 * inchesOver5Ft;
  // Robinson formula
  const robinson = gender === 'female' ? 49 + 1.7 * inchesOver5Ft : 52 + 1.9 * inchesOver5Ft;
  const avgKg = (devine + robinson) / 2;
  return {
    idealKg: Math.round(avgKg),
    rangeMinKg: Math.round(avgKg - 3),
    rangeMaxKg: Math.round(avgKg + 3),
  };
}

export function calculateOneRepMax({ weight, reps }) {
  if (!weight || !reps || reps < 1) return null;
  if (reps === 1) {
    return {
      oneRm: Math.round(weight),
      percentages: [100, 95, 90, 85, 80, 75, 70].map((pct) => ({
        pct,
        weight: Math.round((weight * pct) / 100),
      })),
    };
  }
  // Epley Formula
  const oneRm = weight * (1 + reps / 30);
  return {
    oneRm: Math.round(oneRm),
    percentages: [100, 95, 90, 85, 80, 75, 70].map((pct) => ({
      pct,
      weight: Math.round((oneRm * pct) / 100),
    })),
  };
}
