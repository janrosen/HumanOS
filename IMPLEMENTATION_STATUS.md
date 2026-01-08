# Implementation Status (as of January 8, 2026)

## What this project is

The MillerKnoll HumanOS Demo Suite is a Next.js prototype demonstrating **ergonomic intelligence and fit maintenance over time**. It consists of two web applications designed for stakeholder presentations, showing how chair-aware AI can transform both product design (for R&D teams) and ongoing user fit management (for end consumers).

**HumanOS Studio** is the designer/R&D tool that validates chair designs against population-wide digital human cohorts. **HumanOS Companion** is the user-facing experience that establishes personal fit baselines, detects ergonomic drift over time, and guides manual re-fits when needed.

### What this is NOT

- **Not motorized adjustment.** This system works with today's manually-adjustable chairs—no motors, no auto-adjustment.
- **Not a wearable.** Unlike watches or rings that track movement, this understands how your body interacts with *this specific chair*.
- **Not generic wellness.** Interventions are triggered by deviation from personal fit baselines, not by time-based reminders.

## Running it locally

### Prerequisites
- Node.js >= 18.0.0
- npm

### Install
```bash
npm install
```

### Run
```bash
npm run dev
# Or use the helper script:
./start.sh
```

### Key routes
| Route | Description |
|-------|-------------|
| `/` | Landing page with links to both apps |
| `/studio` | HumanOS Studio (Designer/R&D) |
| `/companion` | HumanOS Companion (Fit Maintenance) |
| `/demo-mode` | Guided presentation script with talking points |

## Implemented features

### App 1: HumanOS Studio (`/studio`)

**Pages/screens implemented:**
- Cohort Builder tab (with step indicator)
- Chair Playground tab (with interactive SVG visualization + Reset button)
- Coverage Score tab (results dashboard + digital human continuity callout)
- Validation Plan tab (physical testing roadmap)

**User flows that work end-to-end:**
1. Select population cohorts from 5 presets (US Standard, US Extended, EU Aging, APAC Compact, Global Inclusive)
2. Configure chair parameters via sliders (seat depth, lumbar range, armrest height, tilt resistance)
3. Reset parameters to defaults with one click
4. Run simulation (1.5s animated delay)
5. View Coverage Score with per-cohort breakdown (reach, posture, pressure scores)
6. See actionable design suggestions based on results
7. View digital human continuity message linking to Companion

**Step indicator:**
- Visual progress breadcrumb showing: Select Cohorts → Configure Chair → View Results → Plan Testing
- Steps show completed/current/pending states

**Inputs and controls:**
- Cohort multi-select (checkbox cards)
- Seat depth range sliders (min 14-17", max 17-21")
- Lumbar adjustment range sliders (min 0-2", max 3-6")
- Armrest height range sliders (min 6-8", max 9-13")
- Tilt resistance slider (1-5 levels)
- Reset to Defaults button

**Outputs shown:**
- Overall Coverage Score percentage (color-coded)
- Per-cohort pass/fail with individual reach/posture/pressure scores
- Issues list per cohort
- Design improvement suggestions
- Interactive SVG chair preview that responds to parameter changes
- Digital human continuity message

**Data sources:**
- `src/lib/mock-data.ts`: `cohortPresets` (5 cohorts), `defaultChairConfig`, `runSimulation()` function

### App 2: HumanOS Companion (`/companion`)

**Core positioning:** Fit maintenance over time—not wellness coaching.

**Pages/screens implemented:**
- Welcome/onboarding screen (with wearable differentiation copy)
- Fit Profile Wizard (3 steps with back navigation)
- Fit Results screen (with baseline settings + digital human link)
- **Fit Intelligence screen (NEW PRIMARY EXPERIENCE)**
- Ergonomic Interventions timeline
- Movement Library (with detail modals)
- Privacy & Controls settings
- Enterprise Dashboard (responds to privacy toggles)

**Fit Intelligence flow (NEW):**
- **Baseline Fit**: Shows stable state, "No intervention needed"
- **Drift Detection**: Displays deviations from baseline with specific impacts
- **Guided Re-fit**: Step-by-step manual adjustment instructions
- **Fit Restored**: Confirmation that baseline has been re-established
- Demo scenarios: Fit Stable, Early Drift, Posture Drift, Fit Restored

**Fit Profile flow:**
- Step 1: Height slider (58-80"), weight slider (100-300 lbs), torso length (short/average/long), arm length (short/average/long)
- Step 2: Posture tendency selection (forward-lean, upright, reclined, varies)
- Step 3: Discomfort areas multi-select (lower-back, upper-back, neck, shoulders, hips, wrists)
- Result: Fit baseline settings (seat depth, lumbar support, armrest height, recline angle)
- Digital human continuity callout: "Powered by digital human models"

**Ergonomic Interventions feed:**
- Fit-triggered, not time-based
- 3 scenario types: Lumbar Drift, Pressure Imbalance, Support Underuse
- Each nudge shows: time, title, duration, **reason by default**, instruction
- **Nudge interactions**: Done (complete), Later (snooze), X (dismiss)
- Fewer nudges per scenario (2 each) to emphasize rarity and intentionality

**Movement Library:**
- Corrective Micro-Movements category
- Mobility Sequences category (PT-Informed)
- Tension Release category
- **Detail modals** with instructions for each item

**Privacy/controls UI:**
- Toggle: Fit Interventions ON/OFF
- Toggle: Share Analytics ON/OFF
- Clear Fit Profile button
- Plain-language explanations for: What's stored, What's shared, How it's anonymized
- "Not a medical device" disclaimer

**Enterprise anonymized view:**
- **Responds to privacy toggles**: shows data when sharing enabled, shows "—" when disabled
- Fit Stability Rate stat
- Average Re-fits per month
- Common Drift Patterns bar chart
- Posture Variation Trend chart
- Top Re-fit Triggers list

**Persistence:**
- Fit Profile persisted to localStorage
- Preferences (toggles) persisted to localStorage
- Survives page refresh

**Wearable differentiation copy:**
- "Unlike wearables, this system understands how your body interacts with *this chair*. A watch knows you moved. The chair knows if you're supported."
- "Works with today's chairs — no new hardware required."

**Data sources:**
- `src/lib/mock-data.ts`: `generateFitProfile()` function, `fitIntelligenceScenarios` (4 scenarios), `wellnessScenarios` (3 fit-triggered scenarios), `enterpriseAnalytics`, `healthLibrary`

## Data + simulation model (simulated)

**All data is simulated.** There are no real sensors, no real pressure mats, no real movement tracking. This demo uses deterministic mock data to demonstrate the *concept* of fit intelligence.

**How deterministic results are produced:**
- `runSimulation()` calculates scores based on cohort constraints and chair config ranges
- Base scores are adjusted by: range bonuses (wider ranges = better coverage), constraint penalties (mobility-limited, aging, high-bmi)
- Results are deterministic given the same inputs
- `generateFitProfile()` calculates recommended settings from height/weight/posture inputs
- `fitIntelligenceScenarios` are pre-defined drift scenarios with specific deviations

**How to add a new fit intelligence scenario:**
1. Add a new object to `fitIntelligenceScenarios` array in `mock-data.ts`
2. Give it a unique `id`, `name`, `description`, `state`
3. Define `drift` object with `detected`, `severity`, `daysElapsed`, `deviations`
4. Optionally add `suggestedRefit` with steps

## Design system / UI

**Styling approach:**
- Tailwind CSS v4 with custom CSS variables
- No component library (shadcn, etc.)—all components are inline in page files
- Custom animations defined in `globals.css`: `animate-fade-in`, `animate-pulse-soft`, `animate-slide-up`
- Stagger classes for sequential animations

**Reusable components:**
- None extracted yet—all UI is inline in page components
- `src/components/` directory exists but is empty

**Color palette:**
- Primary (Studio): Blue (`#3b82f6`)
- Primary (Companion): Emerald (`#10b981`)
- Warning: Amber (`#f59e0b`)
- Danger: Red (`#ef4444`)
- Neutrals: Slate scale

## Not implemented yet

### App 1: HumanOS Studio
- [ ] Save/load chair configurations to localStorage
- [ ] Export coverage report (PDF/CSV)
- [ ] Side-by-side comparison of multiple chair configs
- [ ] Detailed per-cohort drill-down views
- [ ] 3D chair visualization (current is 2D SVG)
- [ ] Real anthropometric data integration

### App 2: HumanOS Companion
- [ ] Actual body scan or guided measurement with camera
- [ ] Real sensor integration (pressure mat, etc.)
- [ ] Streak tracking and gamification
- [ ] Push notifications
- [ ] Movement Library video/animation content
- [ ] Re-fit prompts for life changes (pregnancy, injury, aging)

### Shared/Platform
- [ ] User authentication
- [ ] Backend API (currently all client-side)
- [ ] Database for storing profiles and analytics
- [ ] Real enterprise data aggregation
- [ ] Admin dashboard for managing cohorts/scenarios
- [ ] Accessibility audit (WCAG compliance)
- [ ] Internationalization (i18n)
- [ ] Unit and integration tests

## Known issues / limitations

- **All data is simulated**: There are no real sensors. The demo simulates what the system *would* detect.
- **No responsive mobile testing**: Companion app styled mobile-first but not tested on actual devices
- **Movement Library items are text-only**: No video or animation content yet
- **Simulation is instant**: 1.5s delay is artificial; real ergonomics simulation would take longer
- **No error states**: Forms don't validate or show errors
- **SVG chair visualization is simplified**: Doesn't accurately represent real chair geometry

## Key messaging for demo

When presenting, emphasize:

1. **"This is fit intelligence, not wellness coaching."**
   - Interventions are triggered by deviation from personal baselines
   - Silence means the user is properly supported
   - Fewer, more meaningful interventions

2. **"Unlike wearables, we understand the chair."**
   - A watch knows you moved; the chair knows if you're supported
   - Chair-specific ergonomic awareness

3. **"Works with today's chairs."**
   - No motors, no auto-adjustment
   - Guides manual adjustment
   - No new hardware required

4. **"Design and delivery are connected."**
   - Same digital human models used in Studio define thresholds in Companion
   - Coverage scores become intervention triggers

## Next 5 highest-impact TODOs

1. **Add video/animation content to Movement Library** - Makes corrective exercises more actionable
2. **Extract reusable UI components** - Button, Card, Toggle, Slider components for consistency
3. **Add PDF export functionality to Studio** - Generate coverage report for stakeholder handoff
4. **Add accessibility audit** - Ensure demo meets basic WCAG standards
5. **Add comparison mode to Studio** - Side-by-side evaluation of chair configurations
