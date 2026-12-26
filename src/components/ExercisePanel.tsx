import { Chess, type Move, type Square } from 'chess.js';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { evaluateExerciseMove } from '../lib/exercise';
import type { Exercise } from '../types/chess-content';
import { ChessBoard } from './ChessBoard';
import { RichText } from './RichText';

interface ExercisePanelProps {
  exercise: Exercise;
  solved?: boolean;
  onSolved?: (exerciseId: string) => void;
}

type Attempt =
  | { status: 'illegal' }
  | { status: 'wrong'; message: string; to: Square }
  | { status: 'correct' | 'revealed'; move: Move };

type Promotion = 'q' | 'r' | 'b' | 'n';
const PROMOTIONS: { piece: Promotion; label: string }[] = [
  { piece: 'q', label: 'وزیر' },
  { piece: 'r', label: 'رخ' },
  { piece: 'b', label: 'فیل' },
  { piece: 'n', label: 'اسب' }
];

export function ExercisePanel({ exercise, solved = false, onSolved }: ExercisePanelProps) {
  const promptId = useId();
  const hintId = useId();
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [resetCount, setResetCount] = useState(0);
  const [pendingPromotion, setPendingPromotion] = useState<{ from: Square; to: Square } | null>(null);
  const firstPromotionButton = useRef<HTMLButtonElement>(null);
  const resetButton = useRef<HTMLButtonElement>(null);

  const position = useMemo(() => {
    try {
      const chess = new Chess(exercise.fen);
      const answers = exercise.solutions.map((san) => {
        const move = chess.move(san, { strict: true });
        chess.undo();
        return move;
      });
      if (answers.length === 0) return null;
      return { answer: answers[0], moves: chess.moves({ verbose: true }), turn: chess.turn() };
    } catch {
      return null;
    }
  }, [exercise.fen, exercise.solutions]);

  useEffect(() => {
    if (pendingPromotion) firstPromotionButton.current?.focus();
  }, [pendingPromotion]);

  if (!position) {
    return (
      <div className="alert alert-danger" role="alert">
        موقعیت یا پاسخ این تمرین معتبر نیست و فعلاً قابل نمایش نیست.
      </div>
    );
  }

  const { answer, moves, turn } = position;
  const shownMove = attempt?.status === 'correct' || attempt?.status === 'revealed' ? attempt.move : null;

  function handleMove(from: Square, to: Square, promotion?: Promotion) {
    const candidates = moves.filter((move) => move.from === from && move.to === to);
    if (candidates[0]?.promotion && !promotion) {
      setAttempt(null);
      setPendingPromotion({ from, to });
      return;
    }

    setPendingPromotion(null);
    const result = evaluateExerciseMove(exercise, from, to, promotion);
    if (result.status === 'correct') {
      const move = candidates.find((candidate) => candidate.promotion === promotion);
      if (move) {
        setAttempt({ status: 'correct', move });
        onSolved?.(exercise.id);
        resetButton.current?.focus({ preventScroll: true });
      }
    } else if (result.status === 'wrong') {
      setAttempt({ ...result, to });
      if (promotion) resetButton.current?.focus({ preventScroll: true });
    } else {
      setAttempt(result);
    }
  }

  function reset() {
    setAttempt(null);
    setShowHint(false);
    setPendingPromotion(null);
    setResetCount((count) => count + 1);
  }

  return (
    <article className="card exercise-panel" aria-labelledby={promptId}>
      <h3 id={promptId}><RichText text={exercise.prompt} /></h3>
      <div className="filter-bar">
        <span className="badge">نوبت حرکت: {turn === 'w' ? 'سفید' : 'سیاه'}</span>
        {(solved || attempt?.status === 'correct') && <span className="badge badge-success">حل‌شده</span>}
      </div>
      <ChessBoard
        key={resetCount}
        fen={shownMove?.after ?? exercise.fen}
        orientation={exercise.orientation}
        interactive={!shownMove && !pendingPromotion}
        lastMove={shownMove}
        feedback={
          attempt?.status === 'correct' ? { square: attempt.move.to, status: 'correct' }
            : attempt?.status === 'wrong' ? { square: attempt.to, status: 'wrong' }
              : null
        }
        onMove={handleMove}
        ariaLabel="صفحه‌شطرنج تمرین"
      />

      {pendingPromotion && (
        <fieldset className="exercise-promotion">
          <legend>پیاده را به کدام مهره ارتقا می‌دهی؟</legend>
          <div className="filter-bar">
            {PROMOTIONS.map(({ piece, label }, index) => (
              <button
                key={piece}
                ref={index === 0 ? firstPromotionButton : undefined}
                type="button"
                className="btn"
                onClick={() => handleMove(pendingPromotion.from, pendingPromotion.to, piece)}
              >
                {label}
              </button>
            ))}
            <button type="button" className="btn" onClick={() => {
              setPendingPromotion(null);
              resetButton.current?.focus({ preventScroll: true });
            }}>
              لغو ارتقا
            </button>
          </div>
        </fieldset>
      )}

      <div className="move-controls">
        <button type="button" className="btn" aria-expanded={showHint} aria-controls={hintId}
          onClick={() => setShowHint((visible) => !visible)}>
          راهنمایی
        </button>
        <button type="button" className="btn" disabled={!!shownMove} onClick={() => {
          setPendingPromotion(null);
          setAttempt({ status: 'revealed', move: answer });
          resetButton.current?.focus({ preventScroll: true });
        }}>
          نمایش پاسخ
        </button>
        <button type="button" className="btn" ref={resetButton} onClick={reset}>
          بازنشانی موقعیت
        </button>
      </div>

      <div id={hintId} hidden={!showHint}>
        <p className="alert"><strong>راهنمایی: </strong><RichText text={exercise.hint} /></p>
      </div>

      <div role="status" aria-atomic="true">
        {attempt?.status === 'illegal' && (
          <p className="alert alert-danger">این حرکت غیرقانونی است. موقعیت تغییر نکرد؛ دوباره امتحان کن.</p>
        )}
        {attempt?.status === 'wrong' && (
          <p className="alert alert-warning"><strong>این پاسخ تمرین نیست. </strong><RichText text={attempt.message} /></p>
        )}
        {shownMove && (
          <p className={`alert${attempt?.status === 'correct' ? ' alert-success' : ''}`}>
            <strong>{attempt?.status === 'correct' ? 'درست است!' : 'پاسخ تمرین:'}</strong>{' '}
            <bdi dir="ltr" className="ltr-token">{shownMove.san}</bdi>{' '}
            <RichText text={exercise.explanation} />
          </p>
        )}
      </div>
    </article>
  );
}
