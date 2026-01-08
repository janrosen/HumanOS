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
}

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
  };
}

// Wellness scenarios
export const wellnessScenarios: Scenario[] = [
  {
    id: 'stress-slump',
    name: 'Stress Slump',
    description: 'Simulates a high-stress day with posture degradation',
    nudges: [
      {
        id: 'ss-n1',
        time: '9:15 AM',
        type: 'posture',
        title: 'Shoulder drop cue',
        duration: '10s',
        reason: 'Elevated shoulder tension detected',
        instruction: 'Let your shoulders fall away from your ears. Take a breath.',
      },
      {
        id: 'ss-n2',
        time: '10:45 AM',
        type: 'breathing',
        title: 'One breath reset',
        duration: '5s',
        reason: 'Shallow breathing pattern',
        instruction: 'Inhale slowly through your nose, exhale fully through your mouth.',
      },
      {
        id: 'ss-n3',
        time: '11:30 AM',
        type: 'movement',
        title: 'Micro-stretch break',
        duration: '20s',
        reason: 'Sustained stillness (45+ min)',
        instruction: 'Gently rotate your neck left and right. Roll your shoulders back.',
      },
      {
        id: 'ss-n4',
        time: '2:15 PM',
        type: 'posture',
        title: 'Posture reset',
        duration: '15s',
        reason: 'Forward head position detected',
        instruction: 'Sit back in your chair. Align ears over shoulders.',
      },
      {
        id: 'ss-n5',
        time: '3:45 PM',
        type: 'standing',
        title: 'Stand moment',
        duration: '30s',
        reason: 'Extended sitting period (2+ hours)',
        instruction: 'Stand up and shift your weight side to side.',
      },
      {
        id: 'ss-n6',
        time: '4:30 PM',
        type: 'breathing',
        title: 'Jaw unclench',
        duration: '10s',
        reason: 'Tension accumulation pattern',
        instruction: 'Let your jaw hang loose. Relax your tongue from the roof of your mouth.',
      },
    ],
  },
  {
    id: 'stillness-overload',
    name: 'Stillness Overload',
    description: 'Simulates a focused deep-work session with minimal movement',
    nudges: [
      {
        id: 'so-n1',
        time: '10:00 AM',
        type: 'movement',
        title: 'Shift position',
        duration: '15s',
        reason: 'Static posture (30+ min)',
        instruction: 'Shift your hips back in the seat. Adjust your position.',
      },
      {
        id: 'so-n2',
        time: '11:15 AM',
        type: 'standing',
        title: 'Quick stand',
        duration: '20s',
        reason: 'Sustained stillness (60+ min)',
        instruction: 'Stand and take three deep breaths.',
      },
      {
        id: 'so-n3',
        time: '12:30 PM',
        type: 'movement',
        title: 'Desk stretch',
        duration: '30s',
        reason: 'Minimal movement detected',
        instruction: 'Interlace fingers, stretch arms overhead. Hold and breathe.',
      },
      {
        id: 'so-n4',
        time: '2:00 PM',
        type: 'posture',
        title: 'Recline adjustment',
        duration: '10s',
        reason: 'Fixed upright posture',
        instruction: 'Lean back slightly. Let the chair support you.',
      },
      {
        id: 'so-n5',
        time: '3:30 PM',
        type: 'standing',
        title: 'Walk prompt',
        duration: '60s',
        reason: 'Low activity day',
        instruction: 'Take a short walk to refill water or get fresh air.',
      },
    ],
  },
  {
    id: 'asymmetry-discomfort',
    name: 'Asymmetry Discomfort',
    description: 'Simulates one-sided posture habits causing strain',
    nudges: [
      {
        id: 'ad-n1',
        time: '9:30 AM',
        type: 'posture',
        title: 'Center alignment',
        duration: '15s',
        reason: 'Leaning to right side detected',
        instruction: 'Center yourself in the chair. Distribute weight evenly on both hips.',
      },
      {
        id: 'ad-n2',
        time: '10:45 AM',
        type: 'movement',
        title: 'Side stretch left',
        duration: '20s',
        reason: 'Right-side compression pattern',
        instruction: 'Reach your left arm overhead, lean gently to the left.',
      },
      {
        id: 'ad-n3',
        time: '12:00 PM',
        type: 'posture',
        title: 'Monitor check',
        duration: '10s',
        reason: 'Head rotation bias',
        instruction: 'Is your monitor centered? Adjust if needed.',
      },
      {
        id: 'ad-n4',
        time: '2:30 PM',
        type: 'movement',
        title: 'Hip mobility',
        duration: '25s',
        reason: 'Asymmetric hip loading',
        instruction: 'Cross left ankle over right knee. Sit tall and hold.',
      },
      {
        id: 'ad-n5',
        time: '4:00 PM',
        type: 'standing',
        title: 'Balance reset',
        duration: '30s',
        reason: 'One-sided fatigue pattern',
        instruction: 'Stand on one leg for 10 seconds each side.',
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
