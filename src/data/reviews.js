import { IMAGES } from '../assets/images/images';

export const ratingSummary = {
  average: 4.9,
  totalReviews: 1284,
  breakdown: [
    { stars: 5, percent: 91 },
    { stars: 4, percent: 7 },
    { stars: 3, percent: 1.5 },
    { stars: 2, percent: 0.5 },
    { stars: 1, percent: 0 },
  ],
};

export const reviewCategories = [
  'All',
  'Weight Loss',
  'Muscle Gain',
  'Strength',
  'Beginners',
];

export const reviewsData = [
  {
    id: 'r1',
    name: 'Marcus Vance',
    plan: 'Elite Member',
    category: 'Strength',
    rating: 5,
    avatar: IMAGES.avatars[0],
    quote:
      'Added 95 lbs to my deadlift in 16 weeks. The calibrated plates, chalk stations, and coaches who actually understand biomechanics make this place unmatched.',
    date: '2 weeks ago',
  },
  {
    id: 'r2',
    name: 'Elena Rostova',
    plan: 'Pro Member',
    category: 'Weight Loss',
    rating: 5,
    avatar: IMAGES.avatars[1],
    quote:
      'Dropped 28 lbs of fat while keeping my energy sky-high. The HIIT turf sessions feel like training for a championship fight—zero ego, pure grit.',
    date: '1 month ago',
  },
  {
    id: 'r3',
    name: 'Devon Brooks',
    plan: 'Pro Member',
    category: 'Muscle Gain',
    rating: 5,
    avatar: IMAGES.avatars[2],
    quote:
      'Cleanest, meanest iron room in the city. Having 24/7 access means I can hit a 5 AM hypertrophy block before work without ever waiting on a rack.',
    date: '3 weeks ago',
  },
  {
    id: 'r4',
    name: 'Aria Chen',
    plan: 'Basic Member',
    category: 'Beginners',
    rating: 5,
    avatar: IMAGES.avatars[3],
    quote:
      'I was terrified of free weights before joining. The onboarding assessment broke down every movement pattern so I felt confident from day one.',
    date: '1 month ago',
  },
  {
    id: 'r5',
    name: 'Liam O’Connor',
    plan: 'Elite Member',
    category: 'Strength',
    rating: 5,
    avatar: IMAGES.avatars[4],
    quote:
      'At 42, I’m stronger than I was in college. Combining heavy barbell blocks with the infrared sauna and cold plunge completely fixed my recovery.',
    date: '5 days ago',
  },
  {
    id: 'r6',
    name: 'Zara Patel',
    plan: 'Pro Member',
    category: 'Weight Loss',
    rating: 5,
    avatar: IMAGES.avatars[5],
    quote:
      'The macro blueprint + 6 PM Metcon crew changed my life. Down 4 dress sizes in 5 months and I genuinely look forward to walking through those doors.',
    date: '2 months ago',
  },
  {
    id: 'r7',
    name: 'Kenji Takahashi',
    plan: 'Pro Member',
    category: 'Muscle Gain',
    rating: 5,
    avatar: IMAGES.avatars[6],
    quote:
      'Put on 14 lbs of lean mass over two structured bulking cycles. Every piece of equipment is maintained like a Formula 1 garage.',
    date: '3 weeks ago',
  },
  {
    id: 'r8',
    name: 'Nadia Sterling',
    plan: 'Elite Member',
    category: 'Beginners',
    rating: 5,
    avatar: IMAGES.avatars[7],
    quote:
      'Started from zero stamina. Six months later I’m doing unassisted pull-ups and running 5Ks. The coaches treat your goals like their own.',
    date: '1 month ago',
  },
  {
    id: 'r9',
    name: 'Mateo Silva',
    plan: 'Pro Member',
    category: 'Strength',
    rating: 4,
    avatar: IMAGES.avatars[8],
    quote:
      'Unbelievable atmosphere—dark lighting, great sound system, zero distractions. Peak evening hours get lively, yet there’s always an open platform.',
    date: '2 weeks ago',
  },
  {
    id: 'r10',
    name: 'Hannah Lindqvist',
    plan: 'Pro Member',
    category: 'Weight Loss',
    rating: 5,
    avatar: IMAGES.avatars[9],
    quote:
      'Lost 22 lbs after pregnancy with safe, progressive strength coaching and athletic yoga mobility. Never felt pressured, only supported.',
    date: '1 month ago',
  },
  {
    id: 'r11',
    name: 'Victor Sterling',
    plan: 'Elite Member',
    category: 'Muscle Gain',
    rating: 5,
    avatar: IMAGES.avatars[10],
    quote:
      'The 1-on-1 form audits alone are worth the Elite tier. Fixed my shoulder impingement and added two inches to my chest and back.',
    date: '6 days ago',
  },
  {
    id: 'r12',
    name: 'Priya Nair',
    plan: 'Basic Member',
    category: 'Beginners',
    rating: 5,
    avatar: IMAGES.avatars[11],
    quote:
      'No judgment, no gimmicks. Just supportive members, immaculate locker rooms, and coaches who celebrate every personal record with you.',
    date: '3 weeks ago',
  },
];

export const videoTestimonials = [
  {
    id: 'v1',
    name: 'Marcus Vance',
    title: 'From Desk Burnout to a 500 lb Deadlift',
    duration: '02:45',
    tag: 'Strength Story',
    thumbnail: IMAGES.videoTestimonials[0],
  },
  {
    id: 'v2',
    name: 'Elena Rostova',
    title: 'How 45-Minute HIIT Rebuilt My Confidence',
    duration: '03:12',
    tag: 'Fat Loss Journey',
    thumbnail: IMAGES.videoTestimonials[1],
  },
  {
    id: 'v3',
    name: 'Devon Brooks',
    title: 'Inside My 6-Month Lean Mass Transformation',
    duration: '02:18',
    tag: 'Hypertrophy',
    thumbnail: IMAGES.videoTestimonials[2],
  },
];
