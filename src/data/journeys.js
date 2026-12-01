import { IMAGES } from '../assets/images/images';

export const journeysData = [
  {
    id: 'j1',
    name: 'Julian Mercer',
    age: 32,
    program: 'Metabolic Recomp & Strength',
    duration: '6 Months',
    statHighlight: '-38 lbs Fat • +9 lbs Lean Mass',
    beforeImage: IMAGES.journeys[0].before,
    afterImage: IMAGES.journeys[0].after,
    quote:
      'I walked in exhausted from 60-hour workweeks. Six months of 6 AM iron sessions and dialed-in macros gave me a body and mindset I didn’t think were possible.',
    milestones: [
      { time: 'Week 1', detail: 'Baseline InBody scan, movement screen & 3x/week full-body foundation.' },
      { time: 'Month 1', detail: 'Down 9 lbs, sleep quality surged, hit first pain-free barbell squat.' },
      { time: 'Month 3', detail: 'Transitioned to 4-day upper/lower split + 2 HIIT turf finishers.' },
      { time: 'Month 6', detail: '38 lbs down, 11.4% body fat, 315 lb deadlift personal record.' },
    ],
  },
  {
    id: 'j2',
    name: 'Sienna Vale',
    age: 28,
    program: 'Lean Sculpt & Athletic Conditioning',
    duration: '5 Months',
    statHighlight: '-24 lbs • 1st Unassisted Pull-Up',
    beforeImage: IMAGES.journeys[1].before,
    afterImage: IMAGES.journeys[1].after,
    quote:
      'I used to live on endless cardio machines with zero results. Learning to lift heavy at IRONFORGE completely reshaped my physique.',
    milestones: [
      { time: 'Week 1', detail: 'Replaced 100% of steady-state cardio with guided barbell mechanics.' },
      { time: 'Month 1', detail: 'Waist down 2.5 inches; energy stabilized across the entire workday.' },
      { time: 'Month 3', detail: 'Completed 5 consecutive chin-ups and 225 lb hip thrust.' },
      { time: 'Month 5', detail: '24 lbs lighter, visible athletic definition, and zero back pain.' },
    ],
  },
  {
    id: 'j3',
    name: 'Darius Cole',
    age: 39,
    program: 'Hypertrophy & Power Block',
    duration: '6 Months',
    statHighlight: '+16 lbs Lean Muscle • 2x Strength',
    beforeImage: IMAGES.journeys[2].before,
    afterImage: IMAGES.journeys[2].after,
    quote:
      'As a lifelong hardgainer, I needed real structure. My coach tracked every set, calibrated my surplus, and turned me into a tank.',
    milestones: [
      { time: 'Week 1', detail: 'Set 3,150 kcal surplus and 180g protein target with 4-day push/pull.' },
      { time: 'Month 1', detail: 'Gained 4 lbs lean weight; bench press jumped by 25 lbs.' },
      { time: 'Month 3', detail: 'Added Olympic accessory work and infrared recovery twice weekly.' },
      { time: 'Month 6', detail: '+16 lbs solid muscle, 275 lb bench press, 365 lb squat.' },
    ],
  },
  {
    id: 'j4',
    name: 'Camille Moreau',
    age: 34,
    program: 'CrossFit & Hybrid Athlete',
    duration: '4 Months',
    statHighlight: '-18 lbs • -9% Body Fat',
    beforeImage: IMAGES.journeys[3].before,
    afterImage: IMAGES.journeys[3].after,
    quote:
      'The community pushes you past the point where your mind wants to quit. Every milestone felt earned alongside teammates.',
    milestones: [
      { time: 'Week 1', detail: 'Mastered kettlebell swings, rowing pacing, and barbell cycling.' },
      { time: 'Month 1', detail: 'Shaved 90 seconds off baseline 2K row; dropped 6 lbs.' },
      { time: 'Month 3', detail: 'First Rx WOD completion with double-unders and box jumps.' },
      { time: 'Month 4', detail: 'Down 9% body fat and podiumed at our in-house Throwdown.' },
    ],
  },
];
