import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_LESSONS, getLessonById, getLessonsByPillar } from '../data/lessons';
import { LEVELS } from '../data/levels';
import { PILLARS } from '../data/pillars';
import { toPersianDigits } from '../lib/format';
import { getCompletionPercent, progressStore } from '../lib/progress';
import type { Lesson, LevelId, PillarId } from '../types/chess-content';

type LevelFilter = LevelId | 'all';

const PILLAR_ORDER = new Map<PillarId, number>(PILLARS.map((pillar, index) => [pillar.id, index]));

function pickDeterministicQuickStart(level: LevelFilter): Lesson | undefined {
  const candidates =
    level === 'all' ? [...ALL_LESSONS] : ALL_LESSONS.filter((lesson) => lesson.level === level);
  candidates.sort((a, b) => {
    const pillarDiff = (PILLAR_ORDER.get(a.pillarId) ?? 99) - (PILLAR_ORDER.get(b.pillarId) ?? 99);
    if (pillarDiff !== 0) return pillarDiff;
    if (a.order !== b.order) return a.order - b.order;
    return a.id.localeCompare(b.id);
  });
  return candidates[0];
}

function buildPillarPath(pillarId: PillarId, level: LevelFilter): string {
  return level === 'all' ? `/pillar/${pillarId}` : `/pillar/${pillarId}?level=${level}`;
}

export function HomePage() {
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>('all');
  const [progress, setProgress] = useState(progressStore.load);
  const [progressReset, setProgressReset] = useState(false);
  const lastLesson = progress.lastLessonId ? getLessonById(progress.lastLessonId) : undefined;
  const hasProgress = Boolean(progress.lastLessonId || progress.completedLessons.length || progress.solvedExercises.length);

  function resetProgress() {
    if (window.confirm('کل پیشرفت یادگیری روی این دستگاه پاک شود؟')) {
      setProgress(progressStore.reset());
      setProgressReset(true);
    }
  }

  const activeLevelInfo =
    selectedLevel === 'all' ? null : LEVELS.find((level) => level.id === selectedLevel) ?? null;

  const filteredLessonsCount =
    selectedLevel === 'all'
      ? ALL_LESSONS.length
      : ALL_LESSONS.filter((lesson) => lesson.level === selectedLevel).length;

  const firstLesson = pickDeterministicQuickStart(selectedLevel);

  const quickStartHref = firstLesson
    ? `/lesson/${firstLesson.id}`
    : buildPillarPath(PILLARS[0].id, selectedLevel);

  return (
    <div>
      <section className="hero">
        <h1>شطرنج را ساده، منظم و رایگان یاد بگیر</h1>
        <p>
          آکادمی شطرنج فارسی یک مسیر آموزشی راست‌به‌چپ حول چهار ستون اصلی و سه سطح{' '}
          <bdi dir="ltr" className="ltr-token">
            ELO
          </bdi>{' '}
          است. همه‌چیز بدون ثبت‌نام و بدون هزینه در دسترس است.
        </p>

        <div className="filter-bar" role="group" aria-label="انتخاب سطح ریتینگ">
          <button
            type="button"
            className={`btn${selectedLevel === 'all' ? ' btn-active' : ''}`}
            aria-pressed={selectedLevel === 'all'}
            onClick={() => setSelectedLevel('all')}
          >
            همه سطوح
          </button>
          {LEVELS.map((level) => (
            <button
              key={level.id}
              type="button"
              className={`btn${selectedLevel === level.id ? ' btn-active' : ''}`}
              aria-pressed={selectedLevel === level.id}
              onClick={() => setSelectedLevel(level.id)}
            >
              <span>{level.labelFa}</span>
              <bdi dir="ltr" className="ltr-token">
                {level.eloRange}
              </bdi>
            </button>
          ))}
        </div>

        <p style={{ marginBottom: '0.9rem', fontSize: '0.95rem' }}>
          {activeLevelInfo ? (
            <>
              سطح انتخاب‌شده: <strong>{activeLevelInfo.labelFa}</strong>{' '}
              <bdi dir="ltr" className="ltr-token">
                {activeLevelInfo.eloRange}
              </bdi>{' '}
              — {activeLevelInfo.description}
            </>
          ) : (
            'با انتخاب سطح، هنگام ورود به هر ستون فیلتر همان سطح برایت فعال می‌شود.'
          )}
        </p>

        <div className="filter-bar" style={{ marginBottom: 0 }}>
          {lastLesson && <Link to={`/lesson/${lastLesson.id}`} className="btn btn-primary">ادامه یادگیری</Link>}
          <Link to={quickStartHref} className={lastLesson ? 'btn' : 'btn btn-primary'}>
            {firstLesson ? 'شروع سریع یادگیری' : 'مشاهده ستون گشایش‌ها'}
          </Link>
          <Link to="/glossary" className="btn">
            مرور واژه‌نامه
          </Link>
          <Link to="/practical-skills" className="btn">
            مهارت بازی عملی
          </Link>
        </div>
      </section>

      <section className="section-block" aria-labelledby="quick-start-title">
        <div className="card">
          <h2 id="quick-start-title" className="section-title" style={{ marginBottom: '0.5rem' }}>
            مسیر شروع سریع (بدون ثبت‌نام)
          </h2>
          {filteredLessonsCount > 0 ? (
            <p style={{ margin: 0 }}>
              در حال حاضر <strong>{toPersianDigits(filteredLessonsCount)}</strong> درس{' '}
              {activeLevelInfo ? `در سطح ${activeLevelInfo.labelFa} ` : ''}منتشر شده است. کافی است یکی از
              چهار ستون زیر را باز کنی و از اولین درس شروع کنی.
            </p>
          ) : (
            <p style={{ margin: 0 }}>
              در حال حاضر <strong>۰ درس</strong>{' '}
              {activeLevelInfo ? `برای سطح ${activeLevelInfo.labelFa} ` : ''}منتشر شده است؛ درس‌های هر
              چهار ستون به‌تدریج اضافه و بازبینی می‌شوند. همین حالا می‌توانی ساختار ستون‌ها را ببینی و
              فیلتر سطح را امتحان کنی.
            </p>
          )}
        </div>
      </section>

      <section className="section-block" aria-labelledby="pillars-title">
        <h2 id="pillars-title" className="section-title">
          چهار ستون اصلی آموزش
        </h2>
        <div className="grid-cards">
          {PILLARS.map((pillar) => {
            const pillarLessons = getLessonsByPillar(pillar.id);
            const countInLevel = pillarLessons.filter((lesson) => lesson.level === selectedLevel).length;
            const totalInPillar = pillarLessons.length;
            const completion = getCompletionPercent(pillarLessons, progress.completedLessons);

            return (
              <article key={pillar.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <span aria-hidden="true" style={{ fontSize: '1.35rem' }}>
                      {pillar.icon}
                    </span>
                    <span>{pillar.titleFa}</span>
                  </h3>
                  <bdi dir="ltr" className="ltr-token">
                    {pillar.titleEn}
                  </bdi>
                </div>

                <div>
                  <span className="badge">پیشرفت: {toPersianDigits(completion)}٪</span>
                  <div className="progress-track" role="progressbar"
                    aria-label={`پیشرفت ${pillar.titleFa}`} aria-valuenow={completion}>
                    <div className="progress-fill" style={{ width: `${completion}%` }} />
                  </div>
                </div>

                <p style={{ margin: 0, color: 'var(--text-muted)' }}>{pillar.description}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                  <span className="badge">
                    {selectedLevel === 'all'
                      ? totalInPillar > 0
                        ? `${toPersianDigits(totalInPillar)} درس`
                        : '۰ درس (به‌زودی)'
                      : countInLevel > 0
                        ? `${toPersianDigits(countInLevel)} درس در این سطح`
                        : '۰ درس در این سطح'}
                  </span>
                  {activeLevelInfo && (
                    <span className="badge badge-accent">
                      <bdi dir="ltr" className="ltr-token" style={{ border: 'none', background: 'transparent', padding: 0 }}>
                        {activeLevelInfo.eloRange}
                      </bdi>
                    </span>
                  )}
                </div>

                <div style={{ marginTop: 'auto' }}>
                  <Link to={buildPillarPath(pillar.id, selectedLevel)} className="btn">
                    ورود به {pillar.titleFa}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <div className="filter-bar" style={{ marginTop: '1rem', marginBottom: 0 }}>
          <button type="button" className="btn btn-danger" disabled={!hasProgress} onClick={resetProgress}>
            بازنشانی پیشرفت
          </button>
        </div>
        <div role="status">
          {progressReset && <p className="alert" style={{ marginBottom: 0 }}>پیشرفت یادگیری بازنشانی شد.</p>}
        </div>
      </section>
    </div>
  );
}
