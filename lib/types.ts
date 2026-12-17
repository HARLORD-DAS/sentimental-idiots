export type EmotionCategory =
  | "Happy"
  | "Sad"
  | "Angry"
  | "Fear"
  | "Surprise"
  | "Disgust"
  | "Neutral";

export type ValenceGroup = "Positive" | "Neutral" | "Negative";

export interface EmotionMeta {
  name: EmotionCategory;
  color: string;
  glowClass: string;
  badgeClass: string;
  valence: ValenceGroup;
  description: string;
  baseCount: number;
  trendDelta: string;
}

export interface EmotionScore {
  emotion: EmotionCategory;
  confidence: number; // 0 - 100
}

export interface AnalysisRecord {
  id: string;
  timestamp: string; // ISO string
  displayTime: string;
  imageName: string;
  facesDetected: number;
  dominantEmotion: EmotionCategory;
  confidence: number; // 0 - 100
  source: "Sample" | "Upload" | "Webcam Snapshot";
  isSimulated: true;
  scores: EmotionScore[];
}

export interface SampleImageItem {
  id: string;
  name: string;
  fileName: string;
  src: string;
  description: string;
  presetEmotion: EmotionCategory;
  presetFaces: number;
}

export interface WeeklyAnalysisPoint {
  day: string;
  faces: number;
  happy: number;
  sad: number;
  neutral: number;
  other: number;
}
