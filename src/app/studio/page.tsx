"use client";

import { useState } from "react";
import Link from "next/link";
import {
  cohortPresets,
  defaultChairConfig,
  runSimulation,
  type Cohort,
  type ChairConfig,
  type CoverageResult,
} from "@/lib/mock-data";

type Tab = "cohorts" | "simulation" | "coverage" | "validation";

export default function StudioPage() {
  const [activeTab, setActiveTab] = useState<Tab>("cohorts");
  const [selectedCohorts, setSelectedCohorts] = useState<Cohort[]>([
    cohortPresets[0],
    cohortPresets[2],
  ]);
  const [chairConfig, setChairConfig] = useState<ChairConfig>(defaultChairConfig);
  const [simulationResult, setSimulationResult] = useState<CoverageResult | null>(
    null
  );
  const [isSimulating, setIsSimulating] = useState(false);

  const toggleCohort = (cohort: Cohort) => {
    if (selectedCohorts.find((c) => c.id === cohort.id)) {
      setSelectedCohorts(selectedCohorts.filter((c) => c.id !== cohort.id));
    } else {
      setSelectedCohorts([...selectedCohorts, cohort]);
    }
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const result = runSimulation(selectedCohorts, chairConfig);
      setSimulationResult(result);
      setIsSimulating(false);
      setActiveTab("coverage");
    }, 1500);
  };

  const updateChairConfig = (key: keyof ChairConfig, value: number) => {
    setChairConfig({ ...chairConfig, [key]: value });
    setSimulationResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <span className="font-semibold text-slate-900">HumanOS</span>
            </Link>
            <span className="text-slate-300">|</span>
            <span className="text-blue-600 font-medium">Studio</span>
          </div>
          <div className="text-sm text-slate-500">Designer & R&D Prototype</div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl font-bold mb-2">Design for Every Body</h1>
          <p className="text-blue-100 text-lg">
            Digital Humans + AI Design Engine + Adaptive Products
          </p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center gap-2">
            {[
              { id: "cohorts", step: 1, label: "Select Cohorts" },
              { id: "simulation", step: 2, label: "Configure Chair" },
              { id: "coverage", step: 3, label: "View Results" },
              { id: "validation", step: 4, label: "Plan Testing" },
            ].map((item, index) => {
              const tabs: Tab[] = ["cohorts", "simulation", "coverage", "validation"];
              const currentIndex = tabs.indexOf(activeTab);
              const isComplete = index < currentIndex;
              const isCurrent = item.id === activeTab;

              return (
                <div key={item.id} className="flex items-center">
                  <button
                    onClick={() => setActiveTab(item.id as Tab)}
                    className="flex items-center gap-2"
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      isComplete
                        ? "bg-blue-500 text-white"
                        : isCurrent
                        ? "bg-blue-500 text-white"
                        : "bg-slate-300 text-slate-600"
                    }`}>
                      {isComplete ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        item.step
                      )}
                    </div>
                    <span className={`text-sm hidden sm:inline ${
                      isCurrent ? "text-blue-600 font-medium" : "text-slate-500"
                    }`}>
                      {item.label}
                    </span>
                  </button>
                  {index < 3 && (
                    <div className={`w-8 h-0.5 mx-2 ${
                      isComplete ? "bg-blue-500" : "bg-slate-300"
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex gap-8">
            {[
              { id: "cohorts", label: "Cohort Builder" },
              { id: "simulation", label: "Chair Playground" },
              { id: "coverage", label: "Coverage Score" },
              { id: "validation", label: "Validation Plan" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`py-4 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Cohort Builder */}
        {activeTab === "cohorts" && (
          <div className="animate-fade-in">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-2">
                Select Population Cohorts
              </h2>
              <p className="text-slate-600">
                Choose the population segments to validate your design against.
                More diverse cohorts improve coverage claims.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {cohortPresets.map((cohort) => {
                const isSelected = selectedCohorts.find(
                  (c) => c.id === cohort.id
                );
                return (
                  <button
                    key={cohort.id}
                    onClick={() => toggleCohort(cohort)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      isSelected
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-slate-900">
                        {cohort.name}
                      </h3>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected
                            ? "border-blue-500 bg-blue-500"
                            : "border-slate-300"
                        }`}
                      >
                        {isSelected && (
                          <svg
                            className="w-3 h-3 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="text-sm text-slate-500 mb-2">
                      {cohort.region} • {cohort.percentile} percentile
                    </div>
                    {cohort.constraints.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {cohort.constraints.map((c) => (
                          <span
                            key={c}
                            className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-3 text-xs text-slate-400">
                      {cohort.population.toLocaleString()} digital humans
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Coverage Set Summary */}
            <div className="bg-slate-100 rounded-xl p-6">
              <h3 className="font-semibold text-slate-900 mb-3">
                Coverage Set Summary
              </h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {selectedCohorts.length}
                  </div>
                  <div className="text-sm text-slate-500">Cohorts Selected</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {selectedCohorts
                      .reduce((acc, c) => acc + c.population, 0)
                      .toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-500">Digital Humans</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {
                      new Set(
                        selectedCohorts.flatMap((c) => c.constraints)
                      ).size
                    }
                  </div>
                  <div className="text-sm text-slate-500">
                    Constraint Categories
                  </div>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("simulation")}
                disabled={selectedCohorts.length === 0}
                className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Chair Playground
              </button>
            </div>
          </div>
        )}

        {/* Chair Playground */}
        {activeTab === "simulation" && (
          <div className="animate-fade-in">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-2">
                Chair Concept Playground
              </h2>
              <p className="text-slate-600">
                Adjust chair parameters and run ergonomics simulation against
                your selected cohorts.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Chair Config */}
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900">
                    Chair Parameters
                  </h3>
                  <button
                    onClick={() => setChairConfig(defaultChairConfig)}
                    className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Reset
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Seat Depth */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-slate-700">
                        Seat Depth Range
                      </label>
                      <span className="text-sm text-slate-500">
                        {chairConfig.seatDepthMin}" - {chairConfig.seatDepthMax}"
                      </span>
                    </div>
                    <div className="flex gap-4">
                      <input
                        type="range"
                        min={14}
                        max={17}
                        value={chairConfig.seatDepthMin}
                        onChange={(e) =>
                          updateChairConfig(
                            "seatDepthMin",
                            Number(e.target.value)
                          )
                        }
                        className="flex-1"
                      />
                      <input
                        type="range"
                        min={17}
                        max={21}
                        value={chairConfig.seatDepthMax}
                        onChange={(e) =>
                          updateChairConfig(
                            "seatDepthMax",
                            Number(e.target.value)
                          )
                        }
                        className="flex-1"
                      />
                    </div>
                  </div>

                  {/* Lumbar Range */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-slate-700">
                        Lumbar Adjustment Range
                      </label>
                      <span className="text-sm text-slate-500">
                        {chairConfig.lumbarMin}" - {chairConfig.lumbarMax}"
                      </span>
                    </div>
                    <div className="flex gap-4">
                      <input
                        type="range"
                        min={0}
                        max={2}
                        value={chairConfig.lumbarMin}
                        onChange={(e) =>
                          updateChairConfig("lumbarMin", Number(e.target.value))
                        }
                        className="flex-1"
                      />
                      <input
                        type="range"
                        min={3}
                        max={6}
                        value={chairConfig.lumbarMax}
                        onChange={(e) =>
                          updateChairConfig("lumbarMax", Number(e.target.value))
                        }
                        className="flex-1"
                      />
                    </div>
                  </div>

                  {/* Armrest Range */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-slate-700">
                        Armrest Height Range
                      </label>
                      <span className="text-sm text-slate-500">
                        {chairConfig.armrestMin}" - {chairConfig.armrestMax}"
                      </span>
                    </div>
                    <div className="flex gap-4">
                      <input
                        type="range"
                        min={6}
                        max={8}
                        value={chairConfig.armrestMin}
                        onChange={(e) =>
                          updateChairConfig(
                            "armrestMin",
                            Number(e.target.value)
                          )
                        }
                        className="flex-1"
                      />
                      <input
                        type="range"
                        min={9}
                        max={13}
                        value={chairConfig.armrestMax}
                        onChange={(e) =>
                          updateChairConfig(
                            "armrestMax",
                            Number(e.target.value)
                          )
                        }
                        className="flex-1"
                      />
                    </div>
                  </div>

                  {/* Tilt Resistance */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-slate-700">
                        Tilt Resistance Levels
                      </label>
                      <span className="text-sm text-slate-500">
                        {chairConfig.tiltResistance} levels
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={chairConfig.tiltResistance}
                      onChange={(e) =>
                        updateChairConfig(
                          "tiltResistance",
                          Number(e.target.value)
                        )
                      }
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Simulation Panel */}
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-900 mb-4">
                  Simulation Preview
                </h3>

                {/* Interactive Chair Visualization */}
                <div className="bg-gradient-to-b from-slate-50 to-slate-100 rounded-lg p-4 mb-6 relative overflow-hidden">
                  <svg viewBox="0 0 200 180" className="w-full h-56">
                    {/* Floor shadow */}
                    <ellipse cx="100" cy="170" rx="60" ry="8" fill="#e2e8f0" />

                    {/* Chair base / wheels */}
                    <g>
                      {/* Center post */}
                      <rect x="95" y="140" width="10" height="25" fill="#64748b" rx="2" />
                      {/* Base star */}
                      <ellipse cx="100" cy="165" rx="35" ry="6" fill="#475569" />
                      {/* Wheels */}
                      <circle cx="65" cy="167" r="5" fill="#334155" />
                      <circle cx="135" cy="167" r="5" fill="#334155" />
                      <circle cx="100" cy="170" r="5" fill="#334155" />
                    </g>

                    {/* Gas lift cylinder */}
                    <rect x="92" y="120" width="16" height="22" fill="#94a3b8" rx="3" />

                    {/* Seat - depth changes based on config */}
                    <g>
                      {/* Seat base */}
                      <rect
                        x={100 - (chairConfig.seatDepthMax * 2.5)}
                        y="110"
                        width={chairConfig.seatDepthMax * 5}
                        height="14"
                        fill="#1e40af"
                        rx="4"
                      />
                      {/* Seat cushion */}
                      <rect
                        x={100 - (chairConfig.seatDepthMax * 2.5) + 3}
                        y="105"
                        width={chairConfig.seatDepthMax * 5 - 6}
                        height="10"
                        fill="#3b82f6"
                        rx="3"
                      />
                      {/* Seat depth indicator */}
                      <line
                        x1={100 - (chairConfig.seatDepthMin * 2.5) + 5}
                        y1="118"
                        x2={100 + (chairConfig.seatDepthMax * 2.5) - 5}
                        y2="118"
                        stroke="#60a5fa"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                      />
                    </g>

                    {/* Backrest */}
                    <g>
                      {/* Main backrest */}
                      <rect
                        x="70"
                        y="30"
                        width="60"
                        height="80"
                        fill="#1e40af"
                        rx="6"
                      />
                      {/* Backrest cushion */}
                      <rect x="75" y="35" width="50" height="70" fill="#3b82f6" rx="4" />

                      {/* Lumbar support - position changes based on config */}
                      <rect
                        x="75"
                        y={75 - chairConfig.lumbarMax * 4}
                        width="50"
                        height={20 + chairConfig.lumbarMax * 2}
                        fill="#2563eb"
                        rx="4"
                      />
                      <text
                        x="100"
                        y={85 - chairConfig.lumbarMax * 3}
                        textAnchor="middle"
                        fontSize="8"
                        fill="#bfdbfe"
                      >
                        LUMBAR
                      </text>
                    </g>

                    {/* Headrest */}
                    <rect x="78" y="15" width="44" height="18" fill="#1e40af" rx="4" />
                    <rect x="82" y="18" width="36" height="12" fill="#3b82f6" rx="3" />

                    {/* Armrests - height changes based on config */}
                    <g>
                      {/* Left armrest */}
                      <rect
                        x="45"
                        y={105 - (chairConfig.armrestMax - 7) * 4}
                        width="28"
                        height="8"
                        fill="#475569"
                        rx="2"
                      />
                      <rect
                        x="68"
                        y={105 - (chairConfig.armrestMax - 7) * 4}
                        width="6"
                        height={25 + (chairConfig.armrestMax - 7) * 4}
                        fill="#64748b"
                        rx="2"
                      />

                      {/* Right armrest */}
                      <rect
                        x="127"
                        y={105 - (chairConfig.armrestMax - 7) * 4}
                        width="28"
                        height="8"
                        fill="#475569"
                        rx="2"
                      />
                      <rect
                        x="126"
                        y={105 - (chairConfig.armrestMax - 7) * 4}
                        width="6"
                        height={25 + (chairConfig.armrestMax - 7) * 4}
                        fill="#64748b"
                        rx="2"
                      />
                    </g>

                    {/* Tilt indicator */}
                    <g transform={`rotate(${(chairConfig.tiltResistance - 3) * 2}, 100, 70)`}>
                      <path
                        d="M 95 25 L 100 15 L 105 25"
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2"
                        opacity={0.8}
                      />
                    </g>
                  </svg>

                  {/* Parameter callouts */}
                  <div className="absolute top-2 right-2 space-y-1">
                    <div className="bg-white/90 backdrop-blur px-2 py-1 rounded text-xs">
                      <span className="text-slate-500">Seat:</span>{" "}
                      <span className="font-medium text-blue-600">{chairConfig.seatDepthMin}-{chairConfig.seatDepthMax}&quot;</span>
                    </div>
                    <div className="bg-white/90 backdrop-blur px-2 py-1 rounded text-xs">
                      <span className="text-slate-500">Lumbar:</span>{" "}
                      <span className="font-medium text-blue-600">{chairConfig.lumbarMin}-{chairConfig.lumbarMax}&quot;</span>
                    </div>
                    <div className="bg-white/90 backdrop-blur px-2 py-1 rounded text-xs">
                      <span className="text-slate-500">Arms:</span>{" "}
                      <span className="font-medium text-blue-600">{chairConfig.armrestMin}-{chairConfig.armrestMax}&quot;</span>
                    </div>
                    <div className="bg-white/90 backdrop-blur px-2 py-1 rounded text-xs">
                      <span className="text-slate-500">Tilt:</span>{" "}
                      <span className="font-medium text-amber-600">L{chairConfig.tiltResistance}</span>
                    </div>
                  </div>
                </div>

                {/* Selected Cohorts Summary */}
                <div className="mb-6">
                  <div className="text-sm text-slate-500 mb-2">
                    Testing against:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedCohorts.map((cohort) => (
                      <span
                        key={cohort.id}
                        className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                      >
                        {cohort.name}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleRunSimulation}
                  disabled={isSimulating || selectedCohorts.length === 0}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSimulating ? (
                    <>
                      <svg
                        className="animate-spin w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Running Simulation...
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Run Simulation
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Coverage Score */}
        {activeTab === "coverage" && (
          <div className="animate-fade-in">
            {simulationResult ? (
              <>
                {/* Big Score */}
                <div className="bg-white rounded-xl border border-slate-200 p-8 text-center mb-8">
                  <div className="text-sm text-slate-500 mb-2">
                    Ergonomic Coverage Score
                  </div>
                  <div
                    className={`text-6xl font-bold mb-2 ${
                      simulationResult.overallScore >= 80
                        ? "text-emerald-500"
                        : simulationResult.overallScore >= 60
                        ? "text-amber-500"
                        : "text-red-500"
                    }`}
                  >
                    {simulationResult.overallScore}%
                  </div>
                  <div className="text-slate-600">
                    Validated for {simulationResult.overallScore}% of selected
                    workforce cohorts
                  </div>
                </div>

                {/* Cohort Breakdown */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
                  <h3 className="font-semibold text-slate-900 mb-4">
                    Breakdown by Cohort
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-sm text-slate-500 border-b border-slate-100">
                          <th className="pb-3 font-medium">Cohort</th>
                          <th className="pb-3 font-medium">Reach</th>
                          <th className="pb-3 font-medium">Posture</th>
                          <th className="pb-3 font-medium">Pressure</th>
                          <th className="pb-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {simulationResult.cohortResults.map((result) => (
                          <tr key={result.cohortId}>
                            <td className="py-3 font-medium text-slate-900">
                              {result.cohortName}
                            </td>
                            <td className="py-3">
                              <span
                                className={`${
                                  result.reachScore >= 80
                                    ? "text-emerald-600"
                                    : "text-amber-600"
                                }`}
                              >
                                {result.reachScore}%
                              </span>
                            </td>
                            <td className="py-3">
                              <span
                                className={`${
                                  result.postureScore >= 80
                                    ? "text-emerald-600"
                                    : "text-amber-600"
                                }`}
                              >
                                {result.postureScore}%
                              </span>
                            </td>
                            <td className="py-3">
                              <span
                                className={`${
                                  result.pressureScore >= 80
                                    ? "text-emerald-600"
                                    : "text-amber-600"
                                }`}
                              >
                                {result.pressureScore}%
                              </span>
                            </td>
                            <td className="py-3">
                              {result.passed ? (
                                <span className="inline-flex items-center gap-1 text-emerald-600 text-sm">
                                  <svg
                                    className="w-4 h-4"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                  Pass
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-red-600 text-sm">
                                  <svg
                                    className="w-4 h-4"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                  Needs Work
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Studio → Companion Link */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-900 mb-1">Digital Human Continuity</h4>
                      <p className="text-sm text-blue-800">
                        These same digital human models power the Fit Profile logic in HumanOS Companion.
                        Coverage scores here become intervention thresholds there—ensuring design decisions
                        translate directly to personalized user guidance.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Issues & Suggestions */}
                {simulationResult.suggestions.length > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                    <h3 className="font-semibold text-amber-900 mb-3">
                      Design Actions to Improve Score
                    </h3>
                    <ul className="space-y-2">
                      {simulationResult.suggestions.map((suggestion, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-amber-800"
                        >
                          <svg
                            className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => setActiveTab("simulation")}
                      className="mt-4 text-amber-700 font-medium text-sm hover:text-amber-800"
                    >
                      Return to Chair Playground to iterate
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <svg
                  className="w-16 h-16 text-slate-300 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  No Simulation Results Yet
                </h3>
                <p className="text-slate-500 mb-4">
                  Run a simulation in the Chair Playground to see your coverage
                  score.
                </p>
                <button
                  onClick={() => setActiveTab("simulation")}
                  className="text-blue-600 font-medium hover:text-blue-700"
                >
                  Go to Chair Playground
                </button>
              </div>
            )}
          </div>
        )}

        {/* Validation Plan */}
        {activeTab === "validation" && (
          <div className="animate-fade-in">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-2">
                Physical Validation Plan
              </h2>
              <p className="text-slate-600">
                What we would validate with instrumented rigs and human subjects
                testing.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {[
                {
                  title: "Sit/Stand Cycle Testing",
                  desc: "Instrumented rig measures transition forces, clearances, and assist mechanisms across percentile range.",
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  ),
                },
                {
                  title: "Lateral Shift & Recline",
                  desc: "Twist cycle testing validates mechanism durability and comfort across sustained posture changes.",
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                    />
                  ),
                },
                {
                  title: "Armrest Loading",
                  desc: "Weight distribution and pressure mapping during extended use scenarios across body types.",
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  ),
                },
                {
                  title: "Ingress/Egress Flow",
                  desc: "Mobility-limited user testing with instrumented clearance measurements and accessibility validation.",
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  ),
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl border border-slate-200 p-6"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Truth Serum */}
            <div className="bg-slate-800 rounded-xl p-6 text-white">
              <h3 className="font-semibold mb-3">
                Why Simulation Alone Isn&apos;t Enough
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Digital human simulation provides rapid iteration and broad
                population coverage testing, but physical validation remains
                essential for mechanism durability, material behavior under
                load, and the subjective comfort experience that only human
                subjects can evaluate. The HumanOS platform accelerates the
                design cycle but doesn&apos;t replace rigorous physical testing—it
                makes it more targeted and efficient.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
