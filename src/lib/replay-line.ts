import { Chess, type Square } from 'chess.js';
import type { InteractiveExample, OpeningBranch, PositionalMistake } from '../types/chess-content';

type Line = Pick<InteractiveExample, 'id' | 'fen' | 'moves'>;

export interface ReplayStep {
  fen: string;
  san: string | null;
  note?: string;
  moveLabel: string | null;
  lastMove: { from: Square; to: Square } | null;
}

const CASTLING_SQUARES = [
  ['K', 'e1', 'h1', 'w'], ['Q', 'e1', 'a1', 'w'],
  ['k', 'e8', 'h8', 'b'], ['q', 'e8', 'a8', 'b']
] as const;

export function loadPosition(fen: string): Chess {
  const fields = fen.trim().split(/\s+/);
  if (fields.length !== 6) throw new Error('invalid FEN: expected six fields');
  const [, turn, castling, enPassant, halfmove, fullmove] = fields;
  if (!/^\d+$/.test(halfmove) || !/^[1-9]\d*$/.test(fullmove)
    || !Number.isSafeInteger(Number(halfmove)) || !Number.isSafeInteger(Number(fullmove))
    || !(castling === '-' || /^(?=.)K?Q?k?q?$/.test(castling))) {
    throw new Error('invalid FEN: invalid move counters or castling flags');
  }
  const chess = new Chess(fields.join(' '));
  const inactive = turn === 'w' ? 'b' : 'w';
  const pieces = chess.board().flat().filter((piece) => piece !== null);
  const inactiveKing = pieces.find((piece) => piece.type === 'k' && piece.color === inactive);
  if (inactiveKing && chess.isAttacked(inactiveKing.square, chess.turn())) {
    throw new Error('invalid FEN: inactive king in check');
  }
  for (const color of ['w', 'b']) {
    const side = pieces.filter((piece) => piece.color === color);
    if (side.length > 16 || side.filter((piece) => piece.type === 'p').length > 8) {
      throw new Error('invalid FEN: too many pieces or pawns');
    }
  }
  for (const [flag, kingSquare, rookSquare, color] of CASTLING_SQUARES) {
    if (!castling.includes(flag)) continue;
    const king = chess.get(kingSquare);
    const rook = chess.get(rookSquare);
    if (king?.type !== 'k' || king.color !== color || rook?.type !== 'r' || rook.color !== color) {
      throw new Error('invalid FEN: castling pieces are missing');
    }
  }
  if (enPassant !== '-') {
    const file = enPassant[0];
    const pawn = chess.get(`${file}${turn === 'w' ? '5' : '4'}` as Square);
    const origin = `${file}${turn === 'w' ? '7' : '2'}` as Square;
    if (pawn?.type !== 'p' || pawn.color !== inactive || chess.get(origin) || chess.get(enPassant as Square)) {
      throw new Error('invalid FEN: inconsistent en passant position');
    }
  }
  return chess;
}

export function positionKey(fen: string): string {
  return new Chess(fen).fen().split(' ').slice(0, 4).join(' ');
}

export function replayLine(line: Line) {
  let chess;
  try {
    chess = loadPosition(line.fen);
  } catch (error) {
    throw new Error(`${line.id}: ${String(error)}`);
  }
  if (line.moves.length === 0) throw new Error(`${line.id}: missing moves`);

  const steps: ReplayStep[] = [{ fen: chess.fen(), san: null, moveLabel: null, lastMove: null }];
  for (const [index, move] of line.moves.entries()) {
    const number = chess.moveNumber();
    const color = chess.turn();
    try {
      if (move.san === '--') throw new Error('null moves are not playable');
      const result = chess.move(move.san, { strict: true });
      if (result.san !== move.san) throw new Error('noncanonical move');
      const prefix = color === 'w' ? `${number}. ` : index === 0 ? `${number}... ` : '';
      steps.push({
        fen: chess.fen(),
        san: result.san,
        note: move.note,
        moveLabel: `${prefix}${result.san}`,
        lastMove: { from: result.from, to: result.to }
      });
    } catch (error) {
      throw new Error(`${line.id}: ply ${index + 1}: illegal or noncanonical SAN "${move.san}"`, { cause: error });
    }
  }
  return { steps, chess };
}

export function resolveOpeningBranch(
  main: InteractiveExample,
  steps: readonly ReplayStep[],
  branch: OpeningBranch
): InteractiveExample {
  const decision = steps[branch.decisionPly];
  const next = steps[branch.decisionPly + 1];
  if (!decision || !next) throw new Error(`${branch.id}: invalid decision ply`);
  if (branch.moves.length < 2) throw new Error(`${branch.id}: branch needs a response and a continuation`);
  if (branch.moves[0].san === next.san) throw new Error(`${branch.id}: branch repeats the main line`);
  return {
    id: branch.id,
    title: branch.title,
    fen: decision.fen,
    moves: branch.moves,
    orientation: branch.orientation ?? main.orientation
  };
}

export function replayMistake(mistake: PositionalMistake) {
  const { mistakePly, id, immediateResult } = mistake;
  if (!Number.isInteger(mistakePly) || mistakePly < 1 || mistakePly > mistake.moves.length) {
    throw new Error(`${id}: invalid mistake ply`);
  }
  const replay = replayLine(mistake);
  if (!replay.steps[mistakePly].note?.trim() || !replay.steps.at(-1)?.note?.trim()) {
    throw new Error(`${id}: mistake and consequence each need a note`);
  }
  if (immediateResult) {
    const { chess } = replay;
    const actual = chess.isCheckmate() ? 'checkmate'
      : chess.isStalemate() ? 'stalemate'
      : chess.isInsufficientMaterial() ? 'insufficient-material'
      : null;
    if (mistakePly !== mistake.moves.length || actual !== immediateResult) {
      throw new Error(`${id}: invalid immediate result`);
    }
  } else if (mistakePly === mistake.moves.length) {
    throw new Error(`${id}: missing consequence after the mistake`);
  }
  return replay;
}
