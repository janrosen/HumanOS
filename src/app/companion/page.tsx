"use client";

import { useState } from "react";
import Link from "next/link";
import {
  generateFitProfile,
  wellnessScenarios,
  healthLibrary,
  enterpriseAnalytics,
  type FitProfile,
  type Scenario,
  type WellnessNudge,
} from "@/lib/mock-data";

type Screen =
  | "welcome"
  | "fit-wizard"
  | "fit-result"
  | "session"
  | "library"
  | "controls"
  | "enterprise";

export default function CompanionPage() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [fitProfile, setFitProfile] = useState<FitProfile | null>(null);
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [playingNudges, setPlayingNudges] = useState<WellnessNudge[]>([]);
  const [expandedNudge, setExpandedNudge] = useState<string | null>(null);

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
    setScreen("fit-result");
  };

  const playScenario = (scenario: Scenario) => {
    setActiveScenario(scenario);
    setPlayingNudges([]);
    setScreen("session");

    // Simulate nudges appearing over time
    scenario.nudges.forEach((nudge, index) => {
      setTimeout(() => {
        setPlayingNudges((prev) => [...prev, nudge]);
      }, (index + 1) * 800);
    });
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
                  <p className="text-emerald-100 text-sm">Your wellness partner</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 px-6 -mt-8">
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-2">
                  Welcome
                </h2>
                <p className="text-slate-600 text-sm mb-6">
                  Create your personalized Fit Profile to get chair settings
                  optimized for your body, plus wellness nudges throughout your day.
                </p>

                <button
                  onClick={() => setScreen("fit-wizard")}
                  className="w-full bg-emerald-500 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors mb-3"
                >
                  Create Fit Profile
                </button>

                <button
                  onClick={() => {
                    setActiveScenario(wellnessScenarios[0]);
                    playScenario(wellnessScenarios[0]);
                  }}
                  className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-200 transition-colors"
                >
                  Try Demo Scenario
                </button>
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
                  <div className="text-sm font-medium text-slate-900">Health Library</div>
                  <div className="text-xs text-slate-500">Stretches & routines</div>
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
                    These help us calculate your ideal chair settings.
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
                    Posture Check-in
                  </h2>
                  <p className="text-slate-500 text-sm mb-6">
                    How do you typically sit during work?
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
                    Discomfort Areas
                  </h2>
                  <p className="text-slate-500 text-sm mb-6">
                    Select any areas where you experience discomfort (optional).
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
                {wizardStep < 3 ? "Continue" : "Generate Fit Profile"}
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
                <h2 className="text-xl font-bold mb-1">Profile Created!</h2>
                <p className="text-emerald-100 text-sm">Your personalized settings are ready</p>
              </div>

              {/* Settings Card */}
              <div className="px-4 -mt-4">
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
                  <h3 className="font-semibold text-slate-900 mb-4">Recommended Chair Settings</h3>
                  <div className="space-y-4">
                    {[
                      { label: "Seat Depth", value: `${fitProfile.recommendedSettings.seatDepth}"` },
                      { label: "Lumbar Support", value: `Level ${fitProfile.recommendedSettings.lumbarSupport}` },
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

                {/* Accessories */}
                {fitProfile.recommendedAccessories.length > 0 && (
                  <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Fit-Certified Bundle</h3>
                    <p className="text-sm text-slate-500 mb-4">
                      Based on your profile, we recommend these accessories:
                    </p>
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
                  onClick={() => playScenario(wellnessScenarios[0])}
                  className="w-full bg-emerald-500 text-white py-3 rounded-xl font-medium hover:bg-emerald-600 transition-colors mb-4"
                >
                  Start Wellness Session
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Live Session */}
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
                <div className="text-sm font-medium text-slate-900">Today&apos;s Session</div>
                {activeScenario && (
                  <div className="text-xs text-emerald-600">{activeScenario.name}</div>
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
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-slate-500 text-sm">Loading your wellness timeline...</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {playingNudges.map((nudge, index) => {
                    const typeColors = {
                      movement: { bg: "bg-blue-50", border: "border-blue-200", icon: "text-blue-500" },
                      posture: { bg: "bg-amber-50", border: "border-amber-200", icon: "text-amber-500" },
                      breathing: { bg: "bg-purple-50", border: "border-purple-200", icon: "text-purple-500" },
                      standing: { bg: "bg-emerald-50", border: "border-emerald-200", icon: "text-emerald-500" },
                    };
                    const colors = typeColors[nudge.type];
                    const isExpanded = expandedNudge === nudge.id;

                    return (
                      <div
                        key={nudge.id}
                        className={`${colors.bg} border ${colors.border} rounded-xl p-4 animate-slide-up`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-full bg-white flex items-center justify-center ${colors.icon}`}>
                            {nudge.type === "movement" && (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                            )}
                            {nudge.type === "posture" && (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            )}
                            {nudge.type === "breathing" && (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                              </svg>
                            )}
                            {nudge.type === "standing" && (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-slate-500">{nudge.time}</span>
                              <span className="text-xs text-slate-500">{nudge.duration}</span>
                            </div>
                            <h4 className="font-medium text-slate-900">{nudge.title}</h4>
                            <p className="text-sm text-slate-600 mt-1">{nudge.instruction}</p>

                            <button
                              onClick={() => setExpandedNudge(isExpanded ? null : nudge.id)}
                              className="text-xs text-slate-500 mt-2 flex items-center gap-1"
                            >
                              Why this suggestion?
                              <svg
                                className={`w-3 h-3 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>

                            {isExpanded && (
                              <div className="mt-2 p-2 bg-white/50 rounded-lg text-xs text-slate-600">
                                {nudge.reason}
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
              <div className="text-xs text-slate-500 mb-2">Try a scenario:</div>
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

        {/* Health Library */}
        {screen === "library" && (
          <div className="h-screen flex flex-col">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center">
              <button onClick={() => setScreen("welcome")} className="p-2 -ml-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="flex-1 text-center font-medium text-slate-900">360° Health Library</span>
              <div className="w-9" />
            </div>

            <div className="flex-1 overflow-auto p-4">
              {/* Micro Stretches */}
              <div className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">Micro-Stretches</h3>
                <div className="space-y-2">
                  {healthLibrary.microStretches.map((stretch) => (
                    <div
                      key={stretch.id}
                      className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3"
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
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobility Routines */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="font-semibold text-slate-900">Mobility Routines</h3>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">PT-Approved</span>
                </div>
                <div className="space-y-2">
                  {healthLibrary.mobilityRoutines.map((routine) => (
                    <div
                      key={routine.id}
                      className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3"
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
                    </div>
                  ))}
                </div>
              </div>

              {/* Mindful Resets */}
              <div className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">Mindful Resets</h3>
                <div className="space-y-2">
                  {healthLibrary.mindfulResets.map((reset) => (
                    <div
                      key={reset.id}
                      className="bg-white rounded-xl p-4 border border-slate-200 flex items-center gap-3"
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
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>

              {/* Disclaimer */}
              <div className="text-xs text-slate-400 text-center p-4">
                These wellness tips are for general information only and do not constitute medical advice.
              </div>
            </div>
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
                    <div className="font-medium text-slate-900">Personal Nudges</div>
                    <div className="text-xs text-slate-500">Receive wellness reminders</div>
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
                    Your Fit Profile and preferences are stored locally on your device. Wellness activity logs are kept for 30 days.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="font-medium text-slate-900 mb-2">What&apos;s shared</h4>
                  <p className="text-sm text-slate-600">
                    If enabled, only anonymized aggregate data is shared: sit/stand ratios, nudge acceptance rates, and comfort trends. No personal details.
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
                    <strong>No medical diagnosis.</strong> HumanOS Companion provides wellness tips and ergonomic guidance. It is not a medical device and does not diagnose or treat any condition.
                  </p>
                </div>
              </div>

              {/* Enterprise Preview Link */}
              <button
                onClick={() => setScreen("enterprise")}
                className="w-full mt-6 bg-slate-100 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-200 transition-colors"
              >
                Preview Enterprise Dashboard
              </button>
            </div>
          </div>
        )}

        {/* Enterprise Dashboard */}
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
              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <div className="text-2xl font-bold text-slate-900">{enterpriseAnalytics.engagementRate}%</div>
                  <div className="text-xs text-slate-500">Engagement Rate</div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <div className="text-2xl font-bold text-slate-900">{enterpriseAnalytics.avgNudgesAccepted}</div>
                  <div className="text-xs text-slate-500">Avg Nudges/Day</div>
                </div>
              </div>

              {/* Comfort Hotspots */}
              <div className="bg-white rounded-xl p-4 border border-slate-200 mb-4">
                <h3 className="font-semibold text-slate-900 mb-3">Comfort Risk Hotspots</h3>
                <div className="space-y-3">
                  {enterpriseAnalytics.comfortHotspots.map((hotspot) => (
                    <div key={hotspot.area}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-700">{hotspot.area}</span>
                        <span className="text-slate-500">{hotspot.percentage}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full"
                          style={{ width: `${hotspot.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sit/Stand Trend */}
              <div className="bg-white rounded-xl p-4 border border-slate-200 mb-4">
                <h3 className="font-semibold text-slate-900 mb-3">Sit/Stand Adoption Trend</h3>
                <div className="flex items-end justify-between h-24 gap-2">
                  {enterpriseAnalytics.sitStandAdoption.map((month) => (
                    <div key={month.month} className="flex-1 flex flex-col items-center">
                      <div className="w-full flex flex-col gap-0.5">
                        <div
                          className="bg-emerald-400 rounded-t"
                          style={{ height: `${month.standing}px` }}
                        />
                        <div
                          className="bg-slate-300 rounded-b"
                          style={{ height: `${month.sitting / 2}px` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 mt-1">{month.month}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-4 mt-3 text-xs">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-emerald-400 rounded" /> Standing
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-slate-300 rounded" /> Sitting
                  </span>
                </div>
              </div>

              {/* Top Interventions */}
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-3">Top Interventions</h3>
                <div className="space-y-3">
                  {enterpriseAnalytics.topInterventions.map((intervention) => (
                    <div key={intervention.name} className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-slate-700">{intervention.name}</div>
                        <div className="text-xs text-slate-500">{intervention.completions} completions</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-medium text-slate-700">{intervention.satisfaction}</span>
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
