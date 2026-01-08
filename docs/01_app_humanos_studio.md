# 01_app_humanos_studio.md

## App 1: HumanOS Studio (Designer / R&D Prototype)

### Why this app exists
This demo makes the **design + testing advantage** legible:
- MillerKnoll doesn’t just make iconic products
- MillerKnoll builds a **human-centered AI platform** using digital humans + simulation
- This enables **faster R&D**, fewer late redesigns, and **measurable “fits every body” claims**

This is the “humanoid robot story” reframed as **digital humans + calibrated testing**.

---

## What the app demonstrates (core ideas)
1. **Digital Humans Pipeline**
   - Select cohorts (5th–95th percentile, high BMI, older mobility-limited)
   - Visualize “population tails” that typical design misses

2. **Ergonomics Simulation (Mocked)**
   - Posture / reach / motion checks (RAMSIS-like)
   - Ingress/egress and micro-movement support signals

3. **Ergonomic Coverage Score™ (Mock metric)**
   - A simple headline KPI: “Validated for X% of workforce across cohorts”
   - Drilldown by region / age / gender / mobility

4. **Digital test-before-build loop**
   - Concept CAD → Ergonomics sim → Structural sim → Comfort risk → Validation plan
   - Output: what changed between iterations and why

---

## Experience: key screens (clickable flow)
### 1) Landing / Narrative
- “HumanOS Studio: Design for Every Body”
- Three pillars: Digital Humans → AI Design Engine → Adaptive Products

### 2) Cohort Builder
- Pick region (US/EU/China)
- Choose percentile presets
- Add constraints: mobility-limited, high BMI, aging
- Output: “Coverage Set” summary

### 3) Chair Concept Playground (Simulated)
- A chair concept card with adjustable parameters:
  - seat depth range, lumbar range, armrest range, tilt resistance band
- Click “Run Simulation” (fast, deterministic)
- Return a results panel:
  - reach issues, pressure hot spots, posture risk flags
  - “pass/fail” by cohort

### 4) Coverage Score Dashboard
- Big number: “Coverage: 86%”
- Breakdown table (by cohort)
- “Design actions to improve score” (suggested deltas)

### 5) Validation Plan (Humanoid proxies)
- What we’d validate physically:
  - instrumented rigs for sit/stand cycles
  - lateral shift / recline twist cycles
  - armrest loading
- “Why simulation alone isn’t enough” (truth serum narrative)

---

## What can be faked (and should be)
To keep it robust and demo-friendly:
- Simulation results are **mocked**, not computed (pre-authored JSON)
- Cohorts are **presets**, not real Humanetics data
- Coverage score is a **derived demo metric** from the preset scenario outcomes

The point is *credibility and clarity*, not scientific accuracy in this demo.

---

## Success criteria (for the Zoom demo)
- Viewers immediately “get” why Humanetics + AI matters to product innovation
- The **coverage score** feels like a defensible product claim framework
- The workflow suggests **speed + confidence** (no endless prototyping)
