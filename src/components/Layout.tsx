import { useLayoutEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { PILLARS } from '../data/pillars';

export function Layout() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);
  const mainRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (changedPage && navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [pathname, navigationType]);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <NavLink to="/" className="brand" end>
            <span aria-hidden="true">♛</span>
            <span>آکادمی شطرنج فارسی</span>
          </NavLink>

          <nav className="nav-links" aria-label="منوی اصلی">
            {PILLARS.map((pillar) => (
              <NavLink
                key={pillar.id}
                to={`/pillar/${pillar.id}`}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {pillar.titleFa}
              </NavLink>
            ))}
            <NavLink
              to="/glossary"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              واژه‌نامه
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="site-main" ref={mainRef} tabIndex={-1}>
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p style={{ margin: 0 }}>
            آکادمی شطرنج فارسی — آموزش گام‌به‌گام، کاملاً رایگان و بدون نیاز به ثبت‌نام. پیشرفت شما فقط روی همین دستگاه ذخیره می‌شود.
          </p>
        </div>
      </footer>
    </div>
  );
}
