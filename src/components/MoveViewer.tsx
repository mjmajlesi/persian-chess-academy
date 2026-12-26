import { useMemo, useState } from 'react';
import { toPersianDigits } from '../lib/format';
import { replayLine, replayMistake } from '../lib/replay-line';
import type { InteractiveExample, PositionalMistake } from '../types/chess-content';
import { ChessBoard } from './ChessBoard';
import { RichText } from './RichText';

interface MoveViewerProps {
  example: InteractiveExample | PositionalMistake;
}

export function MoveViewer({ example }: MoveViewerProps) {
  const [stepIndex, setStepIndex] = useState(0);

  const kind = 'kind' in example ? example.kind : undefined;
  const steps = useMemo(() => {
    try {
      return ('kind' in example ? replayMistake(example) : replayLine(example)).steps;
    } catch {
      return null;
    }
  }, [example]);

  if (!steps) {
    return (
      <div className="alert alert-danger" role="alert">
        موقعیت یا یکی از حرکات «<RichText text={example.title} />» معتبر نیست و قابل نمایش نیست.
      </div>
    );
  }

  const maxIndex = steps.length - 1;
  const safeIndex = Math.min(stepIndex, maxIndex);
  const current = steps[safeIndex];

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

      <p className="board-orientation">
        {example.orientation === 'white' ? 'مهره‌های سفید در پایین صفحه‌اند.' : 'مهره‌های سیاه در پایین صفحه‌اند.'}
      </p>

      <div className="move-controls" role="group" aria-label="کنترل پیمایش حرکات">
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

      <ul className="move-list" dir="ltr" role="list" aria-label="فهرست حرکات">
        {steps.slice(1).map((step, idx) => {
          const targetIndex = idx + 1;
          const isActive = safeIndex === targetIndex;
          return (
            <li key={`${example.id}-${targetIndex}`}>
              <button
                type="button"
                className={`move-chip${isActive ? ' active' : ''}`}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => setStepIndex(targetIndex)}
              >
                {step.moveLabel}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="alert" aria-live="polite">
        {safeIndex === 0 ? (
          <span>موقعیت شروع. با دکمه «بعدی» یا کلیک روی هر حرکت، ادامه را ببین.</span>
        ) : current.note ? (
          <>
            {'kind' in example && safeIndex === example.mistakePly && <strong>حرکت اشتباه: </strong>}
            {kind === 'position' && safeIndex === maxIndex && <strong>پیامد: </strong>}
            <RichText text={current.note} />
          </>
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
