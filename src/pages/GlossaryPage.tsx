import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { RichText } from '../components/RichText';
import { GLOSSARY, NOTATION_GUIDE } from '../data/glossary';
import { getLessonById } from '../data/lessons';
import { toPersianDigits } from '../lib/format';

function normalizeSearch(text: string): string {
  return text.toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\p{M}\s\u200c\u200d]/gu, '');
}

export function GlossaryPage() {
  const [query, setQuery] = useState('');
  const searchInput = useRef<HTMLInputElement>(null);
  const search = normalizeSearch(query);
  const terms = GLOSSARY.filter((term) =>
    [term.termFa, term.termEn, term.notationExample ?? ''].some((text) => normalizeSearch(text).includes(search))
  );

  return (
    <div>
      <section className="hero">
        <h1>واژه‌نامه شطرنج</h1>
        <p>معنی اصطلاحات شطرنج را پیدا کن و با نمونه‌های کوتاه، خواندن حرکت‌ها را یاد بگیر.</p>
        <label className="search-label" htmlFor="glossary-search">جستجوی فارسی یا انگلیسی</label>
        <input id="glossary-search" ref={searchInput} className="input-search" type="search" dir="auto"
          value={query} onChange={(event) => setQuery(event.target.value)} />
      </section>

      <section className="section-block" aria-labelledby="glossary-terms-title">
        <h2 className="section-title" id="glossary-terms-title">اصطلاحات</h2>
        <p role="status">
          {terms.length > 0
            ? `${toPersianDigits(terms.length)} اصطلاح`
            : 'اصطلاحی پیدا نشد. با املای دیگری یا معادل انگلیسی آن امتحان کن.'}
        </p>
        {terms.length === 0 && (
          <button type="button" className="btn" onClick={() => {
            setQuery('');
            searchInput.current?.focus();
          }}>
            نمایش همهٔ اصطلاحات
          </button>
        )}
        <div className="grid-cards">
          {terms.map((term) => {
            const lesson = term.relatedLessonId ? getLessonById(term.relatedLessonId) : undefined;
            return (
              <article className="card glossary-term" key={term.id} id={term.id}>
                <h3>{term.termFa} <bdi dir="ltr" className="ltr-token">{term.termEn}</bdi></h3>
                <p><RichText text={term.definition} /></p>
                {term.notationExample && (
                  <p>نمونه: <bdi dir="ltr" className="ltr-token">{term.notationExample}</bdi></p>
                )}
                {lesson && (
                  <Link to={`/lesson/${lesson.id}`}>درس مرتبط: <RichText text={lesson.title} /></Link>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-block card" aria-labelledby="notation-title">
        <h2 className="section-title" id="notation-title">راهنمای کوتاه نمادگذاری</h2>
        <ul className="notation-list">
          {NOTATION_GUIDE.map(({ notation, description }) => (
            <li key={notation}>
              <bdi dir="ltr" className="ltr-token">{notation}</bdi>{' '}
              <RichText text={description} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
