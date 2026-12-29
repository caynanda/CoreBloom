# CoreBloom

CoreBloom is a mobile-first home workout and nutrition app. It builds a daily session of at least 40 minutes, keeps form guides close at hand, and plans simple family meals with cups, spoons, calories, and macros.

All personal stats stay on the device. There is no account and no backend.

## Features

- Onboarding for age, height, weight, equipment, and training modes
- Deterministic daily workout generator with a 7-day rotating split
- Knee-friendly mode, postpartum core mode, dizziness precautions, and a lighter pelvic-comfort option
- Guided sessions with immediate set logging, an optional timer, pause and resume, block splits, and one-tap swaps
- Animated form guides for every exercise
- Repeatable daily meal template, swaps, food logging, household recipe amounts, and a matching grocery list
- Progress history and streaks
- Installable PWA

## Run

```bash
npm install
npm run dev
npm test
npm run build
```

## Guidance note

CoreBloom offers general fitness and nutrition guidance. Follow your doctor, especially for knee care, core recovery, and dizziness.

## Design notes

The current interface uses the Bloom direction: warm CoreBloom color, bottom tabs, and large tap targets. Form guides use bundled animations from the Open Exercises Dataset, CC BY 4.0. See CREDITS.md.
