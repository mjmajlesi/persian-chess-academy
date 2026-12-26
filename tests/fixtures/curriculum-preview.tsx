import { createRoot } from 'react-dom/client';
import { HashRouter, Link } from 'react-router-dom';
import { LessonContent } from '../../src/pages/LessonPage';
import { IMMEDIATE_MISTAKE, SAMPLE_OPENING } from './curriculum-sample';
import '../../src/index.css';

const preview = {
  ...SAMPLE_OPENING,
  openingBranches: [
    ...SAMPLE_OPENING.openingBranches!,
    {
      ...SAMPLE_OPENING.openingBranches![0], id: 'broken-branch', title: 'شاخهٔ خراب آزمایشی',
      moves: [{ san: 'c5' }, { san: 'Qa8#' }]
    }
  ],
  commonMistakes: [
    ...SAMPLE_OPENING.commonMistakes,
    { ...IMMEDIATE_MISTAKE, id: 'broken-fen', title: 'موقعیت خراب آزمایشی', fen: 'invalid' }
  ]
};

createRoot(document.getElementById('root')!).render(
  <HashRouter>
    <main className="site-main container">
      <Link to="/lesson/curriculum-sample?activity=practice-anchor">پیوند آزمایشی فعالیت</Link>
      <LessonContent lesson={preview} trackProgress={false} />
    </main>
  </HashRouter>
);
