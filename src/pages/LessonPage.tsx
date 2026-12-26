import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExercisePanel } from '../components/ExercisePanel';
import { MoveViewer } from '../components/MoveViewer';
import { RichText } from '../components/RichText';
import {
  getAdjacentLessons,
  getLessonById,
  getPrerequisiteLessons
} from '../data/lessons';
import { getLevelById } from '../data/levels';
import { getPillarById } from '../data/pillars';
import { toPersianDigits } from '../lib/format';
import { progressStore } from '../lib/progress';
import type { Lesson } from '../types/chess-content';
import { NotFoundPage } from './NotFoundPage';

export function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  if (!lesson) {
    return <NotFoundPage />;
  }
  return <LessonContent key={lesson.id} lesson={lesson} />;
}

function LessonContent({ lesson }: { lesson: Lesson }) {
  const [progress, setProgress] = useState(progressStore.load);
  const completed = progress.completedLessons.includes(lesson.id);

  useEffect(() => {
    setProgress(progressStore.markLessonVisited(lesson.id));
  }, [lesson.id]);

  const pillar = getPillarById(lesson.pillarId);
  const levelInfo = getLevelById(lesson.level);
  const prerequisites = getPrerequisiteLessons(lesson);
  const { prev, next } = getAdjacentLessons(lesson.id);

  return (
    <article>
      <div className="filter-bar" style={{ marginBottom: '0.9rem' }}>
        {pillar && (
          <Link to={`/pillar/${pillar.id}`} className="btn">
            ← بازگشت به {pillar.titleFa}
          </Link>
        )}
        <Link to="/" className="btn">
          صفحه اصلی
        </Link>
      </div>

      <header className="hero" style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.6rem' }}>
          {pillar && (
            <span className="badge">
              <span aria-hidden="true">{pillar.icon}</span>
              <span>{pillar.titleFa}</span>
            </span>
          )}
          <span className="badge">درس {toPersianDigits(lesson.order)}</span>
          {levelInfo && <span className="badge badge-accent">{levelInfo.labelFa}</span>}
          <bdi dir="ltr" className="ltr-token">
            {lesson.eloRange}
          </bdi>
          <span className="badge">{toPersianDigits(lesson.estimatedMinutes)} دقیقه مطالعه</span>
        </div>

        <h1 style={{ margin: '0 0 0.7rem' }}>
          <RichText text={lesson.title} />
        </h1>

        <div className="lesson-meta-grid">
          <div className="card" style={{ padding: '0.75rem' }}>
            <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              هدف یادگیری
            </strong>
            <div style={{ fontSize: '0.94rem' }}>
              <RichText text={lesson.learningObjective} />
            </div>
          </div>

          <div className="card" style={{ padding: '0.75rem' }}>
            <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              بازه سطح ELO
            </strong>
            <div style={{ fontSize: '0.94rem' }}>
              {levelInfo?.labelFa}{' '}
              <bdi dir="ltr" className="ltr-token">
                {lesson.eloRange}
              </bdi>
            </div>
          </div>

          <div className="card" style={{ padding: '0.75rem' }}>
            <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              زمان تقریبی
            </strong>
            <div style={{ fontSize: '0.94rem' }}>{toPersianDigits(lesson.estimatedMinutes)} دقیقه</div>
          </div>

          <div className="card" style={{ padding: '0.75rem' }}>
            <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              منبع و مجوز
            </strong>
            <div style={{ fontSize: '0.9rem' }}>
              {lesson.source.origin} —{' '}
              <bdi dir="ltr" className="ltr-token">
                {lesson.source.license}
              </bdi>
            </div>
          </div>
        </div>

        <div className="alert" style={{ marginTop: '0.9rem' }}>
          <strong>پیش‌نیاز پیشنهادی: </strong>
          {prerequisites.length === 0
            ? 'این درس پیش‌نیاز ندارد.'
            : prerequisites.map((prereq, index) => (
              <span key={prereq.id}>
                {index > 0 ? '، ' : ''}
                <Link to={`/lesson/${prereq.id}`}><RichText text={prereq.title} /></Link>
              </span>
            ))}
        </div>
      </header>

      <section className="section-block card" aria-labelledby="lesson-intro-title">
        <h2 id="lesson-intro-title" className="section-title">
          آموزش ساده
        </h2>
        {lesson.intro.map((paragraph, index) => (
          <p key={index} style={{ marginBottom: index === lesson.intro.length - 1 ? 0 : '0.85rem' }}>
            <RichText text={paragraph} />
          </p>
        ))}
      </section>

      {lesson.examples.length > 0 && (
        <section className="section-block" aria-labelledby="lesson-examples-title">
          <h2 id="lesson-examples-title" className="section-title">
            مثال تعاملی گام‌به‌گام
          </h2>
          <div className="section-stack">
            {lesson.examples.map((example) => (
              <MoveViewer key={`${lesson.id}:${example.id}`} example={example} />
            ))}
          </div>
        </section>
      )}

      {lesson.exercises.length > 0 && (
        <section className="section-block" aria-labelledby="lesson-exercises-title">
          <h2 id="lesson-exercises-title" className="section-title">
            تمرین تعاملی
          </h2>
          <div className="section-stack">
            {lesson.exercises.map((exercise) => (
              <ExercisePanel
                key={exercise.id}
                exercise={exercise}
                solved={progress.solvedExercises.includes(exercise.id)}
                onSolved={(exerciseId) => setProgress(progressStore.markExerciseSolved(lesson, exerciseId))}
              />
            ))}
          </div>
        </section>
      )}

      {lesson.commonMistakes.length > 0 && (
        <section className="section-block card" aria-labelledby="lesson-mistakes-title">
          <h2 id="lesson-mistakes-title" className="section-title">
            اشتباه‌های رایج
          </h2>
          <ul style={{ margin: 0, paddingInlineStart: '1.35rem' }}>
            {lesson.commonMistakes.map((mistake, index) => (
              <li key={index} style={{ marginBottom: index === lesson.commonMistakes.length - 1 ? 0 : '0.5rem' }}>
                <RichText text={mistake} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {lesson.summary.length > 0 && (
        <section className="section-block card" aria-labelledby="lesson-summary-title">
          <h2 id="lesson-summary-title" className="section-title">
            جمع‌بندی کوتاه
          </h2>
          <ul style={{ margin: 0, paddingInlineStart: '1.35rem' }}>
            {lesson.summary.map((point, index) => (
              <li key={index} style={{ marginBottom: index === lesson.summary.length - 1 ? 0 : '0.45rem' }}>
                <RichText text={point} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav
        className="card"
        aria-label="ناوبری درس‌های ستون"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '0.6rem',
          alignItems: 'center'
        }}
      >
        <div>
          {prev ? (
            <Link to={`/lesson/${prev.id}`} className="btn">
              <span>→ درس قبلی: <RichText text={prev.title} /></span>
            </Link>
          ) : (
            <span className="badge">اولین درس این ستون</span>
          )}
        </div>

        <div>
          <div className="lesson-completion" role="status">
            {completed ? (
              <span className="badge badge-success">درس تکمیل شده است</span>
            ) : (
              <button type="button" className="btn"
                onClick={() => setProgress(progressStore.markLessonCompleted(lesson.id))}>
                تکمیل درس
              </button>
            )}
          </div>
          {next ? (
            <Link to={`/lesson/${next.id}`} className="btn btn-primary">
              <span>درس بعدی: <RichText text={next.title} /> ←</span>
            </Link>
          ) : (
            pillar && (
              <Link to={`/pillar/${pillar.id}`} className="btn btn-primary">
                بازگشت به فهرست {pillar.titleFa}
              </Link>
            )
          )}
        </div>
      </nav>
    </article>
  );
}
