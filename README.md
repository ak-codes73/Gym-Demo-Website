# IRONFORGE FITNESS

A dark-luxury, high-contrast multi-page gym web application built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, **GSAP + ScrollTrigger**, **Lenis**, and **Lucide Icons**.

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Features

- **Home (`/`)**: Preloader curtain reveal, custom desktop cursor, scroll progress bar, split-text hero with parallax & marquee strip, GSAP parallax About collage, hover-preview Programs strip, 10-image Gallery with keyboard-navigable Lightbox, Pricing tiers with animated glowing Pro border, and validated Contact form.
- **Reviews & Journeys (`/reviews`)**: Animated rating summary bars, filterable 12-card testimonial wall, 4 transformation stories with interactive **Before/After drag sliders** and milestone timelines, plus video story previews.
- **Tools & Admission (`/tools`)**:
  - **8 Real-Time Calculators** (BMI with animated gauge, Calorie BMR/TDEE, Protein, Macro Donut Chart, Water Intake, US Navy Body Fat %, Ideal Weight, and Epley 1-Rep Max) with Metric/Imperial toggle.
  - **Save & Pre-fill**: Save calculator snapshots to `localStorage` and inject biometrics directly into the Admission Form.
  - **4-Step Admission Wizard**: Personal Info, Fitness Profile, Plan & Duration with live pricing, and Emergency Contact + Terms with `canvas-confetti` celebration.

---

## How to Customize

### 1. Gym Name, Contact Info & Stats
Edit `src/config/siteConfig.js`:
- `brandName`, `shortName`, `brandMark`, `tagline`
- `contact` (address, phone, email, hours)
- `heroStats`, `marqueeItems`, `navLinks`

### 2. Colors & Typography
Edit `src/index.css`:
- CSS variables in `:root` and `@theme`:
  - `--bg-base: #0A0A0B`
  - `--bg-card: #121214`
  - `--bg-elevated: #1A1A1E`
  - `--accent-lime: #C6FF00`
  - `--accent-orange: #FF5A1F`

### 3. Images & AI Prompts
All image URLs are centralized in `src/assets/images/images.js`.
To replace placeholders with your own AI-generated assets, drop images into `src/assets/images/` and update `images.js`. Detailed Midjourney/DALL-E prompts for every image slot are documented in `IMAGE_PROMPTS.md`.

### 4. Backend Integration (Node / Express / MongoDB)
`src/utils/admissionStorage.js` currently persists admission applications to `localStorage` under `ironforge_admissions_v1`. Replace `admissionService.submitApplication()` with a `fetch('/api/admissions', ...)` call when connecting your backend.
