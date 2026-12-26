import { Link, useParams, useSearchParams } from 'react-router-dom';
import { RichText } from '../components/RichText';
import { getLessonsByPillar, getPrerequisiteLessons } from '../data/lessons';
import { getLevelById, LEVELS } from '../data/levels';
import { getPillarById } from '../data/pillars';
import { toPersianDigits } from '../lib/format';
import { getCompletionPercent, progressStore } from '../lib/progress';
import type { LevelId, PillarId } from '../types/chess-content';
import { NotFoundPage } from './NotFoundPage';

type LevelFilter = LevelId | 'all';

function parseLevelFilter(raw: string | null): LevelFilter {
  if (raw === 'beginner' || raw === 'intermediate' || raw === 'advanced') {
    return raw;
  }
  return 'all';
}

export function PillarPage() {
  const { pillarId } = useParams<{ pillarId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const pillar = pillarId ? getPillarById(pillarId as PillarId) : undefined;
  if (!pillar) {
    return <NotFoundPage />;
  }

  const selectedLevel = parseLevelFilter(searchParams.get('level'));
  const activeLevelInfo = selectedLevel === 'all' ? null : getLevelById(selectedLevel) ?? null;
  const { completedLessons } = progressStore.load();
  const pillarLessons = getLessonsByPillar(pillar.id);
  const lessons = selectedLevel === 'all' ? pillarLessons : pillarLessons.filter((lesson) => lesson.level === selectedLevel);
  const nearestLevel = lessons.length === 0 && activeLevelInfo
    ? [...LEVELS]
        .sort((a, b) => Math.abs(a.order - activeLevelInfo.order) - Math.abs(b.order - activeLevelInfo.order))
        .find((level) => pillarLessons.some((lesson) => lesson.level === level.id))
    : undefined;

  function handleLevelChange(nextLevel: LevelFilter) {
    const nextParams = new URLSearchParams(searchParams);
    if (nextLevel === 'all') {
      nextParams.delete('level');
    } else {
      nextParams.set('level', nextLevel);
    }
    setSearchParams(nextParams);
  }

  return (
    <div>
      <div style={{ marginBottom: '0.85rem' }}>
        <Link to="/" className="btn">
          ← بازگشت به صفحه اصلی
        </Link>
      </div>

      <section className="hero" style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
          <h1 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span aria-hidden="true">{pillar.icon}</span>
            <span>{pillar.titleFa}</span>
          </h1>
          <bdi dir="ltr" className="ltr-token">
            {pillar.titleEn}
          </bdi>
        </div>

        <p style={{ marginBottom: '1rem' }}>{pillar.description}</p>
        <p>پیشرفت در این ستون: <strong>{toPersianDigits(getCompletionPercent(pillarLessons, completedLessons))}٪</strong></p>

        <div className="filter-bar" role="group" aria-label="فیلتر سطح ریتینگ" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`btn${selectedLevel === 'all' ? ' btn-active' : ''}`}
            aria-pressed={selectedLevel === 'all'}
            onClick={() => handleLevelChange('all')}
          >
            همه سطوح
          </button>
          {LEVELS.map((level) => (
            <button
              key={level.id}
              type="button"
              className={`btn${selectedLevel === level.id ? ' btn-active' : ''}`}
              aria-pressed={selectedLevel === level.id}
              onClick={() => handleLevelChange(level.id)}
            >
              <span>{level.labelFa}</span>
              <bdi dir="ltr" className="ltr-token">
                {level.eloRange}
              </bdi>
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="pillar-lessons-title">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '0.85rem'
          }}
        >
          <h2 id="pillar-lessons-title" className="section-title" style={{ margin: 0 }}>
            مسیر یادگیری {pillar.titleFa}
          </h2>
          <span className="badge">
            {lessons.length > 0 ? `${toPersianDigits(lessons.length)} درس` : '۰ درس'}
          </span>
        </div>

        {lessons.length === 0 ? (
          <div className="card">
            <h3 style={{ marginTop: 0 }}>به‌زودی</h3>
            <p style={{ marginBottom: nearestLevel ? '0.9rem' : 0 }}>
              {activeLevelInfo ? (
                <>
                  در حال حاضر برای سطح <strong>{activeLevelInfo.labelFa}</strong>{' '}
                  <bdi dir="ltr" className="ltr-token">
                    {activeLevelInfo.eloRange}
                  </bdi>{' '}
                  در ستون {pillar.titleFa} درسی منتشر نشده است.
                </>
              ) : (
                <>درس‌های ستون {pillar.titleFa} به‌زودی تألیف، اعتبارسنجی و در همین صفحه منتشر می‌شوند.</>
              )}
            </p>
            {nearestLevel && (
              <button
                type="button"
                className="btn"
                onClick={() => handleLevelChange(nearestLevel.id)}
              >
                <span>مشاهده درس‌های سطح {nearestLevel.labelFa}</span>
                <bdi dir="ltr" className="ltr-token">{nearestLevel.eloRange}</bdi>
              </button>
            )}
          </div>
        ) : (
          <div className="grid-cards">
            {lessons.map((lesson) => {
              const levelInfo = getLevelById(lesson.level);
              const prerequisites = getPrerequisiteLessons(lesson);

              return (
                <article
                  key={lesson.id}
                  className="card"
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.45rem',
                      flexWrap: 'wrap'
                    }}
                  >
                    <span className="badge">درس {toPersianDigits(lesson.order)}</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {completedLessons.includes(lesson.id) && <span className="badge badge-success">تکمیل‌شده</span>}
                      {levelInfo && <span className="badge badge-accent">{levelInfo.labelFa}</span>}
                      <bdi dir="ltr" className="ltr-token">
                        {lesson.eloRange}
                      </bdi>
                      <span className="badge">{toPersianDigits(lesson.estimatedMinutes)} دقیقه</span>
                    </div>
                  </div>

                  <h3 style={{ margin: 0 }}>
                    <RichText text={lesson.title} />
                  </h3>
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                    <RichText text={lesson.learningObjective} />
                  </p>

                  {prerequisites.length > 0 && (
                    <div style={{ fontSize: '0.92rem' }}>
                      <strong>پیش‌نیازها: </strong>
                      {prerequisites.map((prereq, index) => (
                        <span key={prereq.id}>
                          {index > 0 ? '، ' : ''}
                          <Link to={`/lesson/${prereq.id}`}><RichText text={prereq.title} /></Link>
                        </span>
                      ))}
                    </div>
                  )}

                  <div style={{ marginTop: 'auto', paddingTop: '0.25rem' }}>
                    <Link to={`/lesson/${lesson.id}`} className="btn btn-primary">
                      شروع مطالعه درس
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
