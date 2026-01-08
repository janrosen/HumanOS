# 02_app_humanos_companion.md

## App 2: HumanOS Companion (User / Phone Prototype)

### Why this app exists
This demo shows the *user-facing* value that drives willingness to pay:
- **Fit as a Service** (mass personalization)
- **360° Extended Health Service** (wellness nudges, micro-movements, mindfulness)
- **Connected ergonomics subscriptions** (individual + enterprise layers)

It’s intentionally subtle, workplace-friendly, and **non-medical**.

---

## What the app demonstrates (core ideas)
1) **Fit Profile**
- Capture: “guided measurement” wizard (or simulated scan)
- Compute: Fit Profile generated
- Configure: recommended chair/desk settings + accessory bundle
- Sustain: periodic re-fit prompts (aging, injury, pregnancy — phrased carefully)

2) **360° Extended Health Service (your concept)**
- Micro-movement cues (20s stretch, shoulder relax)
- Mindfulness moments (one breath reset, grounding)
- Tension signals (jaw unclench, neck tension)
- “Stand / shift position” nudges
- PT-approved routines (presented as “tips” + “mobility routines”, not treatment)

3) **Privacy-first enterprise view**
- Individual sees personal insights
- Employer sees anonymized aggregates only (“comfort hotspots”, “sit/stand adoption”)
- Clear opt-in and control UI

---

## Experience: key screens (mobile-first)
### 1) Onboarding
- “Welcome to HumanOS Companion”
- Two buttons:
  - “Create Fit Profile”
  - “Try Demo Scenario”

### 2) Fit Profile Wizard (simulated)
- Step 1: Choose “scan” vs “guided measurements”
- Step 2: posture + discomfort check-in (dropdowns)
- Step 3: output:
  - “Your Fit Profile”
  - recommended chair settings (seat depth, lumbar tension, arm height, recline)
  - recommended accessories (“fit-certified bundle”)

### 3) Live Session Screen (the ‘slick’ moment)
A timeline-style “Today” feed:
- 10:12 — “Shift position for comfort (20s)”
- 11:05 — “Shoulder drop cue (10s)”
- 13:40 — “One breath reset (5s)”
- 15:10 — “Stand for a moment (30s)”
Include a “Why this suggestion?” drawer:
- “Sustained stillness detected”
- “Posture collapse pattern (simulated)”

### 4) 360° Health Library (workplace-friendly)
- Micro-stretches (desk safe)
- Mobility routines (PT-approved label; disclaimer)
- Mindful resets (10 seconds)
- “Ergonomic adjustments” micro-tutorials

### 5) Controls & Trust
- Toggle: “Personal nudges ON/OFF”
- Toggle: “Share anonymized workplace analytics ON/OFF”
- Plain-language explanations:
  - What’s stored
  - What’s shared
  - How it’s anonymized
  - “No medical diagnosis” disclaimer

### 6) Enterprise Snapshot (anonymized demo)
- “Comfort risk hotspots” heatmap (fake)
- “Sit/stand adoption” trend (fake)
- “Top interventions” list (e.g., posture coaching, workstation refresh guidance)

---

## What can be faked (and should be)
- All sensor inputs are simulated via:
  - scenario presets (“Stress slump”, “Stillness overload”, “Asymmetry discomfort”)
  - a “Play scenario” button that drives the feed
- The “why” explanations are deterministic text tied to the scenario
- Enterprise charts use pre-baked datasets

---

## Success criteria (for the Zoom demo)
- Feels like a real phone companion app someone would use
- Demonstrates *subtle* wellbeing value (not annoying, not clinical)
- Clearly communicates privacy and consent
- Connects directly to monetization:
  - Fit bundles + services
  - per-seat subscriptions (enterprise)
