export type PillarId = 'openings' | 'tactics' | 'strategy' | 'endgames';

export type LevelId = 'beginner' | 'intermediate' | 'advanced';

export type BoardOrientation = 'white' | 'black';

export interface ContentSource {
  origin: string;
  license: string;
}

export interface Pillar {
  id: PillarId;
  titleFa: string;
  titleEn: string;
  description: string;
  icon: string;
  order: number;
}

export interface LevelInfo {
  id: LevelId;
  labelFa: string;
  eloRange: string;
  description: string;
  order: number;
}

export interface ExampleMove {
  san: string;
  note?: string;
}

export interface InteractiveExample {
  id: string;
  title: string;
  fen: string;
  orientation: BoardOrientation;
  moves: ExampleMove[];
}

export interface Exercise {
  id: string;
  prompt: string;
  fen: string;
  orientation: BoardOrientation;
  solutions: string[];
  hint: string;
  wrongFeedback: string;
  explanation: string;
  source: ContentSource;
}

export interface Lesson {
  id: string;
  title: string;
  pillarId: PillarId;
  level: LevelId;
  eloRange: string;
  order: number;
  estimatedMinutes: number;
  prerequisites: string[];
  learningObjective: string;
  intro: string[];
  examples: InteractiveExample[];
  exercises: Exercise[];
  commonMistakes: string[];
  summary: string[];
  source: ContentSource;
  structuralException?: string;
}

export interface GlossaryTerm {
  id: string;
  termFa: string;
  termEn: string;
  definition: string;
  notationExample?: string;
  relatedLessonId?: string;
}

export interface UserProgress {
  version: 1;
  completedLessons: string[];
  solvedExercises: string[];
  lastLessonId: string | null;
}
