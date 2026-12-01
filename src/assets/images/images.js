/**
 * Centralized Image Registry
 * Replace any URL below with local imports (e.g. import heroImg from './hero.jpg')
 * or updated CDN assets without touching any component files.
 * See IMAGE_PROMPTS.md in the project root for AI generation prompts for every slot.
 */

export const IMAGES = {
  hero: {
    url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80',
    alt: 'Dark industrial strength training floor with dramatic overhead lighting at IRONFORGE FITNESS',
  },
  about: [
    {
      url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=80',
      alt: 'Athlete preparing for heavy barbell lift in moody gym lighting',
    },
    {
      url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80',
      alt: 'Calibrated weight plates and Olympic barbells on rack',
    },
    {
      url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80',
      alt: 'Personal trainer coaching athlete on form and intensity',
    },
  ],
  services: {
    strength: {
      url: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80',
      alt: 'Heavy strength training with chalk and barbell',
    },
    hiit: {
      url: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?auto=format&fit=crop&w=900&q=80',
      alt: 'High-intensity battle ropes conditioning session',
    },
    cardio: {
      url: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=80',
      alt: 'Athlete sprinting on curved assault treadmill',
    },
    yoga: {
      url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80',
      alt: 'Athletic mobility and recovery yoga session',
    },
    crossfit: {
      url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=900&q=80',
      alt: 'CrossFit rig and functional kettlebell training',
    },
    personal: {
      url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
      alt: 'One-on-one elite personal coaching session',
    },
  },
  gallery: [
    {
      id: 'g1',
      title: 'The Iron Pit',
      category: 'Strength Floor',
      url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
      alt: 'Main strength floor with competition racks',
    },
    {
      id: 'g2',
      title: 'Turf Conditioning Zone',
      category: 'HIIT & Sled',
      url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80',
      alt: 'Indoor sled turf lane under dramatic lights',
    },
    {
      id: 'g3',
      title: 'Dumbbell Arsenal',
      category: 'Free Weights',
      url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80',
      alt: 'Custom knurled dumbbells up to 150 lbs',
    },
    {
      id: 'g4',
      title: 'Metcon Rig',
      category: 'CrossFit',
      url: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=80',
      alt: 'Overhead pull-up rig and gymnastics rings',
    },
    {
      id: 'g5',
      title: 'Deadlift Platforms',
      category: 'Powerlifting',
      url: 'https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?auto=format&fit=crop&w=1200&q=80',
      alt: 'Oak and rubber Olympic lifting platforms',
    },
    {
      id: 'g6',
      title: 'Recovery & Mobility Lab',
      category: 'Recovery',
      url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
      alt: 'Quiet mobility and stretching studio',
    },
    {
      id: 'g7',
      title: 'Kettlebell Bay',
      category: 'Functional',
      url: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80',
      alt: 'Competition kettlebell rack',
    },
    {
      id: 'g8',
      title: 'Cardio Theater',
      category: 'Endurance',
      url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80',
      alt: 'Row of rowers, ski-ergs, and curved treadmills',
    },
    {
      id: 'g9',
      title: 'Evening Grind',
      category: 'Atmosphere',
      url: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Late night training session under neon accent lights',
    },
    {
      id: 'g10',
      title: 'Championship Plates',
      category: 'Equipment',
      url: 'https://images.unsplash.com/photo-1596357395217-80de13130e92?auto=format&fit=crop&w=1200&q=80',
      alt: 'Close-up of calibrated steel plates',
    },
  ],
  avatars: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  ],
  journeys: [
    {
      before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
      after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80',
    },
    {
      before: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
      after: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=900&q=80',
    },
    {
      before: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=80',
      after: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80',
    },
    {
      before: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=900&q=80',
      after: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80',
    },
  ],
  videoTestimonials: [
    {
      url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
      alt: 'Marcus Vance video story thumbnail',
    },
    {
      url: 'https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=800&q=80',
      alt: 'Elena Rostova video story thumbnail',
    },
    {
      url: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80',
      alt: 'Devon Brooks video story thumbnail',
    },
  ],
};
