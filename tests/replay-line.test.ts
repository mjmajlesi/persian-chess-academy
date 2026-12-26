import { DEFAULT_POSITION } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { positionKey, replayLine, replayMistake, resolveOpeningBranch } from '../src/lib/replay-line';
import { IMMEDIATE_MISTAKE, REPLIED_MISTAKE, SAMPLE_OPENING } from './fixtures/curriculum-sample';

const main = SAMPLE_OPENING.examples[0];
const branches = SAMPLE_OPENING.openingBranches!;

describe('shared chess replay', () => {
  it('replays the initial position and every half-move with canonical labels', () => {
    const steps = replayLine(main).steps;
    expect(steps.map((step) => step.san)).toEqual([null, 'e4', 'e5', 'Nf3', 'Nc6']);
    expect(steps[0].fen).toBe(DEFAULT_POSITION);
    expect(steps[1].moveLabel).toBe('1. e4');
    expect(steps[1].lastMove).toEqual({ from: 'e2', to: 'e4' });
  });

  it.each([
    ['not a fen', 'invalid FEN'],
    ['4k3/8/8/8/8/8/8/4K3 w', 'six fields'],
    ['4k3/8/8/8/8/8/4R3/4K3 w - - 0 1', 'inactive king'],
    ['4k3/8/8/8/8/8/8/4K3 w K - 0 1', 'castling'],
    ['4k3/8/8/8/8/8/8/4K3 w - d6 0 2', 'en passant']
  ])('rejects invalid starting position %s', (fen, message) => {
    expect(() => replayLine({ ...main, fen })).toThrow(message);
  });

  it.each(['--', 'Zz9', 'e5#', 'e7e5'])('rejects noncanonical or illegal replies at the exact ply: %s', (san) => {
    expect(() => replayLine({ ...main, moves: [{ san: 'e4' }, { san }] })).toThrow(/main-line.*ply 2.*SAN/);
  });

  it('ignores clocks and unusable en passant when identifying positions', () => {
    const fen = '4k3/8/8/3p4/8/8/8/4K3 w -';
    expect(positionKey(`${fen} d6 0 8`)).toBe(positionKey(`${fen} - 10 20`));
    const capturable = '4k3/8/8/3pP3/8/8/8/4K3 w -';
    expect(positionKey(`${capturable} d6 0 8`)).not.toBe(positionKey(`${capturable} - 0 8`));
  });
});

describe('opening branches and positional mistakes', () => {
  it('resolves three branches at two positions and inherits orientation unless overridden', () => {
    const steps = replayLine(main).steps;
    const lines = branches.map((branch) => resolveOpeningBranch(main, steps, branch));
    expect(lines.map((line) => line.fen)).toEqual([steps[1].fen, steps[1].fen, steps[3].fen]);
    expect(lines.map((line) => replayLine(line).steps[1].moveLabel)).toEqual(['1... c5', '1... e6', '2... Nf6']);
    expect(lines.map((line) => line.orientation)).toEqual(['white', 'white', 'black']);
  });

  it.each([
    { decisionPly: -1 }, { decisionPly: 4 }, { decisionPly: 1.5 },
    { moves: [{ san: 'e5' }, { san: 'Nf3' }] }, { moves: [{ san: 'c5' }] }
  ])('rejects an invalid decision or non-branch %j', (overrides) => {
    expect(() => resolveOpeningBranch(main, replayLine(main).steps, { ...branches[0], ...overrides })).toThrow();
  });

  it('accepts a verified immediate stalemate and a later legal response', () => {
    expect(replayMistake(IMMEDIATE_MISTAKE).steps).toHaveLength(2);
    expect(replayMistake(REPLIED_MISTAKE).steps.at(-1)?.san).toBe('Rxd2');
  });

  it('rejects an unproved immediate result, missing notes and illegal responses', () => {
    expect(() => replayMistake({ ...IMMEDIATE_MISTAKE, immediateResult: 'checkmate' })).toThrow(/immediate result/);
    expect(() => replayMistake({ ...REPLIED_MISTAKE, mistakePly: 0 })).toThrow(/mistake ply/);
    expect(() => replayMistake({ ...REPLIED_MISTAKE, moves: [{ san: 'Qd2', note: 'Bad move' }] })).toThrow(/consequence/);
    expect(() => replayMistake({ ...REPLIED_MISTAKE, moves: [REPLIED_MISTAKE.moves[0], { san: 'Rxd2' }] })).toThrow(/note/);
    expect(() => replayMistake({ ...REPLIED_MISTAKE, moves: [REPLIED_MISTAKE.moves[0], { san: 'Rxd3', note: 'Illegal response' }] }))
      .toThrow(/replied-mistake.*ply 2.*SAN/);
  });
});
