import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FitnessCalculators } from '../components/tools/FitnessCalculators';
import { AdmissionForm } from '../components/tools/AdmissionForm';
import { SectionTitle } from '../components/ui/SectionTitle';

export default function ToolsPage() {
  const [prefillData, setPrefillData] = useState(null);
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const initialPlanId = searchParams.get('plan');

  useEffect(() => {
    if (location.hash === '#admission') {
      setTimeout(() => {
        const el = document.getElementById('admission');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    }
  }, [location.hash]);

  const handleApplyToAdmission = (payload) => {
    setPrefillData(payload);
    const el = document.getElementById('admission');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="pt-28 pb-24">
      {/* Page Hero */}
      <section className="py-12 sm:py-16 border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C6FF00] mb-4">
              <span className="w-6 h-[2px] bg-[#C6FF00] inline-block" />
              Precision Performance Lab
            </span>
            <h1 className="font-display text-6xl sm:text-8xl uppercase leading-[0.88] text-[#F5F5F5]">
              CALCULATE YOUR{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF00] to-[#FF5A1F]">
                NUMBERS &amp; JOIN
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#9A9AA3]">
              Dial in your calories, macros, body fat, and 1-rep max in real time—then transfer your biometrics straight into your IRONFORGE membership application.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Calculators Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FitnessCalculators onApplyToAdmission={handleApplyToAdmission} />
        </div>
      </section>

      {/* Admission Form Section */}
      <section id="admission" className="py-16 sm:py-20 border-t border-white/[0.06]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="Member Onboarding"
            title="GYM ADMISSION"
            highlight="APPLICATION"
            subtitle="Complete your 4-step intake to lock in your membership tier and schedule your baseline InBody scan."
            className="mb-12"
          />
          <AdmissionForm prefillData={prefillData} initialPlanId={initialPlanId} />
        </div>
      </section>
    </main>
  );
}
