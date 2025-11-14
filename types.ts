

export interface User {
  id: string; // Add a unique identifier for the user
  name: string;
  email: string;
}

export interface BusinessTerm {
  term: string;
  definition: string;
  category: string;
}

export interface SwotAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  duration: string;
}

export interface ToolRecommendation {
  name: string;
  description: string;
  category: string;
}

export interface AiGeneratedContent {
  swot: SwotAnalysis;
  suggestions: string[];
  insights: string[];
  challenges: string[];
  pricing: string[];
  marketing: string[];
  investment: string;
  tools: ToolRecommendation[];
  roadmap: RoadmapStep[];
  trust: string[];
  presentation: string[];
  mindMap: string; // Added new property for the mind map
}

export interface VcJudge {
  id: string;
  name: string;
  title: string;
  avatar: string;
  personality: string;
}

export interface ChatMessage {
    sender: 'user' | 'bot';
    text: string;
    judge?: VcJudge;
}

export interface SavedDraft {
  id: number;
  title: string;
  timestamp: string;
  content: AiGeneratedContent;
}

export interface PitchAnalysis {
  clarity: number;
  marketFit: number;
  scalability: number;
  confidence: number;
}

export interface VcResponse {
  text: string;
  analysis: PitchAnalysis;
}

// Types for dynamic dashboard tracking
export type IdeaStage = "Analyzed" | "Pitched";
export type PitchOutcome = "Funded" | "Second Round" | "Rejected";

export interface IdeaHistoryEntry {
  stage: IdeaStage;
  timestamp: string;
}

export interface PitchHistoryEntry {
  outcome: PitchOutcome;
  timestamp: string;
}