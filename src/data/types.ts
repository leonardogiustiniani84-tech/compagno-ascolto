export type EraId =
  | "medioevo"
  | "rinascimento"
  | "barocco"
  | "classico"
  | "romanticismo"
  | "primo-novecento"
  | "secondo-novecento"
  | "xxi-secolo";

export interface TimestampEvent {
  id: string;
  timeLabel: string;
  seconds: number;
  title: string;
  description: string;
}

export interface TrackItem {
  id: string;
  number: number;
  eraId: EraId;
  eraLabel: string;
  composer: string;
  title: string;
  excerpt: string;
  durationLabel: string;
  durationSeconds: number;
  yearLabel: string;
  youtubeVideoId?: string;
  youtubeQuery: string;
  spotifyQuery: string;
  listeningFocus: string;
  timestamps: TimestampEvent[];
  technicalTags: string[];
}

export interface EraInfo {
  id: EraId;
  order: number;
  name: string;
  period: string;
  lessonRef: string;
  summary: string;
  context: string;
  symbolicEpisodeTitle: string;
  symbolicEpisode: string;
  innovations: string[];
  keyForms: string[];
  protagonists: {
    name: string;
    work: string;
    role: string;
  }[];
}

export interface TransversalThread {
  id: string;
  title: string;
  subtitle: string;
  stages: {
    era: string;
    heading: string;
    detail: string;
  }[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: string;
  definition: string;
  relatedExample?: string;
}

export interface QuizQuestion {
  id: string;
  era: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isAiGenerated?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
}
