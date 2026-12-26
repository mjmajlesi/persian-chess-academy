import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getLessonById } from '../data/lessons';
import { LEVELS } from '../data/levels';
import { getPracticalActivityPath, PRACTICAL_SKILLS } from '../data/practical-skills';
import type { LevelId } from '../types/chess-content';

export function PracticalSkillsPage() {
  const [level, setLevel] = useState<LevelId>('beginner');

  return (
    <div>
      <header className="hero">
        <h1>مهارت بازی عملی</h1>
        <p>سطح خودت را انتخاب کن تا فعالیت‌های مربوط را در درس‌ها پیدا کنی.</p>
        <div className="filter-bar" role="group" aria-label="سطح مهارت بازی عملی">
          {LEVELS.map((item) => (
            <button type="button" className={`btn${level === item.id ? ' btn-active' : ''}`}
              key={item.id} aria-pressed={level === item.id} onClick={() => setLevel(item.id)}>
              {item.labelFa} <bdi className="ltr-token" dir="ltr">{item.eloRange}</bdi>
            </button>
          ))}
        </div>
      </header>
      <div className="section-stack">
        {PRACTICAL_SKILLS.map((skill) => {
          const entry = skill.levels[level];
          const path = entry.destination
            ? getPracticalActivityPath(entry.destination, getLessonById(entry.destination.lessonId))
            : null;
          return (
            <section key={skill.id} className="card">
              <h2 className="section-title">{skill.title}</h2>
              <p>{entry.task}</p>
              <p><strong>نشانهٔ موفقیت: </strong>{entry.successCue}</p>
              {path ? <Link className="btn" to={path}>رفتن به فعالیت {skill.title}</Link>
                : <span className="badge">در حال آماده‌سازی</span>}
            </section>
          );
        })}
      </div>
    </div>
  );
}
