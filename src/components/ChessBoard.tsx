import { Chess, type Color, type PieceSymbol, type Square } from 'chess.js';
import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import type { BoardOrientation } from '../types/chess-content';

export interface ChessMoveHighlight {
  from: string;
  to: string;
}

export interface SquareFeedback {
  square: string;
  status: 'correct' | 'wrong';
}

interface ChessBoardProps {
  fen: string;
  orientation?: BoardOrientation;
  interactive?: boolean;
  lastMove?: ChessMoveHighlight | null;
  feedback?: SquareFeedback | null;
  onMove?: (from: string, to: string) => void;
  ariaLabel?: string;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'] as const;

const PIECE_NAMES: Record<PieceSymbol, string> = {
  k: 'شاه',
  q: 'وزیر',
  r: 'رخ',
  b: 'فیل',
  n: 'اسب',
  p: 'پیاده'
};

const ARROW_OFFSETS: Record<string, readonly [row: number, col: number] | undefined> = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1]
};

/**
 * Chess piece silhouettes adapted from the Cburnett chess piece set
 * by Colin M. L. Burnett (Wikimedia Commons: Category:SVG chess pieces).
 * License: CC BY-SA 3.0 (multi-licensed under GPLv2+, BSD-3-Clause, CC BY-SA 3.0).
 * See THIRD_PARTY_NOTICES.md for full attribution.
 */
function ChessPieceSvg({ type, color }: { type: PieceSymbol; color: Color }) {
  const fill = color === 'w' ? '#ffffff' : '#1f2622';
  const stroke = color === 'w' ? '#1c2420' : '#f4f6f2';
  const detail = color === 'w' ? '#1c2420' : '#d8ddd3';

  return (
    <svg
      viewBox="0 0 45 45"
      className="board-piece-svg"
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {type === 'p' && (
          <path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" />
        )}
        {type === 'r' && (
          <>
            <path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" />
            <path d="M34 14l-3 3H14l-3-3" />
            <path d="M31 17v12.5H14V17" />
            <path d="M31 29.5l1.5 2.5h-20l1.5-2.5" />
          </>
        )}
        {type === 'n' && (
          <>
            <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" />
            <path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" />
            <circle cx="15" cy="15.5" r="1.2" fill={detail} stroke="none" />
          </>
        )}
        {type === 'b' && (
          <>
            <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z" />
            <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z" />
            <circle cx="22.5" cy="8" r="2.5" />
            <path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke={detail} fill="none" />
          </>
        )}
        {type === 'q' && (
          <>
            <circle cx="6" cy="12" r="2.2" />
            <circle cx="14" cy="9" r="2.2" />
            <circle cx="22.5" cy="8" r="2.2" />
            <circle cx="31" cy="9" r="2.2" />
            <circle cx="39" cy="12" r="2.2" />
            <path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" />
            <path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" />
            <path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" stroke={detail} fill="none" />
          </>
        )}
        {type === 'k' && (
          <>
            <path d="M22.5 11.63V6M20 8h5" fill="none" />
            <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" />
            <path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" />
            <path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0" stroke={detail} fill="none" />
          </>
        )}
      </g>
    </svg>
  );
}

export function ChessBoard({
  fen,
  orientation = 'white',
  interactive = false,
  lastMove = null,
  feedback = null,
  onMove,
  ariaLabel = 'صفحه‌شطرنج'
}: ChessBoardProps) {
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [focusedSquare, setFocusedSquare] = useState<Square | null>(null);

  useEffect(() => {
    setSelectedSquare(null);
  }, [fen, orientation, interactive]);

  const parsed = useMemo(() => {
    try {
      const chess = new Chess(fen);
      return { chess, error: false };
    } catch {
      return { chess: null, error: true };
    }
  }, [fen]);

  if (parsed.error || !parsed.chess) {
    return (
      <div className="alert alert-danger" role="alert">
        موقعیت شطرنجی نامعتبر است و فعلاً قابل نمایش نیست.
      </div>
    );
  }

  const chess = parsed.chess;
  const board = chess.board();
  const files = orientation === 'white' ? FILES : [...FILES].reverse();
  const ranks = orientation === 'white' ? RANKS : [...RANKS].reverse();
  const firstSquare = `${files[0]}${ranks[0]}`;
  const legalDestinations = new Set(
    selectedSquare ? chess.moves({ square: selectedSquare, verbose: true }).map((move) => move.to) : []
  );

  function getPieceAt(square: Square) {
    const fileIdx = FILES.indexOf(square[0] as (typeof FILES)[number]);
    const rankIdx = RANKS.indexOf(square[1] as (typeof RANKS)[number]);
    if (fileIdx < 0 || rankIdx < 0) return null;
    return board[rankIdx][fileIdx];
  }

  function handleSquareClick(square: Square) {
    if (!interactive) return;

    const clickedPiece = getPieceAt(square);

    if (!selectedSquare) {
      if (clickedPiece?.color === chess.turn()) {
        setSelectedSquare(square);
      }
      return;
    }

    if (selectedSquare === square) {
      setSelectedSquare(null);
      return;
    }

    if (clickedPiece?.color === chess.turn()) {
      setSelectedSquare(square);
      return;
    }

    const from = selectedSquare;
    setSelectedSquare(null);
    onMove?.(from, square);
  }

  function handleSquareKeyDown(event: KeyboardEvent<HTMLButtonElement>, row: number, col: number) {
    if (event.key === 'Escape' && selectedSquare) {
      event.preventDefault();
      setSelectedSquare(null);
      return;
    }

    const offset = ARROW_OFFSETS[event.key];
    if (!offset) return;

    event.preventDefault();
    const rank = ranks[row + offset[0]];
    const file = files[col + offset[1]];
    if (rank && file) {
      event.currentTarget.parentElement
        ?.querySelector<HTMLButtonElement>(`[data-square="${file}${rank}"]`)
        ?.focus();
    }
  }

  return (
    <div className="board-shell" dir="ltr">
      <div
        className="board-grid"
        dir="ltr"
        role="group"
        aria-label={ariaLabel}
      >
        {ranks.map((rank, rowIdx) =>
          files.map((file, colIdx) => {
            const square: Square = `${file}${rank}`;
            const fileNum = FILES.indexOf(file);
            const rankNum = Number(rank);
            const isLight = (fileNum + rankNum) % 2 === 0;
            const piece = getPieceAt(square);

            const isSelected = selectedSquare === square;
            const isLastMove = lastMove?.from === square || lastMove?.to === square;
            const feedbackClass =
              feedback?.square === square
                ? feedback.status === 'correct'
                  ? ' is-correct'
                  : ' is-wrong'
                : '';

            const showFileLabel = rowIdx === 7;
            const showRankLabel = colIdx === 0;

            const pieceDesc = piece
              ? `${PIECE_NAMES[piece.type]} ${piece.color === 'w' ? 'سفید' : 'سیاه'}`
              : 'خالی';

            return (
              <button
                key={square}
                type="button"
                className={`board-square ${isLight ? 'is-light' : 'is-dark'}${isLastMove ? ' is-last-move' : ''}${isSelected ? ' is-selected' : ''}${feedbackClass}${interactive ? ' is-interactive' : ''}`}
                disabled={!interactive}
                aria-label={`خانه \u2066${square}\u2069، ${pieceDesc}`}
                aria-pressed={interactive ? isSelected : undefined}
                data-square={square}
                tabIndex={interactive ? (square === (focusedSquare ?? firstSquare) ? 0 : -1) : undefined}
                onFocus={() => setFocusedSquare(square)}
                onKeyDown={(event) => handleSquareKeyDown(event, rowIdx, colIdx)}
                onClick={() => handleSquareClick(square)}
              >
                {showRankLabel && (
                  <span className="board-coord board-coord-rank" aria-hidden="true">
                    {rank}
                  </span>
                )}
                {showFileLabel && (
                  <span className="board-coord board-coord-file" aria-hidden="true">
                    {file}
                  </span>
                )}
                {piece && <ChessPieceSvg type={piece.type} color={piece.color} />}
                {legalDestinations.has(square) && <span className="board-legal-destination" aria-hidden="true" />}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
