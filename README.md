# CoreBloom

CoreBloom is a mobile-first home workout and nutrition app. It builds a daily session of at least 40 minutes, keeps form guides close at hand, and plans simple family meals with cups, spoons, calories, and macros.

All personal stats stay on the device. There is no account and no backend.

## Features

- Onboarding for age, height, weight, equipment, and training modes
- Deterministic daily workout generator with a 7-day rotating split
- Optional knee-friendly workouts, gentler core workouts, stand-up reminders, and a lighter core and hip option
- Guided sessions with one set-logging control, undo, an optional timer, pause and resume, block splits, and one-tap swaps
- Animated form guides for every exercise
- Repeatable daily meal template, swaps, inline recipes, a food log, extras logging, household recipe amounts, and a matching grocery list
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

CoreBloom offers general fitness and nutrition guidance. Stop if you feel pain, dizziness, or unusual pressure. Check with a clinician if you have a health condition.

## Design notes

The current interface uses the Bloom direction: warm CoreBloom color, bottom tabs, and large tap targets. Form guides use bundled animations from the Open Exercises Dataset, CC BY 4.0. See CREDITS.md.
