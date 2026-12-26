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

export interface OpeningBranch {
  id: string;
  title: string;
  decisionPly: number;
  moves: ExampleMove[];
  rationale: string;
  nextPlan: string;
  orientation?: BoardOrientation;
}

export interface OpeningOverview {
  idea: string;
  pawnStructure: string;
  whitePlan: string;
  blackPlan: string;
  keySquares: string;
  keyFiles: string;
  outOfBook: string;
}

export interface PositionalMistake extends InteractiveExample {
  kind: 'position';
  explanation: string;
  mistakePly: number;
  immediateResult?: 'checkmate' | 'stalemate' | 'insufficient-material';
}

export interface ConceptualMistake {
  kind: 'conceptual';
  id: string;
  title: string;
  explanation: string;
  withoutBoardReason: string;
}

export interface LessonActivity {
  id: string;
  title: string;
  instruction: string;
}

export interface TopicEvidence {
  topicId: string;
  activityId: string;
  ply?: number;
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
  branchId?: string;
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
  commonMistakes: (string | PositionalMistake | ConceptualMistake)[];
  openingOverview?: OpeningOverview;
  openingBranches?: OpeningBranch[];
  activities?: LessonActivity[];
  coverage?: TopicEvidence[];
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
