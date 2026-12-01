import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { pricingTiers, durationDiscounts, personalTrainerAddon } from '../../data/pricing';
import { admissionService } from '../../utils/admissionStorage';
import { Button } from '../ui/Button';

const STEPS = [
  { id: 1, title: 'Personal Info' },
  { id: 2, title: 'Fitness Profile' },
  { id: 3, title: 'Membership Plan' },
  { id: 4, title: 'Review & Submit' },
];

export function AdmissionForm({ prefillData, initialPlanId }) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const [form, setForm] = useState({
    // Step 1
    fullName: '',
    dob: '',
    gender: 'male',
    phone: '',
    email: '',
    address: '',
    // Step 2
    heightCm: '178',
    weightKg: '78',
    fitnessGoal: 'Fat Loss',
    experienceLevel: 'Intermediate',
    healthConditions: '',
    preferredTiming: 'Morning (5 AM – 11 AM)',
    // Step 3
    planId: initialPlanId || 'pro',
    durationMonths: 3,
    addPersonalTrainer: false,
    // Step 4
    emergencyName: '',
    emergencyPhone: '',
    emergencyRelation: '',
    agreeTerms: false,
  });

  useEffect(() => {
    if (!prefillData) return;
    const goalMap = {
      lose: 'Fat Loss',
      maintain: 'Athletic Conditioning',
      gain: 'Muscle Gain',
    };
    setForm((prev) => ({
      ...prev,
      gender: prefillData.gender || prev.gender,
      heightCm: prefillData.heightCm ? String(prefillData.heightCm) : prev.heightCm,
      weightKg: prefillData.weightKg ? String(prefillData.weightKg) : prev.weightKg,
      fitnessGoal: goalMap[prefillData.goal] || prev.fitnessGoal,
    }));
  }, [prefillData]);

  useEffect(() => {
    if (initialPlanId && pricingTiers.some((t) => t.id === initialPlanId)) {
      setForm((prev) => ({ ...prev, planId: initialPlanId }));
    }
  }, [initialPlanId]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const selectedTier = pricingTiers.find((t) => t.id === form.planId) || pricingTiers[1];
  const selectedDuration =
    durationDiscounts.find((d) => d.months === form.durationMonths) || durationDiscounts[1];

  const baseMonthly = selectedTier.monthlyPrice;
  const ptCost = form.addPersonalTrainer ? personalTrainerAddon.monthlyCost : 0;
  const discountedMonthly = Math.round(baseMonthly * (1 - selectedDuration.discount));
  const totalDueToday = (discountedMonthly + ptCost) * selectedDuration.months;

  const validateStep = (targetStep) => {
    const next = {};
    if (targetStep === 1) {
      if (!form.fullName.trim()) next.fullName = 'Full name is required.';
      if (!form.dob) next.dob = 'Date of birth is required.';
      if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
        next.phone = 'Valid phone number is required.';
      }
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        next.email = 'Valid email is required.';
      }
      if (!form.address.trim()) next.address = 'Street address is required.';
    }
    if (targetStep === 2) {
      if (!form.heightCm || Number(form.heightCm) < 100) next.heightCm = 'Enter valid height.';
      if (!form.weightKg || Number(form.weightKg) < 30) next.weightKg = 'Enter valid weight.';
    }
    if (targetStep === 4) {
      if (!form.emergencyName.trim()) next.emergencyName = 'Emergency contact name is required.';
      if (!form.emergencyPhone.trim() || form.emergencyPhone.replace(/\D/g, '').length < 7) {
        next.emergencyPhone = 'Valid emergency phone is required.';
      }
      if (!form.agreeTerms) next.agreeTerms = 'You must accept the membership terms & waiver.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const handleBack = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    const record = await admissionService.submitApplication({
      ...form,
      pricingSnapshot: {
        planName: selectedTier.name,
        durationMonths: selectedDuration.months,
        discountedMonthly,
        personalTrainerAddon: form.addPersonalTrainer,
        totalDue: totalDueToday,
      },
      calculatorSnapshot: prefillData || null,
    });

    setSubmittedRecord(record);
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#C6FF00', '#FF5A1F', '#F5F5F5'],
    });
  };

  if (submittedRecord) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-[#C6FF00]/40 bg-[#121214] p-8 sm:p-14 text-center space-y-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#C6FF00] text-[#0A0A0B] shadow-[0_0_32px_rgba(198,255,0,0.5)]"
        >
          <CheckCircle2 className="h-10 w-10" />
        </motion.div>

        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C6FF00]">
            Application ID: {submittedRecord.id}
          </span>
          <h3 className="font-display text-5xl sm:text-6xl text-[#F5F5F5] mt-2">
            WELCOME TO THE FLOOR, {submittedRecord.fullName.split(' ')[0].toUpperCase()}
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#9A9AA3]">
            Your <span className="text-[#F5F5F5] font-semibold">{selectedTier.name}</span> ({selectedDuration.label}) admission has been saved. Our onboarding team will issue your 24/7 biometric keycard at your first session.
          </p>
        </div>

        <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-[#1A1A1E]/70 p-5 text-left text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-[#9A9AA3]">Plan</span>
            <span className="text-[#F5F5F5] font-semibold">{selectedTier.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#9A9AA3]">Term</span>
            <span className="text-[#F5F5F5]">{selectedDuration.label}</span>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-2">
            <span className="text-[#9A9AA3]">Total</span>
            <span className="font-display text-2xl text-[#C6FF00]">${totalDueToday}</span>
          </div>
        </div>

        <Button
          variant="outline"
          onClick={() => {
            setSubmittedRecord(null);
            setStep(1);
          }}
        >
          Submit Another Application
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-[#121214] p-6 sm:p-10">
      {/* Progress Bar */}
      <div className="mb-10">
        <div className="flex items-center justify-between gap-2 mb-3">
          {STEPS.map((s) => {
            const active = step === s.id;
            const done = step > s.id;
            return (
              <div key={s.id} className="flex-1 flex flex-col items-center text-center">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    done
                      ? 'bg-[#C6FF00] text-[#0A0A0B]'
                      : active
                      ? 'border-2 border-[#C6FF00] bg-[#C6FF00]/15 text-[#C6FF00]'
                      : 'border border-white/15 bg-[#1A1A1E] text-[#9A9AA3]'
                  }`}
                >
                  {done ? <Check className="h-4 w-4" /> : s.id}
                </div>
                <span
                  className={`mt-2 text-[11px] uppercase tracking-wider hidden sm:block ${
                    active || done ? 'text-[#F5F5F5] font-semibold' : 'text-[#9A9AA3]'
                  }`}
                >
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
            transition={{ duration: 0.35 }}
            className="h-full bg-gradient-to-r from-[#C6FF00] to-[#FF5A1F]"
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <AnimatePresence mode="wait">
          {/* STEP 1: PERSONAL */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5"
            >
              <h3 className="font-display text-3xl text-[#F5F5F5]">PERSONAL DETAILS</h3>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Jordan Vance"
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-[#FF5A1F]">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    value={form.dob}
                    onChange={(e) => updateField('dob', e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.dob && <p className="mt-1 text-xs text-[#FF5A1F]">{errors.dob}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Gender
                  </label>
                  <select
                    value={form.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Non-binary / Prefer not to say</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+1 (512) 555-0144"
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#FF5A1F]">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="jordan@domain.com"
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#FF5A1F]">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="420 Congress Ave, Austin, TX"
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.address && <p className="mt-1 text-xs text-[#FF5A1F]">{errors.address}</p>}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: FITNESS */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5"
            >
              <h3 className="font-display text-3xl text-[#F5F5F5]">FITNESS PROFILE</h3>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Height (cm) *
                  </label>
                  <input
                    type="number"
                    value={form.heightCm}
                    onChange={(e) => updateField('heightCm', e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.heightCm && <p className="mt-1 text-xs text-[#FF5A1F]">{errors.heightCm}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    value={form.weightKg}
                    onChange={(e) => updateField('weightKg', e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.weightKg && <p className="mt-1 text-xs text-[#FF5A1F]">{errors.weightKg}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Primary Fitness Goal
                  </label>
                  <select
                    value={form.fitnessGoal}
                    onChange={(e) => updateField('fitnessGoal', e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  >
                    <option>Fat Loss</option>
                    <option>Muscle Gain</option>
                    <option>Raw Strength / Powerlifting</option>
                    <option>Athletic Conditioning</option>
                    <option>Mobility & Longevity</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Experience Level
                  </label>
                  <select
                    value={form.experienceLevel}
                    onChange={(e) => updateField('experienceLevel', e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  >
                    <option>Beginner (0–6 months)</option>
                    <option>Intermediate</option>
                    <option>Advanced / Competitive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Preferred Training Window
                  </label>
                  <select
                    value={form.preferredTiming}
                    onChange={(e) => updateField('preferredTiming', e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  >
                    <option>Morning (5 AM – 11 AM)</option>
                    <option>Midday (11 AM – 4 PM)</option>
                    <option>Evening (4 PM – 10 PM)</option>
                    <option>Late Night (10 PM – 5 AM)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Injuries or Health Conditions (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.healthConditions}
                    onChange={(e) => updateField('healthConditions', e.target.value)}
                    placeholder="None, or e.g. mild knee tendinitis"
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: PLAN */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="font-display text-3xl text-[#F5F5F5]">SELECT YOUR PLAN</h3>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {pricingTiers.map((tier) => {
                  const selected = form.planId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => updateField('planId', tier.id)}
                      className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#C6FF00] bg-[#C6FF00]/10 shadow-[0_0_24px_rgba(198,255,0,0.2)]'
                          : 'border-white/10 bg-[#1A1A1E] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-2xl text-[#F5F5F5]">{tier.name}</span>
                        <span className="font-display text-3xl text-[#C6FF00]">
                          ${tier.monthlyPrice}
                          <span className="text-xs font-sans text-[#9A9AA3]">/mo</span>
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#9A9AA3]">{tier.tagline}</p>
                    </button>
                  );
                })}
              </div>

              {/* Duration */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                  Commitment Duration
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {durationDiscounts.map((d) => {
                    const selected = form.durationMonths === d.months;
                    return (
                      <button
                        key={d.months}
                        type="button"
                        onClick={() => updateField('durationMonths', d.months)}
                        className={`rounded-xl border p-3 text-center transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#C6FF00] bg-[#C6FF00]/15 text-[#C6FF00]'
                            : 'border-white/10 bg-[#1A1A1E] text-[#9A9AA3]'
                        }`}
                      >
                        <div className="text-sm font-bold">{d.label}</div>
                        <div className="text-[11px]">
                          {d.discount > 0 ? `Save ${Math.round(d.discount * 100)}%` : 'Standard'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* PT Add-on */}
              <label className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#1A1A1E] p-4 cursor-pointer">
                <div>
                  <span className="text-sm font-semibold text-[#F5F5F5]">
                    {personalTrainerAddon.label}
                  </span>
                  <p className="text-xs text-[#9A9AA3]">
                    Includes custom programming & weekly form audits.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-[#C6FF00]">
                    +${personalTrainerAddon.monthlyCost}/mo
                  </span>
                  <input
                    type="checkbox"
                    checked={form.addPersonalTrainer}
                    onChange={(e) => updateField('addPersonalTrainer', e.target.checked)}
                    className="h-5 w-5 accent-[#C6FF00]"
                  />
                </div>
              </label>

              {/* Live Price Summary */}
              <div className="rounded-2xl border border-[#C6FF00]/30 bg-[#0A0A0B] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#9A9AA3]">
                    Live Price Summary
                  </span>
                  <p className="text-sm text-[#F5F5F5] mt-0.5">
                    {selectedTier.name} (${discountedMonthly}/mo) × {selectedDuration.months} mo
                    {form.addPersonalTrainer ? ` + PT ($${ptCost}/mo)` : ''}
                  </p>
                </div>
                <div className="font-display text-4xl text-[#C6FF00]">
                  ${totalDueToday.toLocaleString()}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: EMERGENCY & REVIEW */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="font-display text-3xl text-[#F5F5F5]">
                EMERGENCY CONTACT & REVIEW
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    value={form.emergencyName}
                    onChange={(e) => updateField('emergencyName', e.target.value)}
                    placeholder="Morgan Vance"
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.emergencyName && (
                    <p className="mt-1 text-xs text-[#FF5A1F]">{errors.emergencyName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    value={form.emergencyPhone}
                    onChange={(e) => updateField('emergencyPhone', e.target.value)}
                    placeholder="+1 (512) 555-0188"
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.emergencyPhone && (
                    <p className="mt-1 text-xs text-[#FF5A1F]">{errors.emergencyPhone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A9AA3] mb-2">
                    Relationship
                  </label>
                  <input
                    type="text"
                    value={form.emergencyRelation}
                    onChange={(e) => updateField('emergencyRelation', e.target.value)}
                    placeholder="Spouse / Sibling"
                    className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C6FF00] focus:outline-none"
                  />
                </div>
              </div>

              {/* Review Summary */}
              <div className="rounded-2xl border border-white/10 bg-[#0A0A0B] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-xs uppercase text-[#9A9AA3]">Applicant</span>
                  <p className="text-[#F5F5F5] font-semibold">{form.fullName}</p>
                  <p className="text-xs text-[#9A9AA3]">{form.email} • {form.phone}</p>
                </div>
                <div>
                  <span className="text-xs uppercase text-[#9A9AA3]">Profile</span>
                  <p className="text-[#F5F5F5] font-semibold">
                    {form.heightCm} cm • {form.weightKg} kg • {form.fitnessGoal}
                  </p>
                  <p className="text-xs text-[#9A9AA3]">{form.preferredTiming}</p>
                </div>
                <div className="sm:col-span-2 border-t border-white/10 pt-3 flex items-center justify-between">
                  <span className="text-[#9A9AA3]">
                    {selectedTier.name} ({selectedDuration.label})
                    {form.addPersonalTrainer ? ' + Personal Trainer' : ''}
                  </span>
                  <span className="font-display text-3xl text-[#C6FF00]">
                    ${totalDueToday.toLocaleString()}
                  </span>
                </div>
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.agreeTerms}
                    onChange={(e) => updateField('agreeTerms', e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#C6FF00]"
                  />
                  <span className="text-xs text-[#9A9AA3] leading-relaxed">
                    I confirm that I am medically fit to participate in strength and conditioning training and agree to the IRONFORGE FITNESS facility rules and liability waiver.
                  </span>
                </label>
                {errors.agreeTerms && (
                  <p className="mt-1.5 text-xs text-[#FF5A1F]">{errors.agreeTerms}</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
          {step > 1 ? (
            <Button variant="outline" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
          ) : (
            <div className="flex items-center gap-2 text-xs text-[#9A9AA3]">
              <ShieldCheck className="h-4 w-4 text-[#C6FF00]" />
              <span>Zero-commitment cancellation anytime</span>
            </div>
          )}

          {step < 4 ? (
            <Button onClick={handleNext}>
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button type="submit" size="lg">
              Complete Admission <CheckCircle2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
