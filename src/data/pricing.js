export const pricingTiers = [
  {
    id: 'basic',
    name: 'BASIC',
    tagline: 'Essential Iron Access',
    monthlyPrice: 59,
    highlighted: false,
    badge: null,
    features: [
      '24/7 Biometric Gym Floor Access',
      'Competition Racks & Free Weights',
      'Cardio & Conditioning Theater',
      'Locker Rooms & Rain Showers',
      '1 Baseline Fitness Assessment',
    ],
    cta: 'Start Basic',
  },
  {
    id: 'pro',
    name: 'PRO',
    tagline: 'Most Popular Performance Tier',
    monthlyPrice: 99,
    highlighted: true,
    badge: 'MOST POPULAR',
    features: [
      'Everything in Basic + Unlimited Classes',
      'HIIT, CrossFit & Athletic Yoga Included',
      'Monthly InBody 3D Composition Scan',
      'Custom Macro & Training Blueprint',
      'Infrared Sauna & Cold Plunge Access',
      '2 Guest Passes Per Month',
    ],
    cta: 'Go Pro Now',
  },
  {
    id: 'elite',
    name: 'ELITE',
    tagline: 'Full Concierge Transformation',
    monthlyPrice: 179,
    highlighted: false,
    badge: 'ALL-ACCESS VIP',
    features: [
      'Everything in Pro + 4x 1-on-1 Coaching',
      'Weekly Coach Check-ins & Form Audit',
      'Priority Class & Recovery Booking',
      'Dedicated Private Locker & Laundry',
      'Unlimited Recovery Lab & Normatec',
      'Unlimited Guest Passes',
    ],
    cta: 'Join Elite',
  },
];

export const durationDiscounts = [
  { months: 1, label: '1 Month', discount: 0 },
  { months: 3, label: '3 Months', discount: 0.08 },
  { months: 6, label: '6 Months', discount: 0.15 },
  { months: 12, label: '12 Months', discount: 0.22 },
];

export const personalTrainerAddon = {
  id: 'pt-addon',
  label: 'Dedicated Personal Trainer Add-On (4 Sessions / Mo)',
  monthlyCost: 140,
};
