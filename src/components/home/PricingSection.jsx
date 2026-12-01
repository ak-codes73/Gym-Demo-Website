import { useNavigate } from 'react-router-dom';
import { Check, ArrowUpRight } from 'lucide-react';
import { pricingTiers } from '../../data/pricing';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function PricingSection() {
  const navigate = useNavigate();

  return (
    <section className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#0d0d0f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          align="center"
          eyebrow="Membership Tiers"
          title="INVEST IN YOUR"
          highlight="PEAK OUTPUT"
          subtitle="Transparent pricing with zero hidden initiation fees. Upgrade or freeze anytime."
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
          {pricingTiers.map((tier, idx) => (
            <Reveal key={tier.id} delay={idx * 0.08} className="h-full">
              <Card
                tilt={!tier.highlighted}
                glowColor={
                  tier.highlighted ? 'rgba(198, 255, 0, 0.22)' : 'rgba(255, 90, 31, 0.14)'
                }
                className={`h-full p-8 flex flex-col justify-between ${
                  tier.highlighted
                    ? 'border-[#C6FF00]/60 glow-border-animated lg:-translate-y-3 bg-[#151519]'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-display text-3xl tracking-wider text-[#F5F5F5]">
                      {tier.name}
                    </span>
                    {tier.badge && (
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                          tier.highlighted
                            ? 'bg-[#C6FF00] text-[#0A0A0B]'
                            : 'bg-[#FF5A1F]/20 text-[#FF5A1F] border border-[#FF5A1F]/40'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#9A9AA3]">{tier.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-1 border-b border-white/10 pb-6">
                    <span className="font-display text-6xl text-[#F5F5F5]">
                      ${tier.monthlyPrice}
                    </span>
                    <span className="text-sm text-[#9A9AA3]">/ month</span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-[#F5F5F5]/90">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C6FF00]/15 text-[#C6FF00]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Button
                    variant={tier.highlighted ? 'primary' : 'outline'}
                    size="lg"
                    className="w-full"
                    onClick={() => navigate(`/tools?plan=${tier.id}#admission`)}
                  >
                    {tier.cta} <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
