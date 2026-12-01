/**
 * Centralized Gym Configuration
 * Change the brand name, contact details, or theme tokens here
 * to rebrand the entire application from a single file.
 */
export const siteConfig = {
  brandName: 'IRONFORGE FITNESS',
  shortName: 'IRONFORGE',
  brandMark: 'IF',
  tagline: 'FORGE YOUR BEST SELF',
  description:
    'A dark-luxury performance sanctuary engineered for raw strength, metabolic conditioning, and complete physical transformation.',
  contact: {
    address: '742 Mercer Industrial Blvd, Suite 100, Austin, TX 78701',
    phone: '+1 (512) 555-0194',
    email: 'concierge@ironforgefitness.com',
    hours: [
      { days: 'Mon - Fri', time: '24 Hours (Staffed 5 AM - 11 PM)' },
      { days: 'Sat - Sun', time: '24 Hours (Staffed 7 AM - 9 PM)' },
    ],
  },
  socials: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    tiktok: 'https://tiktok.com',
    twitter: 'https://x.com',
  },
  heroStats: [
    { label: 'Active Members', value: 4800, suffix: '+' },
    { label: 'Elite Coaches', value: 32, suffix: '' },
    { label: 'Years Strong', value: 12, suffix: '+' },
    { label: 'Calories Torched / Mo', value: 18, suffix: 'M+' },
  ],
  marqueeItems: [
    'STRENGTH',
    'CARDIO',
    'HIIT',
    'YOGA',
    'CROSSFIT',
    'OLYMPIC LIFTING',
    'RECOVERY',
  ],
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'Reviews & Journeys', path: '/reviews' },
    { label: 'Tools & Join', path: '/tools' },
  ],
};
