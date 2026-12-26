import { DEFAULT_POSITION } from 'chess.js';
import type { Lesson, PositionalMistake } from '../../src/types/chess-content';
import { PUBLISHED_PROGRESS_LESSON } from './published-lessons';

export const IMMEDIATE_MISTAKE: PositionalMistake = {
  id: 'immediate-mistake',
  title: 'اشتباه آزمایشی با نتیجهٔ فوری',
  kind: 'position',
  explanation: 'نمونهٔ ساختگی برای بررسی نمایش پات.',
  fen: '7k/5K2/8/6Q1/8/8/8/8 w - - 0 1',
  orientation: 'white',
  moves: [{ san: 'Qg6', note: 'پات بلافاصله پس از حرکت.' }],
  mistakePly: 1,
  immediateResult: 'stalemate'
};

export const REPLIED_MISTAKE: PositionalMistake = {
  id: 'replied-mistake',
  title: 'اشتباه آزمایشی با پاسخ حریف',
  kind: 'position',
  explanation: 'نمونهٔ ساختگی برای بررسی گام پاسخ.',
  fen: '3rk3/8/8/8/8/8/8/3QK3 w - - 0 1',
  orientation: 'black',
  moves: [
    { san: 'Qd2', note: 'حرکت اشتباه در دادهٔ آزمایشی.' },
    { san: 'Rxd2', note: 'پاسخ حریف در دادهٔ آزمایشی.' }
  ],
  mistakePly: 1
};

export const SAMPLE_OPENING: Lesson = {
  ...PUBLISHED_PROGRESS_LESSON,
  id: 'curriculum-sample',
  title: 'پیش‌نمایش فنی (محتوای ساختگی)',
  intro: ['این داده فقط برای آزمون زیرساخت است.'],
  summary: ['پایان دادهٔ آزمایشی.'],
  openingOverview: {
    idea: 'ایدهٔ آزمایشی.',
    pawnStructure: 'ساختار آزمایشی.',
    whitePlan: 'طرح آزمایشی سفید.',
    blackPlan: 'طرح آزمایشی سیاه.',
    keySquares: 'خانهٔ آزمایشی `d4`.',
    keyFiles: 'ستون آزمایشی `d`.',
    outOfBook: 'روش آزمایشی بررسی تغییر موقعیت.'
  },
  examples: [{
    id: 'main-line',
    title: 'خط اصلی آزمایشی',
    fen: DEFAULT_POSITION,
    orientation: 'white',
    moves: [{ san: 'e4' }, { san: 'e5' }, { san: 'Nf3' }, { san: 'Nc6' }]
  }],
  openingBranches: [
    {
      id: 'branch-one', title: 'شاخهٔ آزمایشی اول', decisionPly: 1,
      moves: [{ san: 'c5' }, { san: 'Nf3', note: 'گام دوم شاخهٔ اول.' }],
      rationale: 'دلیل آزمایشی اول.', nextPlan: 'طرح آزمایشی اول.'
    },
    {
      id: 'branch-two', title: 'شاخهٔ آزمایشی دوم', decisionPly: 1,
      moves: [{ san: 'e6' }, { san: 'd4' }],
      rationale: 'دلیل آزمایشی دوم.', nextPlan: 'طرح آزمایشی دوم.'
    },
    {
      id: 'branch-three', title: 'شاخهٔ آزمایشی سوم', decisionPly: 3,
      moves: [{ san: 'Nf6' }, { san: 'Nc3' }],
      rationale: 'دلیل آزمایشی سوم.', nextPlan: 'طرح آزمایشی سوم.', orientation: 'black'
    }
  ],
  commonMistakes: [
    IMMEDIATE_MISTAKE,
    REPLIED_MISTAKE,
    { id: 'concept', kind: 'conceptual', title: 'مورد مفهومی آزمایشی', explanation: 'متن آزمون.', withoutBoardReason: 'به موقعیت مشخص وابسته نیست.' }
  ],
  exercises: [
    {
      ...PUBLISHED_PROGRESS_LESSON.exercises[0], id: 'branch-practice', branchId: 'branch-one',
      fen: 'rnbqkb1r/pp1ppppp/5n2/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      solutions: ['Nc3']
    },
    {
      ...PUBLISHED_PROGRESS_LESSON.exercises[0], id: 'second-practice',
      fen: '4k3/8/8/8/8/8/3P4/4K3 w - - 0 1', solutions: ['d4']
    },
    {
      ...PUBLISHED_PROGRESS_LESSON.exercises[0], id: 'third-practice',
      fen: '4k3/8/8/8/8/8/2P5/4K3 w - - 0 1', solutions: ['c4']
    }
  ],
  activities: [{ id: 'practice-anchor', title: 'فعالیت آزمایشی', instruction: 'مقصد آزمایشی پیمایش.' }],
  coverage: [
    { topicId: 'synthetic-line', activityId: 'branch-one', ply: 2 },
    { topicId: 'synthetic-transfer', activityId: 'branch-practice' }
  ]
};
