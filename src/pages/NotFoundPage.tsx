import { Link } from 'react-router-dom';
import { PILLARS } from '../data/pillars';

export function NotFoundPage() {
  return (
    <section className="card">
      <h1 style={{ marginTop: 0 }}>صفحه پیدا نشد (۴۰۴)</h1>
      <p>
        آدرسی که باز کرده‌اید وجود ندارد یا جابه‌جا شده است. می‌توانید به صفحه اصلی برگردید یا یکی از چهار ستون آموزشی را انتخاب کنید.
      </p>
      <div className="filter-bar">
        <Link to="/" className="btn btn-primary">
          بازگشت به صفحه اصلی
        </Link>
        {PILLARS.map((pillar) => (
          <Link key={pillar.id} to={`/pillar/${pillar.id}`} className="btn">
            <span aria-hidden="true">{pillar.icon}</span>
            <span>{pillar.titleFa}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
