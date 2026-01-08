// Mock data for HumanOS Demo Suite

export interface Cohort {
  id: string;
  name: string;
  region: string;
  percentile: string;
  constraints: string[];
  population: number;
}

export interface SimulationResult {
  cohortId: string;
  cohortName: string;
  passed: boolean;
  reachScore: number;
  postureScore: number;
  pressureScore: number;
  issues: string[];
}

export interface ChairConfig {
  seatDepthMin: number;
  seatDepthMax: number;
  lumbarMin: number;
  lumbarMax: number;
  armrestMin: number;
  armrestMax: number;
  tiltResistance: number;
}

export interface CoverageResult {
  overallScore: number;
  cohortResults: SimulationResult[];
  suggestions: string[];
}

export interface FitProfile {
  id: string;
  height: number;
  weight: number;
  torsoLength: string;
  armLength: string;
  postureTendency: string;
  discomfortAreas: string[];
  recommendedSettings: {
    seatDepth: number;
    lumbarSupport: number;
    armrestHeight: number;
    reclineAngle: number;
  };
  recommendedAccessories: string[];
  baselineFit: FitBaseline;
}

// Fit Intelligence - Baseline and Drift Detection
export interface FitBaseline {
  capturedAt: string;
  seatDepth: number;
  lumbarPosition: number;
  armrestHeight: number;
  reclineAngle: number;
  pressureDistribution: 'balanced' | 'forward' | 'left' | 'right';
}

export interface FitDrift {
  detected: boolean;
  severity: 'none' | 'minor' | 'moderate' | 'significant';
  daysElapsed: number;
  deviations: FitDeviation[];
  suggestedRefit: RefitGuidance | null;
}

export interface FitDeviation {
  parameter: string;
  baseline: number | string;
  current: number | string;
  impact: string;
}

export interface RefitGuidance {
  steps: RefitStep[];
  estimatedTime: string;
  reason: string;
}

export interface RefitStep {
  id: string;
  instruction: string;
  parameter: string;
  targetValue: string;
}

// Fit Intelligence Scenarios for demo
export interface FitScenario {
  id: string;
  name: string;
  description: string;
  state: 'baseline' | 'drift-detected' | 'refit-guided' | 'restored';
  drift: FitDrift;
}

export const fitIntelligenceScenarios: FitScenario[] = [
  {
    id: 'baseline-stable',
    name: 'Fit Stable',
    description: 'Chair settings match your baseline. No intervention needed.',
    state: 'baseline',
    drift: {
      detected: false,
      severity: 'none',
      daysElapsed: 0,
      deviations: [],
      suggestedRefit: null,
    },
  },
  {
    id: 'minor-drift',
    name: 'Early Drift',
    description: 'Subtle deviation detected after 2 weeks of use.',
    state: 'drift-detected',
    drift: {
      detected: true,
      severity: 'minor',
      daysElapsed: 14,
      deviations: [
        {
          parameter: 'Lumbar Position',
          baseline: 'Level 2',
          current: 'Level 1',
          impact: 'Reduced lower back support during extended sitting',
        },
      ],
      suggestedRefit: {
        steps: [
          {
            id: 'step-1',
            instruction: 'Reach behind and adjust the lumbar dial clockwise',
            parameter: 'Lumbar',
            targetValue: 'Level 2',
          },
        ],
        estimatedTime: '15 seconds',
        reason: 'Restores optimal spinal curvature support',
      },
    },
  },
  {
    id: 'moderate-drift',
    name: 'Posture Drift',
    description: 'Multiple deviations detected over 6 weeks.',
    state: 'drift-detected',
    drift: {
      detected: true,
      severity: 'moderate',
      daysElapsed: 42,
      deviations: [
        {
          parameter: 'Seat Depth',
          baseline: '17"',
          current: '15"',
          impact: 'Thigh support reduced, increasing hip flexor tension',
        },
        {
          parameter: 'Armrest Height',
          baseline: '9"',
          current: '7"',
          impact: 'Shoulder elevation causing trapezius strain',
        },
        {
          parameter: 'Pressure Distribution',
          baseline: 'balanced',
          current: 'forward',
          impact: 'Weight shifted forward, straining lower back',
        },
      ],
      suggestedRefit: {
        steps: [
          {
            id: 'step-1',
            instruction: 'Pull the seat depth lever and slide seat forward until thighs are fully supported',
            parameter: 'Seat Depth',
            targetValue: '17"',
          },
          {
            id: 'step-2',
            instruction: 'Raise both armrests using the height adjustment buttons',
            parameter: 'Armrest Height',
            targetValue: '9"',
          },
          {
            id: 'step-3',
            instruction: 'Sit back fully in the chair and adjust recline tension',
            parameter: 'Posture',
            targetValue: 'Centered',
          },
        ],
        estimatedTime: '45 seconds',
        reason: 'Corrects accumulated postural adaptations',
      },
    },
  },
  {
    id: 'fit-restored',
    name: 'Fit Restored',
    description: 'Re-fit completed. Monitoring for stability.',
    state: 'restored',
    drift: {
      detected: false,
      severity: 'none',
      daysElapsed: 0,
      deviations: [],
      suggestedRefit: null,
    },
  },
];

export interface WellnessNudge {
  id: string;
  time: string;
  type: 'movement' | 'posture' | 'breathing' | 'standing';
  title: string;
  duration: string;
  reason: string;
  instruction: string;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  nudges: WellnessNudge[];
}

// Cohort presets
export const cohortPresets: Cohort[] = [
  {
    id: 'us-standard',
    name: 'US Standard Range',
    region: 'North America',
    percentile: '5th-95th',
    constraints: [],
    population: 12500,
  },
  {
    id: 'us-extended',
    name: 'US Extended Range',
    region: 'North America',
    percentile: '1st-99th',
    constraints: ['high-bmi'],
    population: 15800,
  },
  {
    id: 'eu-aging',
    name: 'EU Aging Workforce',
    region: 'Europe',
    percentile: '5th-95th',
    constraints: ['aging', 'mobility-limited'],
    population: 8200,
  },
  {
    id: 'apac-compact',
    name: 'APAC Compact',
    region: 'Asia Pacific',
    percentile: '5th-90th',
    constraints: [],
    population: 22000,
  },
  {
    id: 'global-inclusive',
    name: 'Global Inclusive',
    region: 'Global',
    percentile: '1st-99th',
    constraints: ['high-bmi', 'aging', 'mobility-limited'],
    population: 45000,
  },
];

// Default chair configuration
export const defaultChairConfig: ChairConfig = {
  seatDepthMin: 15,
  seatDepthMax: 18,
  lumbarMin: 0,
  lumbarMax: 4,
  armrestMin: 7,
  armrestMax: 11,
  tiltResistance: 3,
};

// Mock simulation function
export function runSimulation(
  cohorts: Cohort[],
  chairConfig: ChairConfig
): CoverageResult {
  const cohortResults: SimulationResult[] = cohorts.map((cohort) => {
    // Deterministic "random" based on cohort and config
    const seed = cohort.id.length + chairConfig.seatDepthMax;
    const hasConstraints = cohort.constraints.length > 0;

    const baseReach = hasConstraints ? 72 : 88;
    const basePosture = hasConstraints ? 68 : 85;
    const basePressure = hasConstraints ? 75 : 90;

    // Adjust based on chair config ranges
    const rangeBonus = (chairConfig.seatDepthMax - chairConfig.seatDepthMin) * 2;
    const lumbarBonus = chairConfig.lumbarMax * 1.5;

    const reachScore = Math.min(100, baseReach + rangeBonus + (seed % 5));
    const postureScore = Math.min(100, basePosture + lumbarBonus + (seed % 4));
    const pressureScore = Math.min(100, basePressure + rangeBonus / 2 + (seed % 6));

    const avgScore = (reachScore + postureScore + pressureScore) / 3;
    const passed = avgScore >= 75;

    const issues: string[] = [];
    if (reachScore < 80) issues.push('Armrest reach limitation for tall users');
    if (postureScore < 80) issues.push('Lumbar support insufficient for extended sitting');
    if (pressureScore < 80) issues.push('Seat pressure hotspots at edge positions');
    if (hasConstraints && cohort.constraints.includes('mobility-limited')) {
      issues.push('Ingress/egress clearance needs verification');
    }

    return {
      cohortId: cohort.id,
      cohortName: cohort.name,
      passed,
      reachScore: Math.round(reachScore),
      postureScore: Math.round(postureScore),
      pressureScore: Math.round(pressureScore),
      issues,
    };
  });

  const passedCount = cohortResults.filter((r) => r.passed).length;
  const overallScore = Math.round((passedCount / cohortResults.length) * 100);

  const suggestions: string[] = [];
  if (overallScore < 100) {
    if (chairConfig.seatDepthMax - chairConfig.seatDepthMin < 4) {
      suggestions.push('Increase seat depth range by 1" for better coverage');
    }
    if (chairConfig.lumbarMax < 5) {
      suggestions.push('Extend lumbar adjustment range to 5" for aging workforce');
    }
    if (cohortResults.some((r) => r.issues.includes('Ingress/egress clearance needs verification'))) {
      suggestions.push('Widen armrest swing angle for mobility-limited users');
    }
  }

  return {
    overallScore,
    cohortResults,
    suggestions,
  };
}

// Fit Profile generation
export function generateFitProfile(
  height: number,
  weight: number,
  torsoLength: string,
  armLength: string,
  postureTendency: string,
  discomfortAreas: string[]
): FitProfile {
  // Calculate recommended settings based on inputs
  const heightFactor = (height - 60) / 20; // 0-1 scale for 60-80" height

  const seatDepth = Math.round(15 + heightFactor * 4);
  const lumbarSupport = postureTendency === 'forward-lean' ? 3 : postureTendency === 'reclined' ? 1 : 2;
  const armrestHeight = Math.round(7 + heightFactor * 4);
  const reclineAngle = postureTendency === 'reclined' ? 115 : postureTendency === 'upright' ? 95 : 105;

  const accessories: string[] = ['Ergonomic Mouse Pad'];
  if (discomfortAreas.includes('lower-back')) {
    accessories.push('Supplemental Lumbar Cushion');
  }
  if (discomfortAreas.includes('neck')) {
    accessories.push('Adjustable Monitor Arm');
  }
  if (discomfortAreas.includes('wrists')) {
    accessories.push('Keyboard Wrist Rest');
  }
  if (torsoLength === 'long') {
    accessories.push('Extended Headrest');
  }

  // Create baseline fit snapshot
  const baselineFit: FitBaseline = {
    capturedAt: new Date().toISOString(),
    seatDepth,
    lumbarPosition: lumbarSupport,
    armrestHeight,
    reclineAngle,
    pressureDistribution: 'balanced',
  };

  return {
    id: `fp-${Date.now()}`,
    height,
    weight,
    torsoLength,
    armLength,
    postureTendency,
    discomfortAreas,
    recommendedSettings: {
      seatDepth,
      lumbarSupport,
      armrestHeight,
      reclineAngle,
    },
    recommendedAccessories: accessories,
    baselineFit,
  };
}

// Ergonomic intervention scenarios - fit-triggered, not time-based
export const wellnessScenarios: Scenario[] = [
  {
    id: 'lumbar-drift',
    name: 'Lumbar Drift',
    description: 'Interventions triggered by deviation from lumbar baseline',
    nudges: [
      {
        id: 'ld-n1',
        time: '10:30 AM',
        type: 'posture',
        title: 'Lumbar contact lost',
        duration: '10s',
        reason: 'Your lower back has moved away from the lumbar support. The chair detected reduced contact pressure in the lumbar zone.',
        instruction: 'Slide your hips back until you feel the lumbar support against your lower back.',
      },
      {
        id: 'ld-n2',
        time: '2:45 PM',
        type: 'posture',
        title: 'Spinal curvature change',
        duration: '15s',
        reason: 'Sustained forward lean detected. Your spine has flattened against the backrest—this differs from your baseline posture.',
        instruction: 'Sit back and let the chair restore your natural spinal curve.',
      },
    ],
  },
  {
    id: 'pressure-asymmetry',
    name: 'Pressure Imbalance',
    description: 'Interventions triggered by uneven seat pressure distribution',
    nudges: [
      {
        id: 'pa-n1',
        time: '11:15 AM',
        type: 'posture',
        title: 'Weight shift detected',
        duration: '10s',
        reason: 'Seat pressure is 30% higher on your left side. This asymmetry can lead to hip and lower back strain over time.',
        instruction: 'Re-center your weight evenly across both hips.',
      },
      {
        id: 'pa-n2',
        time: '3:00 PM',
        type: 'movement',
        title: 'Sustained asymmetry',
        duration: '20s',
        reason: 'Uneven pressure has persisted for 90 minutes. This pattern often correlates with monitor or peripheral placement.',
        instruction: 'Stand briefly, then return to a centered seated position. Consider adjusting your monitor angle.',
      },
    ],
  },
  {
    id: 'support-underuse',
    name: 'Support Underuse',
    description: 'Interventions when chair features are not being utilized',
    nudges: [
      {
        id: 'su-n1',
        time: '9:45 AM',
        type: 'posture',
        title: 'Armrests unused',
        duration: '15s',
        reason: 'Your arms have not contacted the armrests in 2 hours. Unsupported arms increase shoulder and neck load.',
        instruction: 'Rest your forearms on the armrests. Adjust height if they feel too low or high.',
      },
      {
        id: 'su-n2',
        time: '1:30 PM',
        type: 'posture',
        title: 'Recline locked out',
        duration: '10s',
        reason: 'You have remained upright for 3 hours. Your baseline showed healthy recline variation throughout the day.',
        instruction: 'Unlock the recline and lean back for a moment. Movement variation reduces spinal load.',
      },
    ],
  },
];

// Enterprise analytics mock data
export const enterpriseAnalytics = {
  comfortHotspots: [
    { area: 'Lower Back', percentage: 34, trend: 'decreasing' },
    { area: 'Neck/Shoulders', percentage: 28, trend: 'stable' },
    { area: 'Wrists', percentage: 18, trend: 'increasing' },
    { area: 'Hips', percentage: 12, trend: 'stable' },
    { area: 'Other', percentage: 8, trend: 'stable' },
  ],
  sitStandAdoption: [
    { month: 'Sep', sitting: 78, standing: 22 },
    { month: 'Oct', sitting: 72, standing: 28 },
    { month: 'Nov', sitting: 68, standing: 32 },
    { month: 'Dec', sitting: 65, standing: 35 },
    { month: 'Jan', sitting: 62, standing: 38 },
  ],
  topInterventions: [
    { name: 'Posture coaching session', completions: 234, satisfaction: 4.2 },
    { name: 'Workstation assessment', completions: 189, satisfaction: 4.5 },
    { name: 'Movement challenge', completions: 312, satisfaction: 4.1 },
    { name: 'Ergonomic equipment upgrade', completions: 87, satisfaction: 4.7 },
  ],
  engagementRate: 72,
  avgNudgesAccepted: 4.2,
  totalEmployees: 1250,
  activeUsers: 892,
};

// Health library content
export const healthLibrary = {
  microStretches: [
    { id: 'ms1', name: 'Neck Rolls', duration: '30s', difficulty: 'Easy' },
    { id: 'ms2', name: 'Shoulder Shrugs', duration: '20s', difficulty: 'Easy' },
    { id: 'ms3', name: 'Wrist Circles', duration: '15s', difficulty: 'Easy' },
    { id: 'ms4', name: 'Seated Spinal Twist', duration: '45s', difficulty: 'Medium' },
    { id: 'ms5', name: 'Hip Flexor Stretch', duration: '60s', difficulty: 'Medium' },
  ],
  mobilityRoutines: [
    { id: 'mr1', name: 'Morning Desk Wake-Up', duration: '3 min', exercises: 5 },
    { id: 'mr2', name: 'Midday Reset', duration: '5 min', exercises: 7 },
    { id: 'mr3', name: 'End-of-Day Unwind', duration: '7 min', exercises: 8 },
  ],
  mindfulResets: [
    { id: 'mf1', name: 'Box Breathing', duration: '60s' },
    { id: 'mf2', name: 'Body Scan', duration: '90s' },
    { id: 'mf3', name: 'Grounding 5-4-3-2-1', duration: '45s' },
  ],
};
