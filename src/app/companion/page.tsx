"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  generateFitProfile,
  wellnessScenarios,
  healthLibrary,
  enterpriseAnalytics,
  fitIntelligenceScenarios,
  type FitProfile,
  type Scenario,
  type WellnessNudge,
  type FitScenario,
} from "@/lib/mock-data";

type Screen =
  | "welcome"
  | "fit-wizard"
  | "fit-result"
  | "fit-intelligence"
  | "session"
  | "library"
  | "controls"
  | "enterprise";

type NudgeState = "active" | "dismissed" | "snoozed" | "completed";

interface NudgeWithState extends WellnessNudge {
  state: NudgeState;
}

// localStorage keys
const STORAGE_KEYS = {
  fitProfile: "humanos_fit_profile",
  preferences: "humanos_preferences",
};

export default function CompanionPage() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [fitProfile, setFitProfile] = useState<FitProfile | null>(null);
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [playingNudges, setPlayingNudges] = useState<NudgeWithState[]>([]);
  const [activeFitScenario, setActiveFitScenario] = useState<FitScenario>(
    fitIntelligenceScenarios[0]
  );
  const [refitStep, setRefitStep] = useState(0);
  const [libraryModal, setLibraryModal] = useState<string | null>(null);

  // Wizard state
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardData, setWizardData] = useState({
    height: 68,
    weight: 160,
    torsoLength: "average",
    armLength: "average",
    postureTendency: "neutral",
    discomfortAreas: [] as string[],
  });

  // Controls state
  const [personalNudges, setPersonalNudges] = useState(true);
  const [shareAnalytics, setShareAnalytics] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem(STORAGE_KEYS.fitProfile);
    const savedPrefs = localStorage.getItem(STORAGE_KEYS.preferences);

    if (savedProfile) {
      try {
        setFitProfile(JSON.parse(savedProfile));
      } catch (e) {
        console.error("Failed to parse saved profile", e);
      }
    }

    if (savedPrefs) {
      try {
        const prefs = JSON.parse(savedPrefs);
        setPersonalNudges(prefs.personalNudges ?? true);
        setShareAnalytics(prefs.shareAnalytics ?? false);
      } catch (e) {
        console.error("Failed to parse saved preferences", e);
      }
    }
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.preferences,
      JSON.stringify({ personalNudges, shareAnalytics })
    );
  }, [personalNudges, shareAnalytics]);

  const handleCreateProfile = () => {
    const profile = generateFitProfile(
      wizardData.height,
      wizardData.weight,
      wizardData.torsoLength,
      wizardData.armLength,
      wizardData.postureTendency,
      wizardData.discomfortAreas
    );
    setFitProfile(profile);
    localStorage.setItem(STORAGE_KEYS.fitProfile, JSON.stringify(profile));
    setScreen("fit-result");
  };

  const playScenario = (scenario: Scenario) => {
    setActiveScenario(scenario);
    setPlayingNudges([]);
    setScreen("session");

    // Simulate nudges appearing over time with state
    scenario.nudges.forEach((nudge, index) => {
      setTimeout(() => {
        setPlayingNudges((prev) => [...prev, { ...nudge, state: "active" }]);
      }, (index + 1) * 1200);
    });
  };

  const updateNudgeState = (nudgeId: string, newState: NudgeState) => {
    setPlayingNudges((prev) =>
      prev.map((n) => (n.id === nudgeId ? { ...n, state: newState } : n))
    );
  };

  const toggleDiscomfort = (area: string) => {
    if (wizardData.discomfortAreas.includes(area)) {
      setWizardData({
        ...wizardData,
        discomfortAreas: wizardData.discomfortAreas.filter((a) => a !== area),
      });
    } else {
      setWizardData({
        ...wizardData,
        discomfortAreas: [...wizardData.discomfortAreas, area],
      });
    }
  };

  const clearProfile = () => {
    setFitProfile(null);
    localStorage.removeItem(STORAGE_KEYS.fitProfile);
    setScreen("welcome");
  };

  // Computed analytics based on privacy toggles
  const displayedAnalytics = shareAnalytics
    ? enterpriseAnalytics
    : {
        ...enterpriseAnalytics,
        engagementRate: 0,
        avgNudgesAccepted: 0,
        comfortHotspots: enterpriseAnalytics.comfortHotspots.map((h) => ({
          ...h,
          percentage: 0,
        })),
        topInterventions: enterpriseAnalytics.topInterventions.map((i) => ({
          ...i,
          completions: 0,
          satisfaction: 0,
        })),
      };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center">
      {/* Mobile Container */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative overflow-hidden">
        {/* Welcome Screen */}
        {screen === "welcome" && (
          <div className="h-screen flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-b from-emerald-500 to-emerald-600 pt-12 pb-16 px-6 text-white">
              <Link
                href="/"
                className="text-emerald-200 text-sm mb-8 inline-block"
              >
                &larr; Back to Suite
              </Link>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <span className="text-2xl font-bold">H</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold">HumanOS Companion</h1>
                  <p className="text-emerald-100 text-sm">Fit maintenance over time</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 px-6 -mt-8">
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                {fitProfile ? (
                  <>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Fit Profile Active
                      </h2>
                    </div>
                    <p className="text-slate-600 text-sm mb-4">
                      Your ergonomic baseline is set. The system monitors for drift and guides re-fits when needed.
                    </p>
                    <button
                      onClick={() => setScreen("fit-intelligence")}
                      className="w-full bg-emerald-500 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors mb-3"
                    >
                      View Fit Status
                    </button>
                    <button
                      onClick={() => playScenario(wellnessScenarios[0])}
                      className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-200 transition-colors"
                    >
                      Demo Interventions
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-lg font-semibold text-slate-900 mb-2">
                      Establish Your Fit Baseline
                    </h2>
                    <p className="text-slate-600 text-sm mb-6">
                      Create your personalized Fit Profile. The system learns your optimal settings and detects when your fit drifts over time.
                    </p>

                    <button
                      onClick={() => setScreen("fit-wizard")}
                      className="w-full bg-emerald-500 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors mb-3"
                    >
                      Create Fit Profile
                    </button>

                    <button
                      onClick={() => {
                        setActiveFitScenario(fitIntelligenceScenarios[2]);
                        setScreen("fit-intelligence");
                      }}
                      className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-200 transition-colors"
                    >
                      Preview Fit Intelligence
                    </button>
                  </>
                )}
              </div>

              {/* Differentiator Banner */}
              <div className="bg-slate-800 rounded-xl p-4 mb-4">
                <p className="text-slate-300 text-xs leading-relaxed">
                  <span className="text-white font-medium">Unlike wearables, </span>
                  this system understands how your body interacts with <em>this chair</em>.
                  A watch knows you moved. The chair knows if you&apos;re supported.
                </p>
              </div>

              {/* Quick Access */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setScreen("library")}
                  className="bg-slate-50 rounded-xl p-4 text-left hover:bg-slate-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div className="text-sm font-medium text-slate-900">Movement Library</div>
                  <div className="text-xs text-slate-500">Corrective exercises</div>
                </button>

                <button
                  onClick={() => setScreen("controls")}
                  className="bg-slate-50 rounded-xl p-4 text-left hover:bg-slate-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div className="text-sm font-medium text-slate-900">Privacy & Controls</div>
                  <div className="text-xs text-slate-500">Manage your data</div>
                </button>
              </div>

              {/* Hardware Note */}
              <div className="mt-4 text-center">
                <p className="text-xs text-slate-400">
                  Works with today&apos;s chairs — no new hardware required.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Fit Profile Wizard */}
        {screen === "fit-wizard" && (
          <div className="h-screen flex flex-col">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center">
              <button
                onClick={() => {
                  if (wizardStep > 1) setWizardStep(wizardStep - 1);
                  else setScreen("welcome");
                }}
                className="p-2 -ml-2"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex-1 text-center">
                <span className="text-sm font-medium text-slate-900">Create Fit Profile</span>
                <div className="text-xs text-slate-500">Step {wizardStep} of 3</div>
              </div>
              <div className="w-9" />
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-slate-100">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${(wizardStep / 3) * 100}%` }}
              />
            </div>

            {/* Wizard Content */}
            <div className="flex-1 overflow-auto p-6">
              {wizardStep === 1 && (
                <div className="animate-fade-in">
                  <h2 className="text-xl font-semibold text-slate-900 mb-2">
                    Your Measurements
                  </h2>
                  <p className="text-slate-500 text-sm mb-6">
                    These help us calculate your ergonomic baseline.
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Height: {wizardData.height}&quot;
                      </label>
                      <input
                        type="range"
                        min={58}
                        max={80}
                        value={wizardData.height}
                        onChange={(e) =>
                          setWizardData({ ...wizardData, height: Number(e.target.value) })
                        }
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-slate-400 mt-1">
                        <span>4&apos;10&quot;</span>
                        <span>6&apos;8&quot;</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Weight: {wizardData.weight} lbs
                      </label>
                      <input
                        type="range"
                        min={100}
                        max={300}
                        value={wizardData.weight}
                        onChange={(e) =>
                          setWizardData({ ...wizardData, weight: Number(e.target.value) })
                        }
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-slate-400 mt-1">
                        <span>100 lbs</span>
                        <span>300 lbs</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Torso Length
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {["short", "average", "long"].map((opt) => (
                          <button
                            key={opt}
                            onClick={() => setWizardData({ ...wizardData, torsoLength: opt })}
                            className={`py-2 px-3 rounded-lg text-sm font-medium capitalize transition-colors ${
                              wizardData.torsoLength === opt
                                ? "bg-emerald-500 text-white"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Arm Length
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {["short", "average", "long"].map((opt) => (
                          <button
                            key={opt}
                            onClick={() => setWizardData({ ...wizardData, armLength: opt })}
                            className={`py-2 px-3 rounded-lg text-sm font-medium capitalize transition-colors ${
                              wizardData.armLength === opt
                                ? "bg-emerald-500 text-white"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="animate-fade-in">
                  <h2 className="text-xl font-semibold text-slate-900 mb-2">
                    Posture Tendency
                  </h2>
                  <p className="text-slate-500 text-sm mb-6">
                    How do you typically sit during focused work?
                  </p>

                  <div className="space-y-3">
                    {[
                      { id: "forward-lean", label: "Forward Lean", desc: "I tend to lean toward my screen" },
                      { id: "upright", label: "Upright", desc: "I try to sit straight" },
                      { id: "reclined", label: "Reclined", desc: "I prefer to lean back" },
                      { id: "neutral", label: "Varies", desc: "I change positions frequently" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setWizardData({ ...wizardData, postureTendency: opt.id })}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-colors ${
                          wizardData.postureTendency === opt.id
                            ? "border-emerald-500 bg-emerald-50"
                            : "border-slate-200"
                        }`}
                      >
                        <div className="font-medium text-slate-900">{opt.label}</div>
                        <div className="text-sm text-slate-500">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="animate-fade-in">
                  <h2 className="text-xl font-semibold text-slate-900 mb-2">
                    Discomfort History
                  </h2>
                  <p className="text-slate-500 text-sm mb-6">
                    Select areas where you&apos;ve experienced discomfort (optional). This informs intervention thresholds.
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: "lower-back", label: "Lower Back" },
                      { id: "upper-back", label: "Upper Back" },
                      { id: "neck", label: "Neck" },
                      { id: "shoulders", label: "Shoulders" },
                      { id: "hips", label: "Hips" },
                      { id: "wrists", label: "Wrists" },
                    ].map((area) => (
                      <button
                        key={area.id}
                        onClick={() => toggleDiscomfort(area.id)}
                        className={`p-4 rounded-xl border-2 text-center transition-colors ${
                          wizardData.discomfortAreas.includes(area.id)
                            ? "border-emerald-500 bg-emerald-50"
                            : "border-slate-200"
                        }`}
                      >
                        <div className="font-medium text-slate-900">{area.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200 bg-white">
              <button
                onClick={() => {
                  if (wizardStep < 3) setWizardStep(wizardStep + 1);
                  else handleCreateProfile();
                }}
                className="w-full bg-emerald-500 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors"
              >
                {wizardStep < 3 ? "Continue" : "Establish Baseline"}
              </button>
            </div>
          </div>
        )}

        {/* Fit Result */}
        {screen === "fit-result" && fitProfile && (
          <div className="h-screen flex flex-col">
            {/* Header */}
            <div className="bg-emerald-500 text-white px-4 py-3 flex items-center">
              <button onClick={() => setScreen("welcome")} className="p-2 -ml-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="flex-1 text-center font-medium">Your Fit Profile</span>
              <div className="w-9" />
            </div>

            <div className="flex-1 overflow-auto">
              {/* Success Banner */}
              <div className="bg-emerald-500 text-white px-6 pb-8 pt-4 text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold mb-1">Baseline Established</h2>
                <p className="text-emerald-100 text-sm">Your ergonomic fit is now being monitored</p>
              </div>

              {/* Settings Card */}
              <div className="px-4 -mt-4">
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
                  <h3 className="font-semibold text-slate-900 mb-4">Your Fit Baseline</h3>
                  <div className="space-y-4">
                    {[
                      { label: "Seat Depth", value: `${fitProfile.recommendedSettings.seatDepth}"` },
                      { label: "Lumbar Position", value: `Level ${fitProfile.recommendedSettings.lumbarSupport}` },
                      { label: "Armrest Height", value: `${fitProfile.recommendedSettings.armrestHeight}"` },
                      { label: "Recline Angle", value: `${fitProfile.recommendedSettings.reclineAngle}°` },
                    ].map((setting) => (
                      <div key={setting.label} className="flex justify-between items-center">
                        <span className="text-slate-600">{setting.label}</span>
                        <span className="font-medium text-slate-900">{setting.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Digital Human Link */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-blue-900">
                        <span className="font-medium">Powered by digital human models.</span>{" "}
                        The same simulation used by designers in HumanOS Studio defines your fit thresholds and intervention logic.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Accessories */}
                {fitProfile.recommendedAccessories.length > 0 && (
                  <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Fit-Optimized Accessories</h3>
                    <div className="space-y-2">
                      {fitProfile.recommendedAccessories.map((acc) => (
                        <div
                          key={acc}
                          className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                        >
                          <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-sm text-slate-700">{acc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Continue Button */}
                <button
                  onClick={() => setScreen("fit-intelligence")}
                  className="w-full bg-emerald-500 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors mb-4"
                >
                  View Fit Intelligence
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Fit Intelligence Screen - NEW PRIMARY EXPERIENCE */}
        {screen === "fit-intelligence" && (
          <div className="h-screen flex flex-col">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center">
              <button onClick={() => setScreen("welcome")} className="p-2 -ml-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="flex-1 text-center font-medium text-slate-900">Fit Intelligence</span>
              <div className="w-9" />
            </div>

            <div className="flex-1 overflow-auto p-4 bg-slate-50">
              {/* Current Status Card */}
              <div className={`rounded-2xl p-6 mb-4 ${
                activeFitScenario.state === "baseline" || activeFitScenario.state === "restored"
                  ? "bg-emerald-500 text-white"
                  : activeFitScenario.drift.severity === "moderate" || activeFitScenario.drift.severity === "significant"
                  ? "bg-amber-500 text-white"
                  : "bg-yellow-500 text-white"
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  {(activeFitScenario.state === "baseline" || activeFitScenario.state === "restored") ? (
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                  )}
                  <div>
                    <h2 className="text-xl font-bold">{activeFitScenario.name}</h2>
                    <p className="text-white/80 text-sm">{activeFitScenario.description}</p>
                  </div>
                </div>

                {activeFitScenario.drift.daysElapsed > 0 && (
                  <div className="bg-white/10 rounded-lg px-3 py-2 text-sm">
                    Drift detected over {activeFitScenario.drift.daysElapsed} days of use
                  </div>
                )}
              </div>

              {/* Deviations */}
              {activeFitScenario.drift.deviations.length > 0 && (
                <div className="bg-white rounded-xl border border-slate-200 p-4 mb-4">
                  <h3 className="font-semibold text-slate-900 mb-3">Detected Deviations</h3>
                  <div className="space-y-3">
                    {activeFitScenario.drift.deviations.map((dev, i) => (
                      <div key={i} className="border-l-2 border-amber-400 pl-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-slate-900">{dev.parameter}</span>
                          <span className="text-xs text-slate-500">
                            {dev.baseline} → {dev.current}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600">{dev.impact}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Re-fit Guidance */}
              {activeFitScenario.drift.suggestedRefit && (
                <div className="bg-white rounded-xl border border-slate-200 p-4 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-slate-900">Guided Re-fit</h3>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">
                      {activeFitScenario.drift.suggestedRefit.estimatedTime}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-4">
                    {activeFitScenario.drift.suggestedRefit.reason}
                  </p>

                  <div className="space-y-3">
                    {activeFitScenario.drift.suggestedRefit.steps.map((step, i) => (
                      <div
                        key={step.id}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          i < refitStep
                            ? "border-emerald-500 bg-emerald-50"
                            : i === refitStep
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                            i < refitStep
                              ? "bg-emerald-500 text-white"
                              : i === refitStep
                              ? "bg-blue-500 text-white"
                              : "bg-slate-200 text-slate-500"
                          }`}>
                            {i < refitStep ? (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <span className="text-xs font-medium">{i + 1}</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-slate-900 mb-1">
                              {step.parameter}: {step.targetValue}
                            </div>
                            <p className="text-sm text-slate-600">{step.instruction}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {refitStep < activeFitScenario.drift.suggestedRefit.steps.length ? (
                    <button
                      onClick={() => setRefitStep(refitStep + 1)}
                      className="w-full mt-4 bg-blue-500 text-white py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors"
                    >
                      {refitStep === 0 ? "Begin Re-fit" : "Mark Step Complete"}
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveFitScenario(fitIntelligenceScenarios[3]);
                        setRefitStep(0);
                      }}
                      className="w-full mt-4 bg-emerald-500 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors"
                    >
                      Confirm Fit Restored
                    </button>
                  )}
                </div>
              )}

              {/* Stable State Message */}
              {(activeFitScenario.state === "baseline" || activeFitScenario.state === "restored") && (
                <div className="bg-white rounded-xl border border-slate-200 p-4 mb-4">
                  <div className="text-center py-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="font-medium text-slate-900 mb-1">No Intervention Needed</h4>
                    <p className="text-sm text-slate-500">
                      Your chair settings match your baseline. Silence means you&apos;re supported.
                    </p>
                  </div>
                </div>
              )}

              {/* Scenario Selector */}
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <div className="text-xs text-slate-500 mb-2">Demo scenarios:</div>
                <div className="flex flex-wrap gap-2">
                  {fitIntelligenceScenarios.map((scenario) => (
                    <button
                      key={scenario.id}
                      onClick={() => {
                        setActiveFitScenario(scenario);
                        setRefitStep(0);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        activeFitScenario.id === scenario.id
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {scenario.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Live Session - Interventions */}
        {screen === "session" && (
          <div className="h-screen flex flex-col">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
              <button onClick={() => setScreen("welcome")} className="p-2 -ml-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="text-center">
                <div className="text-sm font-medium text-slate-900">Ergonomic Interventions</div>
                {activeScenario && (
                  <div className="text-xs text-slate-500">{activeScenario.name}</div>
                )}
              </div>
              <button
                onClick={() => setScreen("controls")}
                className="p-2 -mr-2"
              >
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>

            {/* Timeline Feed */}
            <div className="flex-1 overflow-auto p-4 bg-slate-50">
              {playingNudges.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse-soft">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-slate-700 font-medium mb-1">Monitoring fit...</p>
                  <p className="text-slate-500 text-sm">Interventions appear only when fit deviates from baseline.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {playingNudges.filter(n => n.state !== "dismissed").map((nudge, index) => {
                    const isCompleted = nudge.state === "completed";
                    const isSnoozed = nudge.state === "snoozed";

                    return (
                      <div
                        key={nudge.id}
                        className={`bg-white border rounded-xl p-4 animate-slide-up ${
                          isCompleted ? "border-emerald-300 bg-emerald-50" :
                          isSnoozed ? "border-slate-200 opacity-50" : "border-amber-200"
                        }`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            isCompleted ? "bg-emerald-500 text-white" : "bg-amber-100 text-amber-600"
                          }`}>
                            {isCompleted ? (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01" />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-slate-500">{nudge.time}</span>
                              <span className="text-xs text-slate-500">{nudge.duration}</span>
                            </div>
                            <h4 className="font-medium text-slate-900">{nudge.title}</h4>

                            {/* Why - shown by default */}
                            <div className="mt-2 p-2 bg-slate-50 rounded-lg text-xs text-slate-600 border-l-2 border-amber-400">
                              <span className="font-medium text-slate-700">Why: </span>
                              {nudge.reason}
                            </div>

                            <p className="text-sm text-slate-600 mt-2">{nudge.instruction}</p>

                            {/* Action buttons */}
                            {nudge.state === "active" && (
                              <div className="flex gap-2 mt-3">
                                <button
                                  onClick={() => updateNudgeState(nudge.id, "completed")}
                                  className="flex-1 bg-emerald-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
                                >
                                  Done
                                </button>
                                <button
                                  onClick={() => updateNudgeState(nudge.id, "snoozed")}
                                  className="px-3 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors"
                                >
                                  Later
                                </button>
                                <button
                                  onClick={() => updateNudgeState(nudge.id, "dismissed")}
                                  className="px-3 py-2 bg-slate-100 text-slate-400 rounded-lg text-sm hover:bg-slate-200 transition-colors"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Scenario Picker */}
            <div className="bg-white border-t border-slate-200 p-4">
              <div className="text-xs text-slate-500 mb-2">Demo fit scenarios:</div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {wellnessScenarios.map((scenario) => (
                  <button
                    key={scenario.id}
                    onClick={() => playScenario(scenario)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                      activeScenario?.id === scenario.id
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {scenario.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Health Library with Modals */}
        {screen === "library" && (
          <div className="h-screen flex flex-col">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center">
              <button onClick={() => setScreen("welcome")} className="p-2 -ml-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="flex-1 text-center font-medium text-slate-900">Movement Library</span>
              <div className="w-9" />
            </div>

            <div className="flex-1 overflow-auto p-4">
              {/* Micro Stretches */}
              <div className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">Corrective Micro-Movements</h3>
                <div className="space-y-2">
                  {healthLibrary.microStretches.map((stretch) => (
                    <button
                      key={stretch.id}
                      onClick={() => setLibraryModal(stretch.id)}
                      className="w-full bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3 hover:border-slate-300 transition-colors text-left"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-slate-900">{stretch.name}</div>
                        <div className="text-xs text-slate-500">{stretch.duration} • {stretch.difficulty}</div>
                      </div>
                      <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobility Routines */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="font-semibold text-slate-900">Mobility Sequences</h3>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">PT-Informed</span>
                </div>
                <div className="space-y-2">
                  {healthLibrary.mobilityRoutines.map((routine) => (
                    <button
                      key={routine.id}
                      onClick={() => setLibraryModal(routine.id)}
                      className="w-full bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3 hover:border-slate-300 transition-colors text-left"
                    >
                      <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-slate-900">{routine.name}</div>
                        <div className="text-xs text-slate-500">{routine.duration} • {routine.exercises} exercises</div>
                      </div>
                      <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mindful Resets */}
              <div className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">Tension Release</h3>
                <div className="space-y-2">
                  {healthLibrary.mindfulResets.map((reset) => (
                    <button
                      key={reset.id}
                      onClick={() => setLibraryModal(reset.id)}
                      className="w-full bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3 hover:border-slate-300 transition-colors text-left"
                    >
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-slate-900">{reset.name}</div>
                        <div className="text-xs text-slate-500">{reset.duration}</div>
                      </div>
                      <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Disclaimer */}
              <div className="text-xs text-slate-400 text-center p-4">
                These movements support ergonomic fit maintenance. They do not constitute medical advice.
              </div>
            </div>

            {/* Library Modal */}
            {libraryModal && (
              <div className="absolute inset-0 bg-black/50 flex items-end z-50" onClick={() => setLibraryModal(null)}>
                <div
                  className="bg-white rounded-t-2xl w-full p-6 animate-slide-up"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-4" />

                  {/* Find the item */}
                  {(() => {
                    const stretch = healthLibrary.microStretches.find(s => s.id === libraryModal);
                    const routine = healthLibrary.mobilityRoutines.find(r => r.id === libraryModal);
                    const reset = healthLibrary.mindfulResets.find(r => r.id === libraryModal);
                    const item = stretch || routine || reset;

                    if (!item) return null;

                    const instructions: Record<string, string> = {
                      'ms1': 'Slowly rotate your head in a circle, keeping shoulders relaxed. Do 3 rotations each direction.',
                      'ms2': 'Raise shoulders toward ears, hold 3 seconds, then release. Repeat 5 times.',
                      'ms3': 'Extend arms forward, rotate wrists in circles. 10 rotations each direction.',
                      'ms4': 'Sit tall, twist torso to one side placing opposite hand on knee. Hold 15 seconds each side.',
                      'ms5': 'Stand, step one foot forward into lunge, push hips forward gently. Hold 30 seconds each side.',
                      'mr1': 'A quick sequence to activate muscles and improve blood flow before starting work.',
                      'mr2': 'Break up prolonged sitting with movements that restore mobility to key joints.',
                      'mr3': 'Wind-down movements to release tension accumulated during the workday.',
                      'mf1': 'Inhale 4 counts, hold 4 counts, exhale 4 counts, hold 4 counts. Repeat 4 cycles.',
                      'mf2': 'Close eyes, scan from head to toe, noticing and releasing tension at each area.',
                      'mf3': 'Name 5 things you see, 4 you hear, 3 you feel, 2 you smell, 1 you taste.',
                    };

                    return (
                      <>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.name}</h3>
                        <div className="text-sm text-slate-500 mb-4">
                          {'duration' in item && item.duration}
                          {'exercises' in item && ` • ${item.exercises} exercises`}
                          {'difficulty' in item && ` • ${item.difficulty}`}
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 mb-4">
                          <h4 className="text-sm font-medium text-slate-700 mb-2">Instructions</h4>
                          <p className="text-sm text-slate-600">{instructions[libraryModal] || 'Follow the guided sequence.'}</p>
                        </div>
                        <button
                          onClick={() => setLibraryModal(null)}
                          className="w-full bg-emerald-500 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors"
                        >
                          Got It
                        </button>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Privacy & Controls */}
        {screen === "controls" && (
          <div className="h-screen flex flex-col">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center">
              <button onClick={() => setScreen("welcome")} className="p-2 -ml-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="flex-1 text-center font-medium text-slate-900">Privacy & Controls</span>
              <div className="w-9" />
            </div>

            <div className="flex-1 overflow-auto p-4">
              {/* Toggles */}
              <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 mb-6">
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-slate-900">Fit Interventions</div>
                    <div className="text-xs text-slate-500">Receive fit-triggered guidance</div>
                  </div>
                  <button
                    onClick={() => setPersonalNudges(!personalNudges)}
                    className={`w-12 h-7 rounded-full transition-colors ${
                      personalNudges ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        personalNudges ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-slate-900">Share Analytics</div>
                    <div className="text-xs text-slate-500">Anonymized workplace insights</div>
                  </div>
                  <button
                    onClick={() => setShareAnalytics(!shareAnalytics)}
                    className={`w-12 h-7 rounded-full transition-colors ${
                      shareAnalytics ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        shareAnalytics ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Explanations */}
              <div className="space-y-4 mb-6">
                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="font-medium text-slate-900 mb-2">What&apos;s stored</h4>
                  <p className="text-sm text-slate-600">
                    Your Fit Profile and baseline settings are stored locally on your device. Fit deviation history is kept for 30 days.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="font-medium text-slate-900 mb-2">What&apos;s shared</h4>
                  <p className="text-sm text-slate-600">
                    If enabled, only anonymized aggregate data is shared: fit stability trends, intervention acceptance rates, and common drift patterns. No personal details.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="font-medium text-slate-900 mb-2">How it&apos;s anonymized</h4>
                  <p className="text-sm text-slate-600">
                    Data is aggregated across minimum groups of 10 employees. Individual patterns cannot be identified by your employer.
                  </p>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm text-amber-800">
                    <strong>Not a medical device.</strong> HumanOS Companion provides ergonomic guidance based on fit deviation detection. It does not diagnose or treat any condition.
                  </p>
                </div>
              </div>

              {/* Clear Profile */}
              {fitProfile && (
                <button
                  onClick={clearProfile}
                  className="w-full mt-6 bg-red-50 text-red-600 py-3 rounded-xl font-medium hover:bg-red-100 transition-colors"
                >
                  Clear Fit Profile
                </button>
              )}

              {/* Enterprise Preview Link */}
              <button
                onClick={() => setScreen("enterprise")}
                className="w-full mt-4 bg-slate-100 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-200 transition-colors"
              >
                Preview Enterprise Dashboard
              </button>
            </div>
          </div>
        )}

        {/* Enterprise Dashboard - Connected to Privacy Toggles */}
        {screen === "enterprise" && (
          <div className="h-screen flex flex-col bg-slate-50">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center">
              <button onClick={() => setScreen("controls")} className="p-2 -ml-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="flex-1 text-center font-medium text-slate-900">Enterprise View</span>
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Anonymized</span>
            </div>

            <div className="flex-1 overflow-auto p-4">
              {/* Sharing Status Banner */}
              {!shareAnalytics && (
                <div className="bg-slate-200 rounded-xl p-4 mb-4 text-center">
                  <p className="text-sm text-slate-600">
                    Analytics sharing is <strong>off</strong>. Data shown below does not include your contribution.
                  </p>
                  <button
                    onClick={() => {
                      setShareAnalytics(true);
                      setScreen("enterprise");
                    }}
                    className="text-sm text-blue-600 font-medium mt-2"
                  >
                    Enable sharing →
                  </button>
                </div>
              )}

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <div className="text-2xl font-bold text-slate-900">
                    {shareAnalytics ? displayedAnalytics.engagementRate : "—"}%
                  </div>
                  <div className="text-xs text-slate-500">Fit Stability Rate</div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <div className="text-2xl font-bold text-slate-900">
                    {shareAnalytics ? displayedAnalytics.avgNudgesAccepted : "—"}
                  </div>
                  <div className="text-xs text-slate-500">Avg Re-fits/Month</div>
                </div>
              </div>

              {/* Comfort Hotspots */}
              <div className="bg-white rounded-xl p-4 border border-slate-200 mb-4">
                <h3 className="font-semibold text-slate-900 mb-3">Common Drift Patterns</h3>
                <div className="space-y-3">
                  {displayedAnalytics.comfortHotspots.map((hotspot) => (
                    <div key={hotspot.area}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-700">{hotspot.area}</span>
                        <span className="text-slate-500">
                          {shareAnalytics ? `${hotspot.percentage}%` : "—"}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full transition-all"
                          style={{ width: shareAnalytics ? `${hotspot.percentage}%` : '0%' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sit/Stand Trend */}
              <div className="bg-white rounded-xl p-4 border border-slate-200 mb-4">
                <h3 className="font-semibold text-slate-900 mb-3">Posture Variation Trend</h3>
                <div className="flex items-end justify-between h-24 gap-2">
                  {displayedAnalytics.sitStandAdoption.map((month) => (
                    <div key={month.month} className="flex-1 flex flex-col items-center">
                      <div className="w-full flex flex-col gap-0.5">
                        <div
                          className="bg-emerald-400 rounded-t transition-all"
                          style={{ height: shareAnalytics ? `${month.standing}px` : '0px' }}
                        />
                        <div
                          className="bg-slate-300 rounded-b transition-all"
                          style={{ height: shareAnalytics ? `${month.sitting / 2}px` : '0px' }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 mt-1">{month.month}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-4 mt-3 text-xs">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-emerald-400 rounded" /> Reclined
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-slate-300 rounded" /> Upright
                  </span>
                </div>
              </div>

              {/* Top Interventions */}
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-3">Top Re-fit Triggers</h3>
                <div className="space-y-3">
                  {displayedAnalytics.topInterventions.map((intervention) => (
                    <div key={intervention.name} className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-slate-700">{intervention.name}</div>
                        <div className="text-xs text-slate-500">
                          {shareAnalytics ? `${intervention.completions} occurrences` : "— occurrences"}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-medium text-slate-700">
                          {shareAnalytics ? intervention.satisfaction : "—"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
