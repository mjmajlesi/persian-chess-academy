import { DEFAULT_POSITION } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { ALL_LESSONS } from '../src/data/lessons';
import { evaluateExerciseMove } from '../src/lib/exercise';

const exercise = {
  ...ALL_LESSONS[0].exercises[0],
  fen: DEFAULT_POSITION,
  solutions: ['e4', 'd4']
};
const correct = (san: string) => ({ status: 'correct', san, explanation: exercise.explanation });
const illegal = { status: 'illegal' };

describe('evaluateExerciseMove', () => {
  it('accepts more than one designated solution and uses the original position on each attempt', () => {
    expect(evaluateExerciseMove(exercise, 'e2', 'e4')).toEqual(correct('e4'));
    expect(evaluateExerciseMove(exercise, 'd2', 'd4')).toEqual(correct('d4'));
  });

  it('returns the configured feedback for legal moves that are not solutions', () => {
    expect(evaluateExerciseMove(exercise, 'e2', 'e3')).toEqual({
      status: 'wrong', message: exercise.wrongFeedback
    });
  });

  it('rejects invalid coordinates, wrong turns, illegal moves, invalid FEN, and extra promotion', () => {
    expect(evaluateExerciseMove(exercise, 'z8', 'q4')).toEqual(illegal);
    expect(evaluateExerciseMove(exercise, 'e7', 'e5')).toEqual(illegal);
    expect(evaluateExerciseMove(exercise, 'e2', 'e5')).toEqual(illegal);
    expect(evaluateExerciseMove({ ...exercise, fen: 'invalid' }, 'e2', 'e4')).toEqual(illegal);
    expect(evaluateExerciseMove(exercise, 'e2', 'e4', 'q')).toEqual(illegal);
  });

  it('ignores a trailing check or mate marker in the solution and returns canonical SAN', () => {
    const mate = { ...exercise, fen: '4k3/R7/1R6/8/8/8/8/4K3 w - - 0 1' };
    for (const solution of ['Rb8', 'Rb8+', 'Rb8#']) {
      expect(evaluateExerciseMove({ ...mate, solutions: [solution] }, 'b6', 'b8')).toEqual(correct('Rb8#'));
    }
  });

  it('distinguishes promotion pieces and requires one to be selected', () => {
    const promotion = { ...exercise, fen: '7k/P7/8/8/8/8/8/4K3 w - - 0 1', solutions: ['a8=R#', 'a8=N'] };
    expect(evaluateExerciseMove(promotion, 'a7', 'a8', 'r')).toEqual(correct('a8=R+'));
    expect(evaluateExerciseMove(promotion, 'a7', 'a8', 'n')).toEqual(correct('a8=N'));
    expect(evaluateExerciseMove(promotion, 'a7', 'a8', 'q')).toEqual({
      status: 'wrong', message: exercise.wrongFeedback
    });
    expect(evaluateExerciseMove(promotion, 'a7', 'a8')).toEqual(illegal);
  });

  it('accepts castling and en passant', () => {
    const castle = { ...exercise, fen: '4k3/8/8/8/8/8/8/4K2R w K - 0 1', solutions: ['O-O'] };
    const enPassant = { ...exercise, fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2', solutions: ['exd6'] };
    expect(evaluateExerciseMove(castle, 'e1', 'g1')).toEqual(correct('O-O'));
    expect(evaluateExerciseMove(enPassant, 'e5', 'd6')).toEqual(correct('exd6'));
  });
});
