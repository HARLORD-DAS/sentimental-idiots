import {
  AnalysisRecord,
  EmotionCategory,
  EmotionMeta,
  EmotionScore,
  SampleImageItem,
  WeeklyAnalysisPoint,
} from "./types";

export const EMOTION_LIST: EmotionCategory[] = [
  "Happy",
  "Sad",
  "Angry",
  "Fear",
  "Surprise",
  "Disgust",
  "Neutral",
];

export const EMOTION_META: Record<EmotionCategory, EmotionMeta> = {
  Happy: {
    name: "Happy",
    color: "#34D399",
    glowClass: "from-emerald-500/20 to-cyan-500/10 border-emerald-400/30",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    valence: "Positive",
    description: "Simulated positive affect markers (mouth curvature & cheek lift).",
    baseCount: 482,
    trendDelta: "+12.4%",
  },
  Sad: {
    name: "Sad",
    color: "#60A5FA",
    glowClass: "from-blue-500/20 to-indigo-500/10 border-blue-400/30",
    badgeClass: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    valence: "Negative",
    description: "Simulated downward brow & lip corner inflection markers.",
    baseCount: 164,
    trendDelta: "-3.1%",
  },
  Angry: {
    name: "Angry",
    color: "#F87171",
    glowClass: "from-rose-500/20 to-orange-500/10 border-rose-400/30",
    badgeClass: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    valence: "Negative",
    description: "Simulated brow furrow & jaw tension demonstration cues.",
    baseCount: 98,
    trendDelta: "-1.8%",
  },
  Fear: {
    name: "Fear",
    color: "#A78BFA",
    glowClass: "from-violet-500/20 to-purple-500/10 border-violet-400/30",
    badgeClass: "bg-violet-500/15 text-violet-300 border-violet-500/30",
    valence: "Negative",
    description: "Simulated widened eyelid & raised inner brow cues.",
    baseCount: 72,
    trendDelta: "+0.9%",
  },
  Surprise: {
    name: "Surprise",
    color: "#FBBF24",
    glowClass: "from-amber-500/20 to-yellow-500/10 border-amber-400/30",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    valence: "Positive",
    description: "Simulated elevated brow arch & open-mouth surprise markers.",
    baseCount: 138,
    trendDelta: "+6.2%",
  },
  Disgust: {
    name: "Disgust",
    color: "#2DD4BF",
    glowClass: "from-teal-500/20 to-emerald-500/10 border-teal-400/30",
    badgeClass: "bg-teal-500/15 text-teal-300 border-teal-500/30",
    valence: "Negative",
    description: "Simulated upper-lip raise & nasal bridge wrinkle markers.",
    baseCount: 54,
    trendDelta: "-2.4%",
  },
  Neutral: {
    name: "Neutral",
    color: "#94A3B8",
    glowClass: "from-slate-500/20 to-sky-500/10 border-slate-400/30",
    badgeClass: "bg-slate-500/20 text-slate-200 border-slate-400/30",
    valence: "Neutral",
    description: "Simulated relaxed baseline facial muscle configuration.",
    baseCount: 276,
    trendDelta: "+2.1%",
  },
};

export const SAMPLE_IMAGES: SampleImageItem[] = [
  {
    id: "sample-01",
    name: "Joyful Portrait 01",
    fileName: "sample-happy.svg",
    src: "/samples/sample-happy.svg",
    description: "Single front-facing portrait calibrated for Happy demonstration.",
    presetEmotion: "Happy",
    presetFaces: 1,
  },
  {
    id: "sample-02",
    name: "Composed Neutral 02",
    fileName: "sample-neutral.svg",
    src: "/samples/sample-neutral.svg",
    description: "Balanced baseline facial posture for Neutral demonstration.",
    presetEmotion: "Neutral",
    presetFaces: 1,
  },
  {
    id: "sample-03",
    name: "Surprised Reaction 03",
    fileName: "sample-surprise.svg",
    src: "/samples/sample-surprise.svg",
    description: "Expressive high-arousal sample for Surprise demonstration.",
    presetEmotion: "Surprise",
    presetFaces: 1,
  },
  {
    id: "sample-04",
    name: "Melancholy Study 04",
    fileName: "sample-sad.svg",
    src: "/samples/sample-sad.svg",
    description: "Low-valence expression sample for Sad demonstration.",
    presetEmotion: "Sad",
    presetFaces: 1,
  },
];

export const WEEKLY_ANALYSIS_DATA: WeeklyAnalysisPoint[] = [
  { day: "Mon", faces: 148, happy: 62, sad: 18, neutral: 36, other: 32 },
  { day: "Tue", faces: 184, happy: 74, sad: 22, neutral: 45, other: 43 },
  { day: "Wed", faces: 162, happy: 66, sad: 20, neutral: 41, other: 35 },
  { day: "Thu", faces: 215, happy: 88, sad: 25, neutral: 54, other: 48 },
  { day: "Fri", faces: 242, happy: 102, sad: 28, neutral: 58, other: 54 },
  { day: "Sat", faces: 176, happy: 78, sad: 19, neutral: 40, other: 39 },
  { day: "Sun", faces: 157, happy: 68, sad: 16, neutral: 38, other: 35 },
];

function buildScores(
  dominant: EmotionCategory,
  seed: number
): EmotionScore[] {
  const dominantScore = Number((74 + (seed % 21) + ((seed % 9) * 0.1)).toFixed(1));
  let remaining = Number((100 - dominantScore).toFixed(1));

  const others = EMOTION_LIST.filter((e) => e !== dominant);
  const rawWeights = others.map((emotion, idx) => {
    const val = ((seed * (idx + 3) + emotion.length * 7) % 19) + 2;
    return val;
  });
  const totalWeight = rawWeights.reduce((acc, w) => acc + w, 0);

  const scores: EmotionScore[] = EMOTION_LIST.map((emotion) => {
    if (emotion === dominant) {
      return { emotion, confidence: dominantScore };
    }
    const idx = others.indexOf(emotion);
    if (idx === others.length - 1) {
      return {
        emotion,
        confidence: Math.max(0.4, Number(remaining.toFixed(1))),
      };
    }
    const portion = Number(((rawWeights[idx] / totalWeight) * (100 - dominantScore)).toFixed(1));
    remaining = Number((remaining - portion).toFixed(1));
    return { emotion, confidence: Math.max(0.5, portion) };
  });

  return scores.sort((a, b) => b.confidence - a.confidence);
}

export function createSimulatedAnalysis(params: {
  imageName: string;
  presetEmotion?: EmotionCategory;
  presetFaces?: number;
  source?: "Sample" | "Upload" | "Webcam Snapshot";
}): AnalysisRecord {
  const { imageName, presetEmotion, presetFaces, source = "Upload" } = params;

  // Compute deterministic hash from image name + current timestamp entropy
  let nameHash = 0;
  for (let i = 0; i < imageName.length; i++) {
    nameHash = (nameHash * 31 + imageName.charCodeAt(i)) % 10000;
  }
  const entropy = Date.now() % 97;
  const seed = nameHash + entropy;

  const chosenEmotion: EmotionCategory =
    presetEmotion ?? EMOTION_LIST[nameHash % EMOTION_LIST.length];

  const scores = buildScores(chosenEmotion, seed);
  const topScore = scores[0];
  const facesDetected =
    presetFaces ?? (imageName.toLowerCase().includes("group") ? 3 : 1 + (nameHash % 2));

  const now = new Date();
  const idNum = 1020 + (Date.now() % 8900);

  return {
    id: `SIM-${idNum}`,
    timestamp: now.toISOString(),
    displayTime: now.toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    imageName,
    facesDetected,
    dominantEmotion: topScore.emotion,
    confidence: topScore.confidence,
    source,
    isSimulated: true,
    scores,
  };
}

export const INITIAL_HISTORY: AnalysisRecord[] = [
  {
    id: "SIM-1012",
    timestamp: "2026-12-17T14:22:00.000Z",
    displayTime: "Dec 17, 2026, 02:22 PM",
    imageName: "team-celebration-01.jpg",
    facesDetected: 3,
    dominantEmotion: "Happy",
    confidence: 92.4,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Happy", 42),
  },
  {
    id: "SIM-1011",
    timestamp: "2026-12-17T11:45:00.000Z",
    displayTime: "Dec 17, 2026, 11:45 AM",
    imageName: "interview-candidate-b.png",
    facesDetected: 1,
    dominantEmotion: "Neutral",
    confidence: 86.1,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Neutral", 18),
  },
  {
    id: "SIM-1010",
    timestamp: "2026-12-16T18:10:00.000Z",
    displayTime: "Dec 16, 2026, 06:10 PM",
    imageName: "ux-reaction-clip.png",
    facesDetected: 1,
    dominantEmotion: "Surprise",
    confidence: 89.3,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Surprise", 31),
  },
  {
    id: "SIM-1009",
    timestamp: "2026-12-16T15:04:00.000Z",
    displayTime: "Dec 16, 2026, 03:04 PM",
    imageName: "portrait-study-04.jpg",
    facesDetected: 1,
    dominantEmotion: "Sad",
    confidence: 81.7,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Sad", 53),
  },
  {
    id: "SIM-1008",
    timestamp: "2026-12-15T19:30:00.000Z",
    displayTime: "Dec 15, 2026, 07:30 PM",
    imageName: "customer-feedback-frame.jpg",
    facesDetected: 2,
    dominantEmotion: "Happy",
    confidence: 90.2,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Happy", 67),
  },
  {
    id: "SIM-1007",
    timestamp: "2026-12-15T13:12:00.000Z",
    displayTime: "Dec 15, 2026, 01:12 PM",
    imageName: "frustration-test-02.png",
    facesDetected: 1,
    dominantEmotion: "Angry",
    confidence: 78.6,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Angry", 25),
  },
  {
    id: "SIM-1006",
    timestamp: "2026-12-14T16:50:00.000Z",
    displayTime: "Dec 14, 2026, 04:50 PM",
    imageName: "shock-frame-09.jpg",
    facesDetected: 1,
    dominantEmotion: "Fear",
    confidence: 76.9,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Fear", 49),
  },
  {
    id: "SIM-1005",
    timestamp: "2026-12-14T10:05:00.000Z",
    displayTime: "Dec 14, 2026, 10:05 AM",
    imageName: "taste-test-sample.png",
    facesDetected: 1,
    dominantEmotion: "Disgust",
    confidence: 75.4,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Disgust", 37),
  },
  {
    id: "SIM-1004",
    timestamp: "2026-12-13T17:40:00.000Z",
    displayTime: "Dec 13, 2026, 05:40 PM",
    imageName: "conference-panel-cam.jpg",
    facesDetected: 4,
    dominantEmotion: "Neutral",
    confidence: 83.8,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Neutral", 61),
  },
  {
    id: "SIM-1003",
    timestamp: "2026-12-13T09:15:00.000Z",
    displayTime: "Dec 13, 2026, 09:15 AM",
    imageName: "product-launch-smile.jpg",
    facesDetected: 2,
    dominantEmotion: "Happy",
    confidence: 94.1,
    source: "Sample",
    isSimulated: true,
    scores: buildScores("Happy", 79),
  },
];
