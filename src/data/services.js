import { IMAGES } from '../assets/images/images';

export const aboutFeatures = [
  {
    id: 'trainers',
    icon: 'Award',
    title: 'Expert Trainers',
    description:
      'CSCS-certified strength coaches, former competitors, and biomechanics specialists dedicated to every rep.',
  },
  {
    id: 'equipment',
    icon: 'Dumbbell',
    title: 'Modern Equipment',
    description:
      'Calibrated Eleiko plates, competition power racks, turf sled lanes, and biometric recovery chambers.',
  },
  {
    id: 'plans',
    icon: 'Target',
    title: 'Personalized Plans',
    description:
      'Periodized programming and macro targets calibrated to your body composition and performance goals.',
  },
  {
    id: 'access',
    icon: 'Clock',
    title: '24/7 Access',
    description:
      'Biometric keycard entry 365 days a year so your training schedule never bows to anyone else’s clock.',
  },
];

export const servicesData = [
  {
    id: 'strength',
    number: '01',
    title: 'STRENGTH',
    subtitle: 'Powerlifting & Hypertrophy',
    description:
      'Build dense, functional muscle on competition-grade squat racks, calibrated steel plates, and progressive overload blocks.',
    intensity: 'High / Heavy',
    duration: '60 Min',
    image: IMAGES.services.strength,
  },
  {
    id: 'hiit',
    number: '02',
    title: 'HIIT',
    subtitle: 'Metabolic Inferno',
    description:
      'Explosive intervals combining sled pushes, battle ropes, and erg sprints engineered to torch fat and elevate VO2 max.',
    intensity: 'Max Effort',
    duration: '45 Min',
    image: IMAGES.services.hiit,
  },
  {
    id: 'cardio',
    number: '03',
    title: 'CARDIO',
    subtitle: 'Engine & Endurance',
    description:
      'Heart-rate zone conditioning on curved non-motorized treadmills, Concept2 rowers, and ski-ergs for relentless stamina.',
    intensity: 'Moderate–High',
    duration: '50 Min',
    image: IMAGES.services.cardio,
  },
  {
    id: 'yoga',
    number: '04',
    title: 'YOGA',
    subtitle: 'Athletic Mobility & Flow',
    description:
      'Deep fascial release, joint longevity, and breathwork designed specifically for lifters and high-output athletes.',
    intensity: 'Recovery',
    duration: '55 Min',
    image: IMAGES.services.yoga,
  },
  {
    id: 'crossfit',
    number: '05',
    title: 'CROSSFIT',
    subtitle: 'Functional Conditioning',
    description:
      'High-skill Olympic lifting, gymnastics rig work, and daily WODs coached in a tight-knit competitive crew.',
    intensity: 'Extreme',
    duration: '60 Min',
    image: IMAGES.services.crossfit,
  },
  {
    id: 'personal',
    number: '06',
    title: 'PERSONAL TRAINING',
    subtitle: '1-on-1 Precision Coaching',
    description:
      'Dedicated coach, custom nutrition blueprint, video form breakdown, and weekly body-comp check-ins.',
    intensity: 'Tailored',
    duration: '60 Min',
    image: IMAGES.services.personal,
  },
];
