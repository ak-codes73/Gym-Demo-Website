import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Scale,
  Flame,
  Beef,
  PieChart,
  Droplets,
  Percent,
  Target,
  Dumbbell,
  BookmarkCheck,
  ArrowDownCircle,
} from 'lucide-react';
import {
  ACTIVITY_MULTIPLIERS,
  calculateBMI,
  calculateBodyFatNavy,
  calculateCalories,
  calculateIdealWeight,
  calculateMacros,
  calculateOneRepMax,
  calculateProtein,
  calculateWaterIntake,
  ftInToCm,
  inToCm,
  kgToLb,
  lbToKg,
} from '../../utils/calculators';
import { savedResultsService } from '../../utils/admissionStorage';
import { Button } from '../ui/Button';

const TABS = [
  { id: 'bmi', label: 'BMI', icon: Scale },
  { id: 'calories', label: 'Calories', icon: Flame },
  { id: 'protein', label: 'Protein', icon: Beef },
  { id: 'macros', label: 'Macros', icon: PieChart },
  { id: 'water', label: 'Water', icon: Droplets },
  { id: 'bodyfat', label: 'Body Fat %', icon: Percent },
  { id: 'ideal', label: 'Ideal Weight', icon: Target },
  { id: '1rm', label: '1-Rep Max', icon: Dumbbell },
];

export function FitnessCalculators({ onApplyToAdmission }) {
  const [unit, setUnit] = useState('metric'); // 'metric' | 'imperial'
  const [activeTab, setActiveTab] = useState('bmi');
  const [savedNotice, setSavedNotice] = useState(false);

  // Shared core metrics (stored in metric internally or separate controlled inputs)
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState(28);
  const [weightKgInput, setWeightKgInput] = useState(78);
  const [weightLbInput, setWeightLbInput] = useState(172);
  const [heightCmInput, setHeightCmInput] = useState(178);
  const [heightFtInput, setHeightFtInput] = useState(5);
  const [heightInInput, setHeightInInput] = useState(10);

  // Specific inputs
  const [activityId, setActivityId] = useState('moderate');
  const [goal, setGoal] = useState('lose'); // 'lose' | 'maintain' | 'gain'
  const [macroPreset, setMacroPreset] = useState('highProtein');
  const [exerciseMinutes, setExerciseMinutes] = useState(60);

  // US Navy Body Fat inputs
  const [neckCm, setNeckCm] = useState(39);
  const [waistCm, setWaistCm] = useState(82);
  const [hipCm, setHipCm] = useState(96);
  const [neckIn, setNeckIn] = useState(15.3);
  const [waistIn, setWaistIn] = useState(32.3);
  const [hipIn, setHipIn] = useState(37.8);

  // 1RM inputs
  const [liftWeightKg, setLiftWeightKg] = useState(100);
  const [liftWeightLb, setLiftWeightLb] = useState(225);
  const [liftReps, setLiftReps] = useState(5);

  const weightKg = unit === 'metric' ? Number(weightKgInput) : lbToKg(Number(weightLbInput));
  const heightCm =
    unit === 'metric'
      ? Number(heightCmInput)
      : ftInToCm(Number(heightFtInput), Number(heightInInput));

  const activityObj =
    ACTIVITY_MULTIPLIERS.find((a) => a.id === activityId) || ACTIVITY_MULTIPLIERS[2];

  const bmiRes = useMemo(() => calculateBMI(weightKg, heightCm), [weightKg, heightCm]);
  const calRes = useMemo(
    () =>
      calculateCalories({
        weightKg,
        heightCm,
        age: Number(age),
        gender,
        activityFactor: activityObj.factor,
        goal,
      }),
    [weightKg, heightCm, age, gender, activityObj, goal]
  );
  const proteinRes = useMemo(
    () => calculateProtein({ weightKg, goal, activityLevel: activityId }),
    [weightKg, goal, activityId]
  );
  const macroRes = useMemo(
    () =>
      calculateMacros({
        calories: calRes?.target || 2200,
        splitPreset: macroPreset,
      }),
    [calRes, macroPreset]
  );
  const waterRes = useMemo(
    () => calculateWaterIntake({ weightKg, exerciseMinutes: Number(exerciseMinutes) }),
    [weightKg, exerciseMinutes]
  );
  const bodyFatRes = useMemo(
    () =>
      calculateBodyFatNavy({
        gender,
        heightCm,
        neckCm: unit === 'metric' ? Number(neckCm) : inToCm(Number(neckIn)),
        waistCm: unit === 'metric' ? Number(waistCm) : inToCm(Number(waistIn)),
        hipCm: unit === 'metric' ? Number(hipCm) : inToCm(Number(hipIn)),
      }),
    [gender, heightCm, unit, neckCm, waistCm, hipCm, neckIn, waistIn, hipIn]
  );
  const idealRes = useMemo(
    () => calculateIdealWeight({ heightCm, gender }),
    [heightCm, gender]
  );
  const oneRmRes = useMemo(
    () =>
      calculateOneRepMax({
        weight: unit === 'metric' ? Number(liftWeightKg) : Number(liftWeightLb),
        reps: Number(liftReps),
      }),
    [unit, liftWeightKg, liftWeightLb, liftReps]
  );

  const buildSummaryPayload = () => ({
    unit,
    gender,
    age,
    heightCm: Math.round(heightCm),
    weightKg: Math.round(weightKg),
    goal,
    bmi: bmiRes?.bmi ?? null,
    bmiCategory: bmiRes?.category ?? null,
    tdee: calRes?.tdee ?? null,
    targetCalories: calRes?.target ?? null,
    proteinOptimal: proteinRes?.optimalGrams ?? null,
    waterLiters: waterRes?.liters ?? null,
    bodyFat: bodyFatRes ?? null,
    oneRm: oneRmRes?.oneRm ?? null,
  });

  const handleSaveResults = () => {
    savedResultsService.save(buildSummaryPayload());
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleUseInAdmission = () => {
    const payload = buildSummaryPayload();
    savedResultsService.save(payload);
    onApplyToAdmission?.(payload);
  };

  const formatWeight = (kg) =>
    unit === 'metric' ? `${Math.round(kg)} kg` : `${Math.round(kgToLb(kg))} lbs`;

  return (
    <div className="space-y-8">
      {/* Top Bar: Unit Toggle + Calculator Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#121214] p-4">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Fitness Calculators"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  active
                    ? 'bg-[#C6FF00] text-[#0A0A0B] shadow-[0_0_18px_rgba(198,255,0,0.35)]'
                    : 'bg-[#1A1A1E] text-[#9A9AA3] hover:text-[#F5F5F5]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Metric / Imperial Toggle */}
        <div className="flex items-center gap-2 self-start lg:self-auto rounded-xl border border-white/10 bg-[#0A0A0B] p-1">
          {['metric', 'imperial'].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setUnit(mode)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                unit === mode
                  ? 'bg-[#C6FF00] text-[#0A0A0B]'
                  : 'text-[#9A9AA3] hover:text-[#F5F5F5]'
              }`}
            >
              {mode === 'metric' ? 'Metric (kg/cm)' : 'Imperial (lb/ft)'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Calculator Panel */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121214] p-6 space-y-5">
          <h3 className="font-display text-2xl tracking-wider text-[#F5F5F5]">
            YOUR BIOMETRICS
          </h3>

          {/* Gender & Age */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                Gender
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['male', 'female'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`rounded-lg py-2.5 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                      gender === g
                        ? 'border-[#C6FF00] bg-[#C6FF00]/15 text-[#C6FF00]'
                        : 'border-white/10 bg-[#1A1A1E] text-[#9A9AA3]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="calc-age" className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                Age (Years)
              </label>
              <input
                id="calc-age"
                type="number"
                min={14}
                max={95}
                value={age}
                onChange={(e) => setAge(Math.max(14, Math.min(95, Number(e.target.value) || 14)))}
                className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
              />
            </div>
          </div>

          {/* Weight & Height */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {unit === 'metric' ? (
              <>
                <div>
                  <label htmlFor="calc-w-kg" className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Weight (kg)
                  </label>
                  <input
                    id="calc-w-kg"
                    type="number"
                    min={30}
                    max={250}
                    value={weightKgInput}
                    onChange={(e) => setWeightKgInput(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="calc-h-cm" className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Height (cm)
                  </label>
                  <input
                    id="calc-h-cm"
                    type="number"
                    min={120}
                    max={230}
                    value={heightCmInput}
                    onChange={(e) => setHeightCmInput(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label htmlFor="calc-w-lb" className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Weight (lbs)
                  </label>
                  <input
                    id="calc-w-lb"
                    type="number"
                    min={70}
                    max={550}
                    value={weightLbInput}
                    onChange={(e) => setWeightLbInput(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Height (ft / in)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      aria-label="Height feet"
                      type="number"
                      min={4}
                      max={7}
                      value={heightFtInput}
                      onChange={(e) => setHeightFtInput(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                    />
                    <input
                      aria-label="Height inches"
                      type="number"
                      min={0}
                      max={11}
                      value={heightInInput}
                      onChange={(e) => setHeightInInput(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Activity & Goal (used by Calories, Protein, Macros) */}
          {(activeTab === 'calories' || activeTab === 'protein' || activeTab === 'macros') && (
            <div className="space-y-4 pt-2 border-t border-white/10">
              <div>
                <label htmlFor="calc-activity" className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                  Activity Level
                </label>
                <select
                  id="calc-activity"
                  value={activityId}
                  onChange={(e) => setActivityId(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                >
                  {ACTIVITY_MULTIPLIERS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                  Primary Goal
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'lose', label: 'Fat Loss' },
                    { id: 'maintain', label: 'Maintain' },
                    { id: 'gain', label: 'Build Muscle' },
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoal(g.id)}
                      className={`rounded-lg py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                        goal === g.id
                          ? 'border-[#C6FF00] bg-[#C6FF00]/15 text-[#C6FF00]'
                          : 'border-white/10 bg-[#1A1A1E] text-[#9A9AA3]'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {activeTab === 'macros' && (
                <div>
                  <label htmlFor="calc-macro-split" className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Macro Split
                  </label>
                  <select
                    id="calc-macro-split"
                    value={macroPreset}
                    onChange={(e) => setMacroPreset(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  >
                    <option value="highProtein">High Protein (40P / 35C / 25F)</option>
                    <option value="balanced">Balanced Athlete (30P / 40C / 30F)</option>
                    <option value="performance">Endurance / Performance (25P / 50C / 25F)</option>
                    <option value="lowCarb">Low Carb Cut (40P / 20C / 40F)</option>
                  </select>
                </div>
              )}
            </div>
          )}

          {/* Water extra input */}
          {activeTab === 'water' && (
            <div className="pt-2 border-t border-white/10">
              <label htmlFor="calc-workout-min" className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                Daily Training Duration: <span className="text-[#C6FF00]">{exerciseMinutes} min</span>
              </label>
              <input
                id="calc-workout-min"
                type="range"
                min={0}
                max={180}
                step={15}
                value={exerciseMinutes}
                onChange={(e) => setExerciseMinutes(e.target.value)}
                className="w-full accent-[#C6FF00]"
              />
            </div>
          )}

          {/* Body Fat Navy inputs */}
          {activeTab === 'bodyfat' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-1.5">
                  Neck ({unit === 'metric' ? 'cm' : 'in'})
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={unit === 'metric' ? neckCm : neckIn}
                  onChange={(e) =>
                    unit === 'metric' ? setNeckCm(e.target.value) : setNeckIn(e.target.value)
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-1.5">
                  Waist ({unit === 'metric' ? 'cm' : 'in'})
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={unit === 'metric' ? waistCm : waistIn}
                  onChange={(e) =>
                    unit === 'metric' ? setWaistCm(e.target.value) : setWaistIn(e.target.value)
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                />
              </div>
              {gender === 'female' && (
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-1.5">
                    Hip ({unit === 'metric' ? 'cm' : 'in'})
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={unit === 'metric' ? hipCm : hipIn}
                    onChange={(e) =>
                      unit === 'metric' ? setHipCm(e.target.value) : setHipIn(e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {/* 1RM inputs */}
          {activeTab === '1rm' && (
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                  Weight Lifted ({unit === 'metric' ? 'kg' : 'lbs'})
                </label>
                <input
                  type="number"
                  min={10}
                  value={unit === 'metric' ? liftWeightKg : liftWeightLb}
                  onChange={(e) =>
                    unit === 'metric'
                      ? setLiftWeightKg(e.target.value)
                      : setLiftWeightLb(e.target.value)
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                  Reps Performed (1–15)
                </label>
                <input
                  type="number"
                  min={1}
                  max={15}
                  value={liftReps}
                  onChange={(e) => setLiftReps(Math.max(1, Math.min(15, Number(e.target.value) || 1)))}
                  className="w-full rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Right: Animated Results */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#121214] p-6 sm:p-8 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* BMI */}
              {activeTab === 'bmi' && bmiRes && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#9A9AA3]">
                        Body Mass Index
                      </span>
                      <div className="font-display text-7xl text-[#F5F5F5] leading-none mt-1">
                        {bmiRes.bmi}
                      </div>
                    </div>
                    <span
                      className="rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#0A0A0B]"
                      style={{ backgroundColor: bmiRes.color }}
                    >
                      {bmiRes.category}
                    </span>
                  </div>

                  {/* Animated Gauge Bar */}
                  <div className="space-y-2">
                    <div className="relative h-4 w-full overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-[#C6FF00] via-amber-400 to-[#FF5A1F]">
                      <motion.div
                        animate={{
                          left: `${Math.min(96, Math.max(4, ((bmiRes.bmi - 15) / 25) * 100))}%`,
                        }}
                        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                        className="absolute top-0 bottom-0 w-1.5 -translate-x-1/2 bg-white shadow-[0_0_10px_#fff]"
                      />
                    </div>
                    <div className="flex justify-between text-[11px] font-mono text-[#9A9AA3]">
                      <span>15 (Under)</span>
                      <span>18.5–24.9 (Normal)</span>
                      <span>25–29.9 (Over)</span>
                      <span>30+ (Obese)</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#1A1A1E]/60 p-4 text-sm text-[#9A9AA3]">
                    Healthy weight range for your height:{' '}
                    <span className="text-[#C6FF00] font-semibold">
                      {formatWeight(bmiRes.minHealthyKg)} – {formatWeight(bmiRes.maxHealthyKg)}
                    </span>
                  </div>
                </div>
              )}

              {/* Calories */}
              {activeTab === 'calories' && calRes && (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#9A9AA3]">
                      Daily Calorie Target ({goal.toUpperCase()})
                    </span>
                    <div className="font-display text-7xl text-[#C6FF00] leading-none mt-1">
                      {calRes.target.toLocaleString()} <span className="text-3xl text-[#9A9AA3]">KCAL</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-white/10 bg-[#1A1A1E]/70 p-4">
                      <span className="text-xs uppercase tracking-wider text-[#9A9AA3]">
                        Basal Metabolic Rate (BMR)
                      </span>
                      <p className="font-display text-4xl text-[#F5F5F5] mt-1">
                        {calRes.bmr.toLocaleString()} kcal
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#1A1A1E]/70 p-4">
                      <span className="text-xs uppercase tracking-wider text-[#9A9AA3]">
                        Maintenance (TDEE)
                      </span>
                      <p className="font-display text-4xl text-[#F5F5F5] mt-1">
                        {calRes.tdee.toLocaleString()} kcal
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Protein */}
              {activeTab === 'protein' && proteinRes && (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#9A9AA3]">
                      Optimal Daily Protein
                    </span>
                    <div className="font-display text-7xl text-[#C6FF00] leading-none mt-1">
                      {proteinRes.optimalGrams}g <span className="text-3xl text-[#9A9AA3]">/ DAY</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#1A1A1E]/70 p-5 space-y-2">
                    <p className="text-sm text-[#F5F5F5]">
                      Recommended Range:{' '}
                      <span className="font-bold text-[#C6FF00]">
                        {proteinRes.minGrams}g – {proteinRes.maxGrams}g
                      </span>
                    </p>
                    <p className="text-xs text-[#9A9AA3]">
                      Split evenly across 3–5 meals ({Math.round(proteinRes.optimalGrams / 4)}g per meal) to maximize muscle protein synthesis.
                    </p>
                  </div>
                </div>
              )}

              {/* Macros with Animated Donut Chart */}
              {activeTab === 'macros' && macroRes && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                  <div className="relative mx-auto h-48 w-48">
                    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                      <circle
                        cx="60"
                        cy="60"
                        r="48"
                        fill="none"
                        stroke="#1A1A1E"
                        strokeWidth="14"
                      />
                      {/* Protein */}
                      <motion.circle
                        cx="60"
                        cy="60"
                        r="48"
                        fill="none"
                        stroke="#C6FF00"
                        strokeWidth="14"
                        strokeDasharray={`${(macroRes.percentages.protein / 100) * 301.6} 301.6`}
                        initial={{ strokeDashoffset: 301.6 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 0.7 }}
                      />
                      {/* Carbs */}
                      <motion.circle
                        cx="60"
                        cy="60"
                        r="48"
                        fill="none"
                        stroke="#F5F5F5"
                        strokeWidth="14"
                        strokeDasharray={`${(macroRes.percentages.carbs / 100) * 301.6} 301.6`}
                        strokeDashoffset={-((macroRes.percentages.protein / 100) * 301.6)}
                      />
                      {/* Fat */}
                      <motion.circle
                        cx="60"
                        cy="60"
                        r="48"
                        fill="none"
                        stroke="#FF5A1F"
                        strokeWidth="14"
                        strokeDasharray={`${(macroRes.percentages.fat / 100) * 301.6} 301.6`}
                        strokeDashoffset={
                          -(((macroRes.percentages.protein + macroRes.percentages.carbs) / 100) *
                            301.6)
                        }
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-display text-3xl text-[#F5F5F5]">
                        {calRes?.target || 2200}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-[#9A9AA3]">
                        KCAL
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#1A1A1E]/70 p-3.5">
                      <span className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]">
                        <span className="h-3 w-3 rounded-full bg-[#C6FF00]" /> Protein ({macroRes.percentages.protein}%)
                      </span>
                      <span className="font-mono text-sm font-bold text-[#C6FF00]">
                        {macroRes.proteinG}g ({macroRes.proteinCal} kcal)
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#1A1A1E]/70 p-3.5">
                      <span className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]">
                        <span className="h-3 w-3 rounded-full bg-[#F5F5F5]" /> Carbs ({macroRes.percentages.carbs}%)
                      </span>
                      <span className="font-mono text-sm font-bold text-[#F5F5F5]">
                        {macroRes.carbsG}g ({macroRes.carbsCal} kcal)
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#1A1A1E]/70 p-3.5">
                      <span className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]">
                        <span className="h-3 w-3 rounded-full bg-[#FF5A1F]" /> Fats ({macroRes.percentages.fat}%)
                      </span>
                      <span className="font-mono text-sm font-bold text-[#FF5A1F]">
                        {macroRes.fatG}g ({macroRes.fatCal} kcal)
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Water */}
              {activeTab === 'water' && waterRes && (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#9A9AA3]">
                      Daily Hydration Target
                    </span>
                    <div className="font-display text-7xl text-[#C6FF00] leading-none mt-1">
                      {waterRes.liters} <span className="text-3xl text-[#9A9AA3]">LITERS</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-white/10 bg-[#1A1A1E]/70 p-4">
                      <span className="text-xs uppercase tracking-wider text-[#9A9AA3]">Fluid Ounces</span>
                      <p className="font-display text-4xl text-[#F5F5F5] mt-1">{waterRes.ounces} oz</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#1A1A1E]/70 p-4">
                      <span className="text-xs uppercase tracking-wider text-[#9A9AA3]">250ml Glasses</span>
                      <p className="font-display text-4xl text-[#F5F5F5] mt-1">{waterRes.cups} cups</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Body Fat % */}
              {activeTab === 'bodyfat' && (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#9A9AA3]">
                      US Navy Body Fat Estimate
                    </span>
                    <div className="font-display text-7xl text-[#C6FF00] leading-none mt-1">
                      {bodyFatRes !== null ? `${bodyFatRes}%` : 'Invalid Input'}
                    </div>
                  </div>
                  <p className="text-sm text-[#9A9AA3]">
                    {bodyFatRes !== null
                      ? 'Calculated using the US Navy circumference method. Pair with an InBody 3D scan at our front desk for segmental lean mass.'
                      : 'Ensure waist circumference is larger than neck circumference.'}
                  </p>
                </div>
              )}

              {/* Ideal Weight */}
              {activeTab === 'ideal' && idealRes && (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#9A9AA3]">
                      Athletic Ideal Weight Target
                    </span>
                    <div className="font-display text-7xl text-[#C6FF00] leading-none mt-1">
                      {formatWeight(idealRes.idealKg)}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#1A1A1E]/70 p-4 text-sm text-[#9A9AA3]">
                    Optimal athletic corridor:{' '}
                    <span className="font-semibold text-[#F5F5F5]">
                      {formatWeight(idealRes.rangeMinKg)} – {formatWeight(idealRes.rangeMaxKg)}
                    </span>
                  </div>
                </div>
              )}

              {/* 1-Rep Max */}
              {activeTab === '1rm' && oneRmRes && (
                <div className="space-y-5">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#9A9AA3]">
                      Estimated 1-Rep Max (Epley)
                    </span>
                    <div className="font-display text-7xl text-[#C6FF00] leading-none mt-1">
                      {oneRmRes.oneRm}{' '}
                      <span className="text-3xl text-[#9A9AA3]">
                        {unit === 'metric' ? 'KG' : 'LBS'}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {oneRmRes.percentages.map((row) => (
                      <div
                        key={row.pct}
                        className="rounded-lg border border-white/10 bg-[#1A1A1E]/80 p-2.5 text-center"
                      >
                        <div className="text-[10px] font-mono text-[#C6FF00]">{row.pct}%</div>
                        <div className="font-display text-xl text-[#F5F5F5] mt-0.5">
                          {row.weight}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Save & Pre-fill Summary Bar */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#9A9AA3] space-y-0.5">
              <p className="text-[#F5F5F5] font-semibold uppercase tracking-wider">
                Live Snapshot
              </p>
              <p>
                BMI {bmiRes?.bmi ?? '—'} • Target {calRes?.target ?? '—'} kcal • Protein{' '}
                {proteinRes?.optimalGrams ?? '—'}g
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" size="sm" onClick={handleSaveResults}>
                <BookmarkCheck className="h-4 w-4" />
                {savedNotice ? 'Saved!' : 'Save My Results'}
              </Button>
              <Button size="sm" onClick={handleUseInAdmission}>
                Use in Admission Form <ArrowDownCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
