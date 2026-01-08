# 00_overview_purpose.md

## Project: HumanOS Demo Suite (Working Prototypes for Zoom)
A set of **two slick, working web prototypes** (Next.js) that *simulate* MillerKnoll’s “Digital Humans + Adaptive Furniture” strategy **without any physical chair/desk hardware**.

These demos are designed to be run live on a Zoom call and tell a coherent story end-to-end:
- **How products get designed** with digital humans + simulation + AI workflows
- **How users experience** adaptive furniture + Fit Profile + 360° Extended Health nudges
- How it becomes **recurring revenue** (Fit-as-a-Service + enterprise subscriptions)

---

## Why we’re building this (the purpose)
MillerKnoll’s challenge isn’t just “make a smarter chair.” The strategic narrative is:
1) **Design for every body** (population coverage, inclusive ergonomics)
2) **Products that adapt to the individual** (fit + posture intelligence)
3) **Software-like recurring services** (subscriptions for comfort + utilization intelligence)

The prototype suite should make that story *feel real* in ~10 minutes.

---

## The Demo Suite (2 apps)
### App 1 — **HumanOS Studio (Designer / R&D)**
A “digital test-before-build” experience:
- Choose population cohorts (region / percentile / mobility)
- Run simulated ergonomics checks (reach, posture, motion)
- Show “Ergonomic Coverage Score™”
- Show iteration loop: concept → sim → refine → validate

**Outcome:** credible “humanoid story” without sci-fi robots.

### App 2 — **HumanOS Companion (User / Phone)**
A consumer/employee-facing experience (mobile-first):
- “Fit Profile” onboarding (guided measurements / scan simulation)
- Chair/desk recommended settings + “fit-certified bundles”
- **360° Extended Health Service** nudges (micro-movement, breathing reset, jaw unclench)
- Privacy-first data controls + “what your employer sees” (anonymized)

**Outcome:** the wellbeing + personalization value becomes tangible.

---

## Demo principles (to keep it slick)
- **No hardware dependency.** Everything is simulated.
- **Working prototype > static slides.** Clickable flows, real UI states, realistic data.
- **Two audiences, one story:** execs/design leads (App 1) + end-users/buyers (App 2).
- **Non-medical positioning:** wellness + ergonomics, not diagnosis/treatment.
- **Trust by design:** opt-in, edge-first language, anonymized enterprise views.

---

## Recommended tech baseline
- Next.js (App Router) + Tailwind
- Mock “simulation” service layer (deterministic fake results)
- Scenario engine: presets (e.g., “Stressed posture collapse”, “Asymmetry discomfort”)
- Optional: local JSON fixtures to keep it reliable during Zoom

---

## Deliverable for the Zoom call
A single URL landing page that routes to:
- `/studio` (App 1)
- `/companion` (App 2)
- `/demo-mode` (guided script + 1-click scenarios)
