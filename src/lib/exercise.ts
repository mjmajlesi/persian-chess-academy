import { Chess } from 'chess.js';
import type { Exercise } from '../types/chess-content';

export type MoveEvaluationResult =
  | { status: 'illegal' }
  | { status: 'wrong'; message: string }
  | { status: 'correct'; san: string; explanation: string };

function withoutCheckSuffix(san: string): string {
  return san.replace(/[+#]$/, '');
}

export function evaluateExerciseMove(
  exercise: Exercise,
  from: string,
  to: string,
  promotion?: 'q' | 'r' | 'b' | 'n'
): MoveEvaluationResult {
  let move;
  try {
    move = new Chess(exercise.fen).move({ from, to, promotion });
  } catch {
    return { status: 'illegal' };
  }

  if (move.promotion !== promotion) {
    return { status: 'illegal' };
  }

  const san = withoutCheckSuffix(move.san);
  if (exercise.solutions.some((solution) => withoutCheckSuffix(solution) === san)) {
    return { status: 'correct', san: move.san, explanation: exercise.explanation };
  }

  return { status: 'wrong', message: exercise.wrongFeedback };
}
