import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PillarPage } from './pages/PillarPage';

function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="card">
      <h1 style={{ marginTop: 0 }}>{title}</h1>
      <p style={{ marginBottom: 0 }}>این صفحه در تسک بعدی تکمیل می‌شود.</p>
    </section>
  );
}

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/pillar/:pillarId" element={<PillarPage />} />
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
          <Route path="/glossary" element={<PlaceholderPage title="واژه‌نامه شطرنج" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
