"use client";

import { useState } from "react";
import Link from "next/link";

interface DemoStep {
  id: string;
  app: "studio" | "companion";
  title: string;
  description: string;
  talkingPoints: string[];
  duration: string;
}

const demoScript: DemoStep[] = [
  {
    id: "intro",
    app: "studio",
    title: "Introduction: The HumanOS Vision",
    description: "Start on the landing page. Introduce the strategic narrative.",
    talkingPoints: [
      "MillerKnoll isn't just making smarter chairs — we're building a human-centered AI platform",
      "Three pillars: Digital Humans for testing, AI Design Engine for optimization, Adaptive Products for personalization",
      "Today I'll show you two working prototypes that bring this to life",
    ],
    duration: "2 min",
  },
  {
    id: "studio-cohorts",
    app: "studio",
    title: "Studio: Population Cohorts",
    description: "Navigate to Studio > Cohort Builder. Select diverse cohorts.",
    talkingPoints: [
      "We start with digital humans — simulated populations based on real anthropometric data",
      "Select cohorts by region, percentile range, and constraints like mobility or BMI",
      "This is how we validate 'fits every body' claims with real coverage data",
      "Notice the 'Global Inclusive' option — 45,000 digital humans with all constraints",
    ],
    duration: "2 min",
  },
  {
    id: "studio-simulation",
    app: "studio",
    title: "Studio: Chair Playground",
    description: "Go to Chair Playground. Adjust parameters and run simulation.",
    talkingPoints: [
      "Now we configure the chair concept — seat depth, lumbar range, armrest height",
      "These aren't arbitrary ranges — they map to real manufacturing constraints",
      "Click 'Run Simulation' — we're testing reach, posture, and pressure across all cohorts",
      "In production this connects to real RAMSIS-style ergonomics engines",
    ],
    duration: "2 min",
  },
  {
    id: "studio-coverage",
    app: "studio",
    title: "Studio: Coverage Score",
    description: "Review the Coverage Score dashboard.",
    talkingPoints: [
      "The Coverage Score is our headline metric — validated for X% of workforce",
      "Drill down by cohort to see which populations need design iteration",
      "Actionable suggestions: 'Increase lumbar range for aging workforce'",
      "This is how R&D teams iterate faster with confidence",
    ],
    duration: "1.5 min",
  },
  {
    id: "studio-validation",
    app: "studio",
    title: "Studio: Physical Validation",
    description: "Show the Validation Plan tab.",
    talkingPoints: [
      "Simulation accelerates design but doesn't replace physical testing",
      "We still validate with instrumented rigs and human subjects",
      "The difference: testing is now targeted, not exploratory",
      "Truth serum: simulation finds the issues, physical testing confirms the fixes",
    ],
    duration: "1 min",
  },
  {
    id: "companion-intro",
    app: "companion",
    title: "Companion: User Experience",
    description: "Switch to Companion app. Show the welcome screen.",
    talkingPoints: [
      "Now let's see the user side — this is what employees experience",
      "Mobile-first design for the modern hybrid worker",
      "Two value props: Fit Profile (personalization) and 360° Health (wellness)",
    ],
    duration: "1 min",
  },
  {
    id: "companion-fit",
    app: "companion",
    title: "Companion: Fit Profile Wizard",
    description: "Walk through the Fit Profile wizard.",
    talkingPoints: [
      "Quick onboarding: height, weight, torso/arm length, posture tendency",
      "Captures discomfort areas for accessory recommendations",
      "Result: personalized chair settings + 'Fit-Certified Bundle'",
      "This drives product attachment and accessory revenue",
    ],
    duration: "2 min",
  },
  {
    id: "companion-session",
    app: "companion",
    title: "Companion: Live Wellness Session",
    description: "Play the 'Stress Slump' scenario. Show nudges appearing.",
    talkingPoints: [
      "Throughout the day, subtle wellness nudges appear",
      "Micro-movements, breathing resets, posture cues, stand prompts",
      "Each nudge explains 'why' — not annoying, not clinical",
      "This is the 360° Extended Health Service in action",
    ],
    duration: "2 min",
  },
  {
    id: "companion-privacy",
    app: "companion",
    title: "Companion: Privacy & Trust",
    description: "Navigate to Privacy & Controls.",
    talkingPoints: [
      "Privacy is opt-in and transparent",
      "Users control personal nudges and analytics sharing separately",
      "Clear explanations: what's stored, what's shared, how it's anonymized",
      "Non-medical positioning with explicit disclaimer",
    ],
    duration: "1 min",
  },
  {
    id: "companion-enterprise",
    app: "companion",
    title: "Companion: Enterprise Dashboard",
    description: "Show the Enterprise View (anonymized).",
    talkingPoints: [
      "Employers see only anonymized aggregates — minimum 10-person groups",
      "Comfort hotspots, sit/stand adoption trends, intervention effectiveness",
      "This drives enterprise subscription value",
      "Data enables facilities planning and wellness ROI measurement",
    ],
    duration: "1.5 min",
  },
  {
    id: "wrap",
    app: "studio",
    title: "Wrap-Up: The Business Model",
    description: "Return to landing page for closing.",
    talkingPoints: [
      "Two audiences, one platform: R&D teams and end users",
      "Revenue model: Fit-as-a-Service bundles + per-seat enterprise subscriptions",
      "Competitive moat: the data flywheel — more users, better fit predictions",
      "This is how MillerKnoll becomes a software company with furniture attached",
    ],
    duration: "2 min",
  },
];

export default function DemoModePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const step = demoScript[currentStep];
  const progress = ((currentStep + 1) / demoScript.length) * 100;

  const markComplete = () => {
    if (!completedSteps.includes(step.id)) {
      setCompletedSteps([...completedSteps, step.id]);
    }
    if (currentStep < demoScript.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const totalDuration = demoScript.reduce((acc, s) => {
    const mins = parseFloat(s.duration.replace(" min", ""));
    return acc + mins;
  }, 0);

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <span className="font-semibold text-white">HumanOS</span>
            </Link>
            <span className="text-slate-600">|</span>
            <span className="text-amber-400 font-medium">Demo Mode</span>
          </div>
          <div className="text-sm text-slate-400">
            Guided presentation script
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">
              Step {currentStep + 1} of {demoScript.length}
            </span>
            <span className="text-sm text-slate-400">
              ~{totalDuration} min total
            </span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Current Step Card */}
            <div className="bg-slate-800 rounded-2xl border border-slate-700 p-8 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    step.app === "studio"
                      ? "bg-blue-500/20 text-blue-400"
                      : "bg-emerald-500/20 text-emerald-400"
                  }`}
                >
                  {step.app === "studio" ? "HumanOS Studio" : "HumanOS Companion"}
                </span>
                <span className="text-slate-500 text-sm">{step.duration}</span>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">{step.title}</h2>
              <p className="text-slate-400 mb-6">{step.description}</p>

              <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
                <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-4">
                  Talking Points
                </h3>
                <ul className="space-y-3">
                  {step.talkingPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-slate-300">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Launch */}
              <div className="flex items-center gap-4">
                <Link
                  href={step.app === "studio" ? "/studio" : "/companion"}
                  target="_blank"
                  className={`flex-1 py-3 rounded-xl font-medium text-center transition-colors ${
                    step.app === "studio"
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-emerald-600 text-white hover:bg-emerald-700"
                  }`}
                >
                  Open {step.app === "studio" ? "Studio" : "Companion"} in New Tab
                </Link>
                <button
                  onClick={markComplete}
                  className="px-6 py-3 bg-slate-700 text-white rounded-xl font-medium hover:bg-slate-600 transition-colors"
                >
                  {currentStep < demoScript.length - 1 ? "Next Step" : "Finish"}
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className="flex items-center gap-2 text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Previous
              </button>
              <button
                onClick={() => setCurrentStep(Math.min(demoScript.length - 1, currentStep + 1))}
                disabled={currentStep === demoScript.length - 1}
                className="flex items-center gap-2 text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Step List */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 rounded-2xl border border-slate-700 p-4 sticky top-4">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-4 px-2">
                Demo Script
              </h3>
              <div className="space-y-1">
                {demoScript.map((s, i) => {
                  const isActive = i === currentStep;
                  const isCompleted = completedSteps.includes(s.id);

                  return (
                    <button
                      key={s.id}
                      onClick={() => setCurrentStep(i)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-3 ${
                        isActive
                          ? "bg-amber-500/20 text-amber-400"
                          : "text-slate-400 hover:bg-slate-700/50"
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 ${
                          isCompleted
                            ? "bg-emerald-500 text-white"
                            : isActive
                            ? "bg-amber-500/30 text-amber-400"
                            : "bg-slate-700 text-slate-500"
                        }`}
                      >
                        {isCompleted ? (
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          i + 1
                        )}
                      </span>
                      <span className="truncate text-sm">{s.title.split(":")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links Footer */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-4">
            Quick Access
          </h3>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors text-sm"
            >
              Landing Page
            </Link>
            <Link
              href="/studio"
              target="_blank"
              className="px-4 py-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors text-sm"
            >
              Studio (New Tab)
            </Link>
            <Link
              href="/companion"
              target="_blank"
              className="px-4 py-2 bg-emerald-600/20 text-emerald-400 rounded-lg hover:bg-emerald-600/30 transition-colors text-sm"
            >
              Companion (New Tab)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
