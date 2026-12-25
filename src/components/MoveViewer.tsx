import { Chess } from 'chess.js';
import { useEffect, useMemo, useState } from 'react';
import { toPersianDigits } from '../lib/format';
import type { InteractiveExample } from '../types/chess-content';
import { ChessBoard, type ChessMoveHighlight } from './ChessBoard';
import { RichText } from './RichText';

interface MoveViewerProps {
  example: InteractiveExample;
}

interface ComputedStep {
  fen: string;
  san: string | null;
  note?: string;
  lastMove: ChessMoveHighlight | null;
  moveLabel: string | null;
}

export function MoveViewer({ example }: MoveViewerProps) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    setStepIndex(0);
  }, [example.id]);

  const computed = useMemo(() => {
    try {
      const chess = new Chess(example.fen);
      const startMoveNumber = Number(example.fen.split(' ')[5] ?? '1') || 1;
      const steps: ComputedStep[] = [
        {
          fen: chess.fen(),
          san: null,
          note: undefined,
          lastMove: null,
          moveLabel: null
        }
      ];

      for (const [idx, move] of example.moves.entries()) {
        const turnBefore = chess.turn();
        const moveNumber = startMoveNumber + Math.floor((idx + (example.fen.split(' ')[1] === 'b' ? 1 : 0)) / 2);
        const result = chess.move(move.san);
        const prefix = turnBefore === 'w' ? `${moveNumber}.` : idx === 0 ? `${moveNumber}...` : '';
        steps.push({
          fen: chess.fen(),
          san: result.san,
          note: move.note,
          lastMove: { from: result.from, to: result.to },
          moveLabel: prefix ? `${prefix} ${result.san}` : result.san
        });
      }

      return { steps, error: null as string | null };
    } catch {
      return {
        steps: [] as ComputedStep[],
        error: 'موقعیت یا یکی از حرکات این مثال معتبر نیست و قابل نمایش نیست.'
      };
    }
  }, [example]);

  if (computed.error || computed.steps.length === 0) {
    return (
      <div className="alert alert-danger" role="alert">
        {computed.error ?? 'مثالی برای نمایش وجود ندارد.'}
      </div>
    );
  }

  const maxIndex = computed.steps.length - 1;
  const safeIndex = Math.min(stepIndex, maxIndex);
  const current = computed.steps[safeIndex];

  return (
    <div className="card">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          flexWrap: 'wrap',
          marginBottom: '0.75rem'
        }}
      >
        <h3 style={{ margin: 0 }}>
          <RichText text={example.title} />
        </h3>
        <span className="badge">
          حرکت {toPersianDigits(safeIndex)} از {toPersianDigits(maxIndex)}
        </span>
      </div>

      <ChessBoard
        fen={current.fen}
        orientation={example.orientation}
        lastMove={current.lastMove}
        ariaLabel={example.title.replace(/[`*]/g, '')}
      />

      <div className="move-controls" role="group" aria-label="کنترل پیمایش حرکات مثال">
        <button
          type="button"
          className="btn"
          disabled={safeIndex === 0}
          aria-label="شروع مثال"
          onClick={() => setStepIndex(0)}
        >
          شروع
        </button>
        <button
          type="button"
          className="btn"
          disabled={safeIndex === 0}
          aria-label="حرکت قبلی"
          onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
        >
          قبلی
        </button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={safeIndex === maxIndex}
          aria-label="حرکت بعدی"
          onClick={() => setStepIndex((prev) => Math.min(maxIndex, prev + 1))}
        >
          بعدی
        </button>
        <button
          type="button"
          className="btn"
          disabled={safeIndex === maxIndex}
          aria-label="پایان مثال"
          onClick={() => setStepIndex(maxIndex)}
        >
          پایان
        </button>
      </div>

      <div className="move-list" dir="ltr" role="list" aria-label="فهرست حرکات مثال">
        {computed.steps.slice(1).map((step, idx) => {
          const targetIndex = idx + 1;
          const isActive = safeIndex === targetIndex;
          return (
            <button
              key={`${example.id}-${targetIndex}`}
              type="button"
              role="listitem"
              className={`move-chip${isActive ? ' active' : ''}`}
              aria-current={isActive ? 'step' : undefined}
              onClick={() => setStepIndex(targetIndex)}
            >
              {step.moveLabel}
            </button>
          );
        })}
      </div>

      <div className="alert" aria-live="polite">
        {safeIndex === 0 ? (
          <span>موقعیت شروع مثال. با دکمه «بعدی» یا کلیک روی هر حرکت، ادامه را ببین.</span>
        ) : current.note ? (
          <RichText text={current.note} />
        ) : (
          <span>
            حرکت فعال:{' '}
            <bdi dir="ltr" className="ltr-token">
              {current.moveLabel}
            </bdi>
          </span>
        )}
      </div>
    </div>
  );
}
