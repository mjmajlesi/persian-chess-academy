import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { GlossaryPage } from './pages/GlossaryPage';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PillarPage } from './pages/PillarPage';
import { PracticalSkillsPage } from './pages/PracticalSkillsPage';

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/pillar/:pillarId" element={<PillarPage />} />
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/practical-skills" element={<PracticalSkillsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
