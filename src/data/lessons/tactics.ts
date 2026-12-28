import type { Lesson } from '../../types/chess-content';

const ACADEMY_SOURCE = {
  origin: 'تألیف اختصاصی آکادمی شطرنج فارسی',
  license: 'CC BY-SA 4.0'
};

export const TACTICS_LESSONS: Lesson[] = [
  // T01 (Legacy - beginner, order 1)
  {
    id: 'tactics-fork',
    title: 'چنگال (`Fork`) — حمله هم‌زمان به دو هدف',
    pillarId: 'tactics',
    level: 'beginner',
    eloRange: '400–799',
    order: 1,
    estimatedMinutes: 6,
    prerequisites: [],
    learningObjective:
      'بتوانی حرکت چنگال (Fork) به‌ویژه با اسب و پیاده را تشخیص بدهی و پیش از اجرا، امن بودن خانه مقصد و جدی‌ترین دفاع حریف را بررسی کنی.',
    intro: [
      'چنگال (Fork) یعنی با یک مهره هم‌زمان به دو هدف ارزشمند حمله کنی. اگر حریف نتواند هر دو تهدید را با یک حرکت خنثی کند یا با کیش متقابل بازی را برگرداند، معمولاً یکی از هدف‌ها را از دست می‌دهد.',
      'اسب به خاطر حرکت L-شکل زیاد چنگال می‌زند، اما پیاده، فیل، رخ و وزیر هم می‌توانند چنگال‌های مؤثر بسازند. پیش از زدن چنگال همیشه سه چیز را بسنج: آیا خانه مقصد دفاع دارد؟ آیا حریف کیش یا ضدحمله قوی‌تر دارد؟ و آیا مهره تو پس از گرفتن هدف راه برگشت دارد؟'
    ],
    examples: [
      {
        id: 'tactics-fork-ex-1',
        title: 'چنگال کلاسیک اسب به شاه و رخ',
        fen: 'r3k3/1p3ppp/p7/PN6/8/8/PPP2PPP/4K3 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Nc7+', note: 'اسب به c7 می‌پرد و هم‌زمان به شاه e8 کیش می‌دهد و به رخ a8 حمله می‌کند.' },
          { san: 'Kd7', note: 'سیاه جز حرکت شاه دفاعی ندارد. نزدیک شدن به اسب جلوی گرفتن رخ را نمی‌گیرد.' },
          { san: 'Nxa8', note: 'سفید رخ را می‌گیرد. پیش از حساب کردن برد مادی، خروج اسب از گوشه را هم بررسی کن.' },
          { san: 'Kc8', note: 'شاه سیاه نزدیک می‌شود و می‌خواهد در نوبت‌های بعد اسب را بگیرد.' },
          { san: 'Nb6+', note: 'اسب با کیش بیرون می‌آید؛ پیادهٔ سفید a5 از b6 دفاع می‌کند و پیادهٔ سیاه a6 به آن خانه دسترسی ندارد.' }
        ]
      },
      {
        id: 'tactics-fork-ex-2',
        title: 'چنگال پیاده با پشتیبانی پیاده کناری',
        fen: '4k3/8/8/2n1b3/8/2P5/3PK3/8 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'd4', note: 'پیاده سفید با حمایت پیاده c3 به d4 می‌رود و هم‌زمان به اسب c5 و فیل e5 حمله می‌کند.' },
          { san: 'Bxd4', note: 'اگر سیاه با فیل پیاده را بزند تا دو مهره را با هم از دست ندهد، سفید با پیاده پس می‌گیرد.' },
          { san: 'cxd4', note: 'پس از پس‌گرفتن، سفید فیل را در برابر یک پیاده برده و هنوز به اسب c5 حمله می‌کند. این سودِ ترکیب است؛ سفید از ابتدا مهره‌های کمتری داشت.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'tactics-fork-quiz-1',
        prompt: 'در این موقعیت نوبت سفید است. با یک حرکت اسب، هم‌زمان به شاه سیاه در e8 و رخ در a8 چنگال بزن.',
        fen: 'r3k3/1p3ppp/8/2PN4/p7/8/PPP2PPP/4K3 w - - 0 1',
        orientation: 'white',
        solutions: ['Nc7+'],
        hint: 'خانه‌ای را پیدا کن که از آن‌جا اسب با کیش به e8، رخ a8 را هم تهدید کند.',
        wrongFeedback: 'این حرکت حمله هم‌زمان به شاه و رخ ایجاد نمی‌کند. خانه‌های در دسترس اسب d5 را چک کن.',
        explanation: 'با Nc7+ تنها پاسخ‌ها Kd7، Kd8، Ke7 و Kf8 هستند. در هر چهار شاخه Nxa8 رخ را می‌گیرد. حتی پس از Kc6، خانهٔ b6 با پیادهٔ سفید c5 حمایت می‌شود و اسب راه خروج دارد.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-fork-quiz-2',
        prompt: 'دو مهره سبک سیاه روی عرض پنجم قرار دارند. کدام حرکت پیاده‌ای سفید یک چنگال پشتیبانی‌شده می‌سازد؟',
        fen: '4k3/8/8/3b1n2/8/5P2/4P3/4K3 w - - 0 1',
        orientation: 'white',
        solutions: ['e4'],
        hint: 'پیاده e را دو خانه جلو ببر و ببین آیا پیاده f3 از آن دفاع می‌کند.',
        wrongFeedback: 'به عرض پنجم نگاه کن: فیل d5 و اسب f5 هر دو با یک پیشروی پیاده زیر ضرب می‌روند.',
        explanation: 'e4 با پشتیبانی f3 به هر دو مهره حمله می‌کند. بعد از Bxe4 fxe4، سفید فیل را در برابر پیاده می‌گیرد. در برابر Ne3 exd5 Nxd5 هم فیل در برابر یک پیاده از دست می‌رود. این سودِ ترکیب است؛ سفید از ابتدا دو مهرهٔ سبک عقب بود.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-fork-quiz-3',
        prompt: 'فیل a5 خانهٔ c7 را می‌پوشاند. با کدام پرش امن اسب هم کیش می‌دهی و هم پیادهٔ b7 را هدف می‌گیری؟',
        fen: '4k3/1p3ppp/8/bN6/8/8/PPP2PPP/5K2 w - - 0 1',
        orientation: 'white',
        solutions: ['Nd6+'],
        hint: 'قطر a5–b6–c7 را نگاه کن و مقصد دیگر اسب برای کیش را بسنج.',
        wrongFeedback: 'اگر Nc7+ بزنی، Bxc7 اسب را می‌گیرد. مقصدی خارج از قطر فیل پیدا کن.',
        explanation: 'بعد از Nd6+ هیچ مهره‌ای نمی‌تواند اسب را بگیرد. سیاه باید شاه را حرکت دهد و سفید می‌تواند Nxb7 بزند. در صفحه‌ای با وزیر روی d8، همین پرش ممکن بود به Qxd6 بخورد.',
        source: ACADEMY_SOURCE
      }
    ],
    commonMistakes: [
      {
        kind: 'position',
        id: 'tactics-fork-mistake-1',
        title: 'پریدن به خانه چنگال بدون بررسی دفاع فیل حریف',
        fen: 'r3k3/1p3ppp/3b4/3N4/8/8/PPP2PPP/4K3 w - - 0 1',
        orientation: 'white',
        mistakePly: 1,
        explanation: 'قبل از زدن چنگال با اسب، حتماً بررسی کن آیا اسب، فیل، رخ یا پیاده حریف خانه مقصد را کنترل می‌کند یا نه.',
        moves: [
          { san: 'Nc7+', note: 'اشتباه: سفید به خیال چنگال شاه و رخ می‌پرد اما فیل d6 را نمی‌بیند.' },
          { san: 'Bxc7', note: 'فیل سیاه اسب سفید را رایگان می‌گیرد و سفید یک مهره کامل عقب می‌افتد.' }
        ]
      }
    ],
    activities: [
      {
        id: 'tactics-fork-act-calc',
        title: 'چک‌لیست سه‌گانه پیش از زدن چنگال',
        instruction: 'پیش از اجرای هر چنگال روی سه پرسش مکث کن: ۱) آیا خانه مقصد دفاع دارد؟ ۲) آیا حریف کیش متقابل دارد؟ ۳) آیا مهره من پس از گرفتن هدف راه برگشت دارد؟'
      }
    ],
    coverage: [
      { topicId: 'fork-classic', activityId: 'tactics-fork-ex-1' },
      { topicId: 'fork-classic', activityId: 'tactics-fork-quiz-1' },
      { topicId: 'fork-pawn-and-other', activityId: 'tactics-fork-ex-2' },
      { topicId: 'fork-pawn-and-other', activityId: 'tactics-fork-quiz-2' },
      { topicId: 'fork-safety-check', activityId: 'tactics-fork-quiz-3' },
    ],
    summary: [
      'چنگال یعنی حمله هم‌زمان با یک مهره به دو هدف ارزشمند.',
      'همیشه امنیت خانه مقصد و نبود دفاع حریف را پیش از حرکت چک کن.',
      'چنگال پیاده با پشتیبانی پیاده کناری یکی از مطمئن‌ترین ابزارهای تاکتیکی است.'
    ],
    source: ACADEMY_SOURCE
  },

  // T02 (New - beginner, order 2)
  {
    id: 'tactics-skewer-and-trapped',
    title: 'حملهٔ دوگانه، سیخ‌کوب و مهرهٔ گرفتار',
    pillarId: 'tactics',
    level: 'beginner',
    eloRange: '400–799',
    order: 2,
    estimatedMinutes: 6,
    prerequisites: ['tactics-fork'],
    learningObjective:
      'بتوانی حملهٔ دوگانه، سیخ‌کوب (Skewer) و مهرهٔ گرفتار (Trapped Piece) را از هم تشخیص بدهی و پیش از شکار مهره، همه خانه‌های فرارش را بشماری.',
    intro: [
      'سیخ‌کوب (Skewer) برعکس میخ‌کوب است: مهره خطی تو به یک مهره ارزشمندتر (مثل شاه یا وزیر) حمله می‌کند و پشت سرش مهره کم‌ارزش‌تری قرار دارد. وقتی مهره جلویی ناچار به فرار می‌شود، مهره پشتی بی‌دفاع می‌ماند.',
      'مهره گرفتار (Trapped Piece) مهره‌ای است که در گوشه صفحه یا میان پیاده‌های حریف گیر افتاده و تمام خانه‌های فرارش یا اشغال است یا توسط حریف کنترل می‌شود. پیش از حمله به مهره گرفتار، تمام راه‌های نجات و کیش‌های متقابل آن را بررسی کن.'
    ],
    examples: [
      {
        id: 'tactics-skewer-ex-1',
        title: 'سیخ‌کوب افقی رخ به شاه و رخ سیاه',
        fen: '8/8/8/4k2r/8/8/8/R3K3 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Ra5+', note: 'رخ سفید به a5 می‌رود و از سمت چپ به شاه سیاه در e5 کیش می‌دهد، در حالی که رخ سیاه در h5 پشت سر شاه قرار دارد.' },
          { san: 'Kf4', note: 'یکی از شش حرکت قانونی شاه است؛ هیچ مهره‌ای نمی‌تواند جلوی کیش را بگیرد یا رخ a5 را بزند.' },
          { san: 'Rxh5', note: 'پس از کنار رفتن شاه، سفید رخ پشتی سیاه را می‌گیرد و موقعیت برنده رخ در برابر شاه به‌دست می‌آورد.' }
        ]
      },
      {
        id: 'tactics-skewer-ex-2',
        title: 'به دام انداختن فیل سیاه در گوشه صفحه',
        fen: '4k3/ppp2ppp/8/8/8/6P1/PP3P1b/R3K1R1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Rh1', note: 'رخ سفید به h1 می‌رود و به فیل سیاه در h2 حمله می‌کند.' },
          { san: 'Bxg3', note: 'اگر فیل برای فرار پیاده g3 را بزند، سفید با پیاده f2 آن را می‌گیرد.' },
          { san: 'fxg3', note: 'سفید فیل را در برابر یک پیاده می‌برد. اگر فیل به g1 برود، Rxg1 آن را می‌گیرد؛ اگر سر جایش بماند، Rxh2.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'tactics-skewer-quiz-1',
        prompt: 'در این موقعیت نوبت سفید است. با یک حرکت رخ، شاه سیاه را به رخ پشت سرش روی عرض هشتم سیخ‌کوب کن.',
        fen: 'r3k3/8/8/8/8/8/8/4K2R w - - 0 1',
        orientation: 'white',
        solutions: ['Rh8+'],
        hint: 'رخی را که در h1 است به عرض هشتم ببر تا با کیش به شاه، رخ a8 را هدف بگیرد.',
        wrongFeedback: 'به عرض هشتم نگاه کن: شاه و رخ سیاه هر دو روی یک عرض قرار دارند.',
        explanation: 'با Rh8+ سفید به شاه سیاه کیش می‌دهد و رخ a8 پشت سرش روی همان عرض قرار دارد. در برابر هر حرکت قانونی شاه، سفید رخ سیاه را رایگان می‌گیرد.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-skewer-quiz-2',
        prompt: 'وزیر سفید در d4 می‌تواند حمله دوگانه بسازد. کدام حرکت هم به شاه سیاه کیش می‌دهد و هم رخ بی‌دفاع a8 را هدف می‌گیرد؟',
        fen: 'r3k3/p1p2ppp/8/8/3Q4/8/PPP2PPP/4K3 w - - 0 1',
        orientation: 'white',
        solutions: ['Qe4+'],
        hint: 'وزیر را از d4 به ستون e ببر تا هم روی شاه e8 کیش بدهد و هم روی قطر a8–h1 به رخ a8 دید داشته باشد.',
        wrongFeedback: 'خانه‌ای را انتخاب کن که هم‌زمان روی ستون شاه e8 و قطر رخ a8 قرار دارد.',
        explanation: 'با Qe4+ سیاه فقط Kd7، Kd8 یا Kf8 دارد. در هر سه حالت وزیر رخ a8 را می‌گیرد؛ در شاخهٔ Kd7، گرفتن روی a8 کیش نیست.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-skewer-quiz-3',
        prompt: 'فیل سیاه در g2 به دو پیادهٔ محافظت‌شده دسترسی دارد. با کدام حرکت رخ هم به فیل حمله می‌کنی و هم هر دو فرارش روی ردیف اول را می‌بندی؟',
        fen: '4k3/8/8/8/8/5P1P/4PNb1/4K2R w - - 0 1',
        orientation: 'white',
        solutions: ['Rg1'],
        hint: 'رخ سفید را به ستون g بیاور تا مستقیماً به فیل g2 حمله کند.',
        wrongFeedback: 'رخ باید هم g2 را بزند و هم بتواند روی f1 و h1 بگیرد.',
        explanation: 'پس از Rg1، رخ روی f1 یا h1 فیل را می‌گیرد. در برابر Bxf3، پاسخ exf3 و در برابر Bxh3، پاسخ Nxh3 است. اگر سیاه فقط شاه را حرکت دهد، Rxg2 فیل را می‌گیرد.',
        source: ACADEMY_SOURCE
      }
    ],
    commonMistakes: [
      {
        kind: 'position',
        id: 'tactics-skewer-mistake-1',
        title: 'حمله شتاب‌زده به فیل بی‌دفاع بدون بررسی خانه‌های فرار',
        fen: '4k3/8/8/8/2b5/8/PP3PPP/R3K3 w - - 0 1',
        orientation: 'white',
        mistakePly: 1,
        explanation: 'همیشه پیش از تلاش برای به دام انداختن یک مهره، خانه‌های فرار آن روی قطر یا عرض را تا انتها چک کن.',
        moves: [
          { san: 'Rc1', note: 'اشتباه: سفید به خیال گیر انداختن فیل حمله می‌کند اما فیل روی قطر آزاد است.' },
          { san: 'Bxa2', note: 'فیل نه‌تنها فرار می‌کند، بلکه پیاده a2 سفید را هم رایگان می‌زند.' }
        ]
      }
    ],
    coverage: [
      { topicId: 'skewer-pattern', activityId: 'tactics-skewer-ex-1' },
      { topicId: 'skewer-pattern', activityId: 'tactics-skewer-quiz-1' },
      { topicId: 'double-attack', activityId: 'tactics-skewer-quiz-2' },
      { topicId: 'trapped-piece', activityId: 'tactics-skewer-ex-2' },
      { topicId: 'trapped-piece', activityId: 'tactics-skewer-quiz-3' },
    ],
    summary: [
      'در سیخ‌کوب مهره ارزشمندتر جلوتر است و پس از فرار آن، مهره پشتی از دست می‌رود.',
      'حمله دوگانه فقط با اسب نیست؛ وزیر، رخ و فیل هم می‌توانند دو تهدید هم‌زمان بسازند.',
      'پیش از شکار مهره گرفتار، همه خانه‌های فرار و ضدحمله‌های احتمالی حریف را بشمار.'
    ],
    source: ACADEMY_SOURCE
  },

  // T03 (New - beginner, order 3)
  {
    id: 'tactics-back-rank-mate',
    title: 'مات ردیف آخر و راه تنفس شاه',
    pillarId: 'tactics',
    level: 'beginner',
    eloRange: '400–799',
    order: 3,
    estimatedMinutes: 5,
    prerequisites: ['tactics-skewer-and-trapped'],
    learningObjective:
      'بتوانی موقعیت مات ردیف آخر (Back Rank Mate) را تشخیص بدهی و با ساختن راه تنفس (Luft) از آن پیشگیری کنی.',
    intro: [
      'مات ردیف آخر زمانی رخ می‌دهد که شاه قلعه رفته پشت پیاده‌های خودش (f7, g7, h7 یا f2, g2, h2) محبوس است و یک رخ یا وزیر حریف روی عرض آخر کیش می‌دهد.',
      'ساده‌ترین راه پیشگیری، ساختن یک راه تنفس (Luft) با جلو بردن یکی از پیاده‌های جلوی شاه (معمولاً h3 یا h6) است. البته در بعضی موقعیت‌ها هماهنگی رخ‌ها یا کنترل عرض آخر هم مانع این مات می‌شود.'
    ],
    examples: [
      {
        id: 'tactics-backrank-ex-1',
        title: 'مات ردیف آخر کلاسیک با رخ',
        fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Ra8#', note: 'کیش‌ومات! شاه سیاه پشت سه پیاده f7, g7, h7 گیر افتاده است و هیچ حرکت قانونی ندارد.' }
        ]
      },
      {
        id: 'tactics-backrank-ex-2',
        title: 'ساختن راه تنفس (Luft) برای خنثی کردن تهدید',
        fen: '3r2k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'h3', note: 'سفید با جلو بردن پیاده h3 خانه h2 را به عنوان راه تنفس برای شاه باز می‌کند.' },
          { san: 'Rd1+', note: 'حالا حتی اگر سیاه روی ردیف آخر کیش بدهد، مات نیست.' },
          { san: 'Kh2', note: 'شاه به راحتی از طریق راه تنفس به h2 فرار می‌کند.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'tactics-backrank-quiz-1',
        prompt: 'نوبت سفید است. با یک حرکت رخ، مات ردیف آخر را اجرا کن.',
        fen: '6k1/5ppp/4p3/8/8/8/5PPP/3R2K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Rd8#'],
        hint: 'شاه سیاه پشت پیاده‌های f7, g7, h7 راه فرار ندارد؛ عرض هشتم را با رخ ببند.',
        wrongFeedback: 'تهدید مستقیم روی عرض آخر را ببین؛ کدام حرکت بدون دفاع یا فرار کیش‌ومات می‌دهد؟',
        explanation: 'حرکت Rd8# کیش‌ومات فوری است، چون پیاده‌های خودی شاه سیاه را روی عرض هشتم زندانی کرده‌اند.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-backrank-quiz-2',
        prompt: 'سیاه تهدید می‌کند در حرکت بعد با Rd1# سفید را مات کند. کدام پیشروی یک‌خانه‌ایِ پیاده راه تنفس شاه را باز می‌کند؟',
        fen: '3r2k1/5ppp/8/8/8/5R2/5PPP/6K1 w - - 0 1',
        orientation: 'white',
        solutions: ['h3', 'g3'],
        hint: 'یکی از پیاده‌های سپر شاه سفید را (h یا g) یک خانه جلو ببر تا شاه از عرض اول راه فرار داشته باشد.',
        wrongFeedback: 'در حال حاضر شاه سفید پشت پیاده‌های خودش گیر افتاده است؛ یکی از پیاده‌های h یا g را جلو ببر تا خانه تنفس باز شود.',
        explanation: 'با h3 یا g3 شاه سفید خانه فرار پیدا می‌کند و دیگر روی ردیف آخر مات نمی‌شود. معمولاً h3 ترجیح داده می‌شود چون کمترین ضعف را جلوی شاه ایجاد می‌کند.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-backrank-quiz-3',
        prompt: 'رخ سیاه در d8 از عرض هشتم دفاع می‌کند، اما سفید دو رخ روی ستون e دارد. کدام حرکت با قربانی کردن یک رخ، مات ردیف آخر را تحمیل می‌کند؟',
        fen: '3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Re8+'],
        hint: 'رخ جلویی را به عرض هشتم ببر؛ حتی اگر سیاه آن را بزند، رخ دوم پشت سرش می‌آید.',
        wrongFeedback: 'به قدرت جفت رخ‌ها روی ستون e نگاه کن؛ سیاه تنها یک رخ مدافع دارد.',
        explanation: 'با Re8+ تنها پاسخ قانونی سیاه Rxe8 است و بلافاصله با Rxe8# مات می‌شود.',
        source: ACADEMY_SOURCE
      }
    ],
    commonMistakes: [
      {
        kind: 'position',
        id: 'tactics-backrank-mistake-1',
        title: 'حرص زدن برای گرفتن پیاده و غفلت از مات ردیف آخر',
        fen: '3r2k1/5ppp/8/8/8/8/Rp3PPP/6K1 w - - 0 1',
        orientation: 'white',
        mistakePly: 1,
        explanation: 'وقتی راه تنفس نداری، قبل از گرفتن پیاده‌ها و مهره‌های دورتر همیشه تهدید مات ردیف آخر حریف را چک کن.',
        moves: [
          { san: 'Rxb2', note: 'اشتباه! سفید به جای دفاع از عرض اول، دنبال پیاده b2 می‌رود.' },
          { san: 'Rd1#', note: 'کیش‌ومات فوری روی ردیف آخر! گرفتن پیاده بی‌فایده شد.' }
        ]
      }
    ],
    activities: [
      {
        id: 'tactics-backrank-act-threats',
        title: 'چک ردیف آخر پیش از هر حرکت رخ',
        instruction: 'در هر بازی که رخ خود را از عرض اول (یا هشتم) حرکت می‌دهی، یک ثانیه بپرس: آیا با رفتن این رخ، شاه خودم روی ردیف آخر مات می‌شود؟'
      }
    ],
    coverage: [
      { topicId: 'back-rank-mate', activityId: 'tactics-backrank-ex-1' },
      { topicId: 'back-rank-mate', activityId: 'tactics-backrank-quiz-1' },
      { topicId: 'back-rank-luft', activityId: 'tactics-backrank-ex-2' },
      { topicId: 'back-rank-luft', activityId: 'tactics-backrank-quiz-2' },
      { topicId: 'back-rank-double-rook', activityId: 'tactics-backrank-quiz-3' },
    ],
    summary: [
      'شاه محبوس پشت پیاده‌های خودش هدف همیشگی مات ردیف آخر است.',
      'ایجاد راه تنفس (Luft) با h3 یا h6 ساده‌ترین دفاع در برابر مات ردیف آخر است.',
      'پیش از حرکت دادن رخ مدافع عرض اول، همیشه خطر مات فوری را بررسی کن.'
    ],
    source: ACADEMY_SOURCE
  },

  // T04 (Legacy - intermediate, order 4)
  {
    id: 'tactics-pin',
    title: 'میخ‌کوب (`Pin`) و بهره‌برداری از آن',
    pillarId: 'tactics',
    level: 'intermediate',
    eloRange: '800–1399',
    order: 4,
    estimatedMinutes: 6,
    prerequisites: ['tactics-fork', 'tactics-skewer-and-trapped'],
    learningObjective:
      'بتوانی میخ‌کوب مطلق (Absolute Pin) و نسبی (Relative Pin) را از هم تشخیص بدهی، با سیخ‌کوب اشتباه نگیری و با مهاجم اضافه از آن سود ببری.',
    intro: [
      'میخ‌کوب (Pin) وقتی اتفاق می‌افتد که یک مهره خطی (رخ، فیل یا وزیر) به مهره‌ای حمله می‌کند که پشتش مهره ارزشمندتری قرار دارد. اگر مهره پشتی شاه باشد، میخ‌کوب مطلق است و مهره جلویی قانوناً نمی‌تواند خط را ترک کند. اگر پشتش وزیر یا رخ باشد، میخ‌کوب نسبی است و حرکت کردنش قانونی است اما معمولاً مهره پشتی را از دست می‌دهد.',
      'قاعده طلایی: همیشه مطمئن شو مهره میخ‌کوب‌کننده خودش دفاع دارد و برای بهره‌برداری از میخ‌کوب، با یک پیاده یا مهره دیگر به مهره بی‌تحرک فشار اضافه وارد کن.'
    ],
    examples: [
      {
        id: 'tactics-pin-ex-1',
        title: 'میخ‌کوب مطلق وزیر سیاه به شاه در ستون e',
        fen: '4k3/pp3ppp/4q3/8/8/8/PP1Q1PPP/R5K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Re1', note: 'رخ با حمایت وزیر d2 به ستون e می‌آید و وزیر سیاه را به شاه میخ‌کوب می‌کند.' },
          { san: 'Qxe1+', note: 'میخ‌کوب مانع حرکتِ خارج از ستون است، اما وزیر می‌تواند روی همان ستون رخ را بگیرد.' },
          { san: 'Qxe1+', note: 'وزیر سفید پس می‌گیرد: سود سفید وزیر در برابر رخ است. در شاخهٔ Kf8 نیز Rxe6 fxe6 همین سود مادی را دارد.' }
        ]
      },
      {
        id: 'tactics-pin-ex-2',
        title: 'میخ‌کوب نسبی و فشار با پیاده (مهاجم اضافه)',
        fen: '3qk3/pp3ppp/2pn4/8/2P5/8/PP3PPP/3R1K2 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'c5', note: 'پیاده به اسب d6 حمله می‌کند. اسب می‌تواند از ستون خارج شود، ولی آن‌وقت راه رخ به وزیر d8 باز می‌شود.' },
          { san: 'Nf5', note: 'اسب با وجود میخ‌کوب نسبی قانوناً حرکت می‌کند.' },
          { san: 'Rxd8+', note: 'رخ به‌جای گرفتن اسب، وزیرِ پشت آن را می‌گیرد.' },
          { san: 'Kxd8', note: 'شاه پس می‌گیرد. در این شاخه سود سفید وزیر در برابر رخ است؛ در برابر عقب‌رفتن وزیر، گرفتن اسب را حساب کن.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'tactics-pin-quiz-1',
        prompt: 'در این موقعیت نوبت سفید است. با کدام حرکت می‌توانی وزیر سیاه را روی ستون e به شاه میخ‌کوب کنی؟',
        fen: '4k3/pp3ppp/4q3/8/8/2Q5/PP3PPP/R5K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Re1'],
        hint: 'رخی را که با وزیر c3 حمایت می‌شود، به ستون شاه و وزیر سیاه ببر.',
        wrongFeedback: 'این حرکت وزیر سیاه را به شاه میخ‌کوب نمی‌کند. ستون e و دفاع وزیر c3 از خانه e1 را ببین.',
        explanation: 'Re1 وزیر e6 را به شاه e8 میخ‌کوب می‌کند. اگر وزیر روی همان ستون Qxe1+ بزند، Qxe1+ پس می‌گیرد. سفید در این شاخه وزیر را در برابر رخ به دست می‌آورد.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-pin-quiz-2',
        prompt: 'وزیر f8 از فیل f5 دفاع می‌کند. با کدام گرفتنِ پیاده، فیل را می‌بری و رخ f1 هم از پیاده پس از گرفتن پشتیبانی می‌کند؟',
        fen: '5qk1/pp3ppp/8/5b2/4P3/8/PP4PP/5RK1 w - - 0 1',
        orientation: 'white',
        solutions: ['exf5'],
        hint: 'علاوه بر ارزش مهره‌ها، مسیر باز رخ f1 را تا f5 بررسی کن.',
        wrongFeedback: 'به حمله پیاده e4 به فیل f5 نگاه کن؛ دفاع وزیر مانع از سود مادی سفید نمی‌شود.',
        explanation: 'با exf5 فیل حذف می‌شود. در این چیدمان رخ f1 از پیاده روی f5 دفاع می‌کند؛ اگر Qxf5، آنگاه Rxf5 وزیر را هم می‌برد. اگر سیاه پس نگیرد، سفید فیل را گرفته است، هرچند از ابتدا وزیر در برابر رخ عقب بود.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-pin-quiz-3',
        prompt: 'اسب سیاه در f6 توسط فیل سفید g5 روی وزیر d8 میخ‌کوب نسبی است. کدام حرکت پیاده‌ای سفید با تمپو به اسب c6 حمله می‌کند تا هماهنگی دفاع سیاه را بر هم بزند؟',
        fen: 'r2qkb1r/ppp2ppp/2n2n2/6B1/3P4/2N5/PPP2PPP/R2QKB1R w KQkq - 0 8',
        orientation: 'white',
        solutions: ['d5'],
        hint: 'در این موقعیت پیاده مرکزی d4 را با تمپو جلو ببر.',
        wrongFeedback: 'به اسب c6 نگاه کن؛ پیشروی پیاده مرکزی هماهنگی مدافعان سیاه را بر هم می‌زند.',
        explanation: 'd5 به اسب c6 حمله می‌کند و اسب f6 هنوز روی وزیر d8 میخ‌کوب نسبی است. این حرکت برد اجباری مهره نیست: سیاه می‌تواند با Qe7+ کیش میان‌حرکت بدهد و پس از Qe2 Qxe2+ Bxe2 اسب c6 را به e5 ببرد.',
        source: ACADEMY_SOURCE
      }
    ],
    commonMistakes: [
      {
        kind: 'position',
        id: 'tactics-pin-mistake-1',
        title: 'میخ‌کوب کردن بدون دفاع از مهره میخ‌کوب‌کننده',
        fen: '4k3/pp3ppp/4q3/8/8/8/PP3PPP/R5K1 w - - 0 1',
        orientation: 'white',
        mistakePly: 1,
        explanation: 'میخ‌کوب کردن بدون پشتیبانی مهره مهاجم، مهره خودت را رایگان در اختیار حریف قرار می‌دهد و ممکن است به مات منجر شود.',
        moves: [
          { san: 'Re1', note: 'اشتباه: هیچ مهره‌ای از رخ e1 دفاع نمی‌کند!' },
          { san: 'Qxe1#', note: 'وزیر سیاه رخ بی‌دفاع را می‌زند و شاه سفید را روی ردیف آخر کیش‌ومات می‌کند!' }
        ]
      }
    ],
    activities: [
      {
        id: 'tactics-pin-act-calc',
        title: 'مقایسه دو گزینه روی مهره میخ‌کوب‌شده',
        instruction: 'در موقعیتی که مهره‌ای از حریف میخ‌کوب است، دو گزینه نامزد بسنج: ۱) گرفتن فوری آن، ۲) اضافه کردن یک مهاجم کم‌ارزش مثل پیاده. بررسی کن کدام گزینه سود بیشتری می‌دهد.'
      }
    ],
    coverage: [
      { topicId: 'pin-absolute', activityId: 'tactics-pin-quiz-1' },
      { topicId: 'pin-relative-and-pressure', activityId: 'tactics-pin-ex-2' },
      { topicId: 'pin-relative-and-pressure', activityId: 'tactics-pin-quiz-2' },
      { topicId: 'pin-relative-and-pressure', activityId: 'tactics-pin-quiz-3' },
      { topicId: 'pin-support-check', activityId: 'tactics-pin-ex-1', ply: 1 }
    ],
    summary: [
      'میخ‌کوب مطلق حرکت مهره را غیرقانونی می‌کند، اما میخ‌کوب نسبی آن را بسیار پرهزینه می‌کند.',
      'همیشه پیش از میخ‌کوب کردن مطمئن شو مهره میخ‌کوب‌کننده خودش پشتیبانی دارد.',
      'بهترین روش بهره‌برداری از میخ‌کوب، آوردن مهاجم اضافه (به‌خصوص پیاده) روی مهره بی‌تحرک است.'
    ],
    source: ACADEMY_SOURCE
  },

  // T05 (New - intermediate, order 5) — 4 distinct subtopics with separate evidence!
  {
    id: 'tactics-tactical-motifs',
    title: 'حذف مدافع، انحراف، جذب و پاک‌سازی',
    pillarId: 'tactics',
    level: 'intermediate',
    eloRange: '800–1399',
    order: 5,
    estimatedMinutes: 8,
    prerequisites: ['tactics-skewer-and-trapped', 'tactics-pin'],
    learningObjective:
      'بتوانی چهار ابزار ترکیب‌سازی کلاسیک — حذف مدافع، انحراف (Deflection)، جذب (Decoy) و پاک‌سازی (Clearance) — را از هم تشخیص بدهی.',
    intro: [
      'وقتی دفاع حریف محکم به نظر می‌رسد، چهار ابزار تاکتیکی کمک می‌کنند تا آن را بشکنی:',
      '۱) حذف مدافع (Removing the Defender): گرفتن مهره‌ای که از هدف اصلی محافظت می‌کند. ۲) انحراف (Deflection): وادار کردن یک مدافع به ترک وظیفه‌اش با یک حمله یا قربانی. ۳) جذب (Decoy): کشاندن شاه یا مهره حریف به یک خانه بد. ۴) پاک‌سازی (Clearance): خالی کردن یک خانه یا خط برای اینکه مهره قوی‌تر خودت از آن عبور کند.'
    ],
    examples: [
      {
        id: 'tactics-motifs-ex-1',
        title: 'حذف مدافع (Removing the Defender): برداشتن اسب محافظ رخ',
        fen: 'k2r4/5ppp/2n5/1B6/8/8/5PPP/3Q2K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Bxc6+', note: 'فیل سفید اسب c6 را که تنها مدافع رخ d8 بود با کیش حذف می‌کند.' },
          { san: 'Kb8', note: 'شاه کنار می‌رود. پاسخ قانونی دیگر Ka7 است؛ شاه از هیچ‌کدام به d8 نمی‌رسد.' },
          { san: 'Qxd8+', note: 'وزیر رخ بی‌دفاع را می‌گیرد. در شاخهٔ Ka7 هم Qxd8 رخ را می‌برد، این بار بدون کیش.' }
        ]
      },
      {
        id: 'tactics-motifs-ex-2',
        title: 'انحراف (Deflection): دور کردن وزیر سیاه از دفاع عرض هشتم',
        fen: '3rq1k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Qxd8', note: 'وزیر سفید رخ d8 را می‌گیرد و پس‌گرفتن را وسوسه‌انگیز می‌کند. سیاه می‌تواند با Qf8 از مات فوری اجتناب کند؛ بعد از Qxf8+ Kxf8 رخ سفید باقی می‌ماند.' },
          { san: 'Qxd8', note: 'در شاخهٔ نمایش، وزیر سیاه پس می‌گیرد و از خانهٔ دفاعی e8 منحرف می‌شود.' },
          { san: 'Rxd8#', note: 'کیش‌ومات! چون وزیر سیاه به ستون d منحرف شد، عرض هشتم سقوط کرد.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'tactics-motifs-quiz-1',
        prompt: 'جذب (Decoy): اگر شاه سیاه را به خانه h7 بکشانی، اسب سفید از e4 می‌تواند روی f6 به شاه و وزیر d5 چنگال بزند. کدام قربانی رخ سفید این جذب را اجرا می‌کند؟',
        fen: '7k/5p1p/8/3q4/4N3/8/5PP1/6KR w - - 0 1',
        orientation: 'white',
        solutions: ['Rxh7+'],
        hint: 'رخ سفید روی ستون h می‌تواند با کیش شاه سیاه را به خانه h7 بکشاند.',
        wrongFeedback: 'هدف این است که شاه سیاه را به خانه‌ای بکشانی که اسب در f6 هم‌زمان به آن و وزیر d5 چنگال بزند.',
        explanation: 'بعد از Rxh7+ Kxh7، سفید Nf6+ و سپس Nxd5 دارد و وزیر را در برابر رخ می‌برد. رد کردن قربانی با Kg8 بهتر نیست: Nf6+ دوباره چنگال می‌زند و این بار پس از حرکت شاه و Nxd5، رخ سفید هم باقی می‌ماند.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-motifs-quiz-2',
        prompt: 'پاک‌سازی (Clearance): فیل سفید در d5 راه وزیر d2 را برای گرفتن رخ d8 بسته است. کدام حرکت فیل با کیش، ستون d را برای وزیر پاک‌سازی می‌کند؟',
        fen: '3r2k1/5ppp/8/3B4/8/8/3Q1PPP/6K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Bxf7+'],
        hint: 'فیل را با کیش از ستون d کنار بزن تا مسیر وزیر روی رخ d8 باز شود.',
        wrongFeedback: 'باید فیل را از ستون d خارج کنی و در عین حال با کیش اجازه ندهی سیاه رخ را فراری دهد.',
        explanation: 'با Bxf7+ ستون d باز می‌شود. پس از Kxf7 یا Kh8، وزیر رخ را با Qxd8 می‌گیرد. در شاخهٔ Kf8 Qxd8+ Kxf7 نیز سیاه فقط فیل را پس می‌گیرد، نه وزیر را.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-motifs-quiz-3',
        prompt: 'حذف مدافع (Removing the Defender): اسب سیاه در c6 تنها محافظ رخ d8 است. کدام حرکت فیل سفید با کیش مدافع کلیدی را برمی‌دارد تا وزیر سفید رخ d8 را بگیرد؟',
        fen: 'k2r4/p4ppp/2n5/1B6/8/8/PP3PPP/3Q2K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Bxc6+'],
        hint: 'فیل b5 مستقیم به اسب مدافع c6 دید دارد.',
        wrongFeedback: 'اول ببین چه مهره‌ای از رخ d8 دفاع می‌کند؛ سپس با کیش آن را حذف کن.',
        explanation: 'پس از Bxc6+ تنها دفاع سیاه Kb8 است. سپس Qxd8# هم رخ را می‌برد و هم مات می‌کند: پیادهٔ a7 راه شاه را می‌بندد و فیل c6 خانهٔ b7 را گرفته است.',
        source: ACADEMY_SOURCE
      }
    ],
    commonMistakes: [
      {
        kind: 'position',
        id: 'tactics-motifs-mistake-1',
        title: 'شمردن فقط یک مدافع و از دست دادن وزیر',
        fen: '3rk3/5ppp/2n5/1B6/8/8/5PPP/3Q2K1 w - - 0 1',
        orientation: 'white',
        mistakePly: 3,
        explanation: 'برداشتن اسب کافی نیست؛ شاه هم از d8 دفاع می‌کند. پس از Ke7 سفید می‌تواند با Qa4 وزیر را از خطر دور نگه دارد.',
        moves: [
          { san: 'Bxc6+', note: 'اسب حذف می‌شود، اما هنوز باید مدافعان دیگر را بشماری.' },
          { san: 'Ke7', note: 'شاه از کیش بیرون می‌آید و همچنان d8 را در دسترس دارد.' },
          { san: 'Qxd8+', note: 'اشتباه: سفید کیش را با مصونیت از پس‌گرفتن یکی می‌داند.' },
          { san: 'Kxd8', note: 'شاه وزیر را می‌گیرد؛ سفید در این تعویض وزیر را در برابر رخ داده است.' }
        ]
      }
    ],
    coverage: [
      { topicId: 'removing-defender', activityId: 'tactics-motifs-ex-1' },
      { topicId: 'removing-defender', activityId: 'tactics-motifs-quiz-3' },
      { topicId: 'deflection', activityId: 'tactics-motifs-ex-2' },
      { topicId: 'decoy', activityId: 'tactics-motifs-quiz-1' },
      { topicId: 'clearance', activityId: 'tactics-motifs-quiz-2' }
    ],
    summary: [
      'حذف مدافع، مدافع را از صفحه برمی‌دارد؛ انحراف آن را از وظیفه‌اش دور می‌کند.',
      'جذب، شاه یا مهره حریف را به یک خانه هدف می‌کشاند.',
      'پاک‌سازی یک خط یا خانه را برای مهره قوی‌تر خودی باز می‌کند و ترتیب حرکت‌ها در آن حیاتی است.'
    ],
    source: ACADEMY_SOURCE
  },

  // T06 (New - intermediate, order 6) — Smothered, Arabian, Anastasia!
  {
    id: 'tactics-named-mates',
    title: 'الگوهای مات نام‌دار: خفه، عربی و آناستازیا',
    pillarId: 'tactics',
    level: 'intermediate',
    eloRange: '800–1399',
    order: 6,
    estimatedMinutes: 7,
    prerequisites: ['tactics-back-rank-mate', 'tactics-tactical-motifs'],
    learningObjective:
      'بتوانی سه الگوی مات کلاسیک — مات خفه (Smothered Mate)، مات عربی (Arabian Mate) و مات آناستازیا (Anastasia’s Mate) — را از روی موقعیت شاه و نقش مهره‌ها تشخیص بدهی.',
    intro: [
      'الگوهای مات نام‌دار به تو کمک می‌کنند بدون محاسبه‌های طولانی، تهدیدهای مات را از چند حرکت دورتر ببینی:',
      'مات خفه (Smothered Mate): شاه در گوشه توسط مهره‌های خودش محاصره است و یک اسب به تنهایی کیش‌ومات می‌دهد. مات عربی (Arabian Mate): رخ در کنار شاه گوشه‌گیر کیش‌ومات می‌دهد و اسب هم از رخ دفاع می‌کند و هم خانه فرار را می‌بندد. مات آناستازیا (Anastasia’s Mate): اسب از e7 دو خانه فرار (g8 و g6) را می‌بندد و رخ روی ستون h شاه را مات می‌کند.'
    ],
    examples: [
      {
        id: 'tactics-mates-ex-1',
        title: 'مات خفه (Smothered Mate) با قربانی وزیر',
        fen: '5r1k/6pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Qg8+', note: 'قربانی وزیر! سفید وزیر را در g8 می‌گذارد تا شاه را با رخ خودش خفه کند.' },
          { san: 'Rxg8', note: 'تنها حرکت قانونی سیاه گرفتن وزیر با رخ است (شاه نمی‌تواند بزند چون اسب h6 از g8 دفاع می‌کند).' },
          { san: 'Nf7#', note: 'کیش‌ومات خفه! شاه در گوشه h8 توسط رخ و پیاده‌های خودش محاصره است و هیچ دفاعی ندارد.' }
        ]
      },
      {
        id: 'tactics-mates-ex-2',
        title: 'مات عربی (Arabian Mate) با همکاری رخ و اسب',
        fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Rh7#', note: 'کیش‌ومات عربی! اسب f6 هم از رخ h7 دفاع می‌کند و هم تنها خانه فرار شاه یعنی g8 را می‌بندد.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'tactics-mates-quiz-1',
        prompt: 'مات خفه (Smothered Mate): شاه سیاه در h8 توسط رخ g8 و پیاده‌های g7, h7 محاصره است. با یک حرکت اسب کیش‌ومات خفه بزن.',
        fen: '6rk/6pp/8/4N3/8/8/5PPP/6K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Nf7#'],
        hint: 'اسب e5 را به خانه‌ای ببر که هم کیش بدهد و هم توسط پیاده سیاه گرفته نشود.',
        wrongFeedback: 'به خانه‌های فرار شاه h8 نگاه کن؛ هیچ خانه‌ای آزاد نیست، پس فقط یک کیش اسب کافی است.',
        explanation: 'حرکت Nf7# یک مات خفه کلاسیک است: شاه سیاه میان مهره‌های خودش گیر افتاده و هیچ مهره‌ای نمی‌تواند اسب f7 را بزند.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-mates-quiz-2',
        prompt: 'مات عربی (Arabian Mate): اسب سفید در c6 هم از b8 دفاع می‌کند و هم خانه فرار b7 را بسته است. با یک حرکت رخ مات عربی را کامل کن.',
        fen: 'k7/8/2N5/8/8/8/8/1R4K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Rb8#'],
        hint: 'رخ b1 را به کنار شاه سیاه در عرض هشتم بیاور؛ اسب c6 از آن محافظت می‌کند.',
        wrongFeedback: 'همکاری رخ b1 و اسب c6 را ببین؛ کدام خانه مات فوری روی شاه a8 است؟',
        explanation: 'حرکت Rb8# یک مات عربی در گوشه a8 است: اسب c6 هم نگهبان رخ است و هم خانه فرار b7 را می‌بندد.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-mates-quiz-3',
        prompt: 'مات آناستازیا (Anastasia’s Mate): اسب سفید در e7 دو خانه فرار g8 و g6 را بسته است و پیاده سیاه در g7 قرار دارد. با کدام حرکت رخ، مات آناستازیا را روی ستون h اجرا می‌کنی؟',
        fen: '8/4N1pk/8/R7/8/8/8/6K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Rh5#'],
        hint: 'رخ را روی ستون h جایی بگذار که هم کیش بدهد و هم شاه نتواند آن را بزند.',
        wrongFeedback: 'به خانه‌های فرار شاه h7 دقت کن: g8 و g6 توسط اسب e7 بسته شده‌اند.',
        explanation: 'حرکت Rh5# یک مات آناستازیا تمام‌عیار است: اسب e7 راه فرار به ستون g را می‌بندد و رخ روی ستون h کیش‌ومات را کامل می‌کند.',
        source: ACADEMY_SOURCE
      }
    ],
    commonMistakes: [
      {
        kind: 'position',
        id: 'tactics-mates-mistake-1',
        title: 'از دست دادن مات عربی و مات شدن روی ردیف آخر',
        fen: '7k/3R4/5N2/8/8/8/4rPPP/6K1 w - - 0 1',
        orientation: 'white',
        mistakePly: 1,
        explanation: 'وقتی خودت تهدید مات فوری داری (اینجا Rh7# مات عربی در یک حرکت است)، هر بی‌دقتی می‌تواند نتیجه را کاملاً برعکس کند — به‌خصوص اگر حریف هم تهدید مات ردیف آخر داشته باشد.',
        moves: [
          { san: 'Ra7', note: 'اشتباه فاحش! سفید مات عربی Rh7# را ندید و از تهدید Re1# سیاه غافل شد.' },
          { san: 'Re1#', note: 'کیش‌ومات! سفید به جای بردن با مات عربی، خودش روی ردیف آخر مات شد.' }
        ]
      }
    ],
    coverage: [
      { topicId: 'smothered-mate', activityId: 'tactics-mates-ex-1' },
      { topicId: 'smothered-mate', activityId: 'tactics-mates-quiz-1' },
      { topicId: 'arabian-mate', activityId: 'tactics-mates-ex-2' },
      { topicId: 'arabian-mate', activityId: 'tactics-mates-quiz-2' },
      { topicId: 'anastasia-mate', activityId: 'tactics-mates-quiz-3' }
    ],
    summary: [
      'در مات خفه، مهره‌های خود حریف راه فرار شاه در گوشه را می‌بندند و اسب ضربه آخر را می‌زند.',
      'در مات عربی، رخ در کنار شاه گوشه‌گیر کیش‌ومات می‌دهد و اسب هم نگهبان رخ است و هم مانع فرار.',
      'در مات آناستازیا، اسب در e7 ستون g را می‌بندد تا رخ روی ستون h کار را تمام کند.'
    ],
    source: ACADEMY_SOURCE
  },

  // T07 (Legacy - advanced, order 7)
  {
    id: 'tactics-discovered-attack',
    title: 'حمله کشف‌دار و کیش دوگانه',
    pillarId: 'tactics',
    level: 'advanced',
    eloRange: '1400+',
    order: 7,
    estimatedMinutes: 7,
    prerequisites: ['tactics-pin', 'tactics-named-mates'],
    learningObjective:
      'بتوانی سازوکار حمله کشف‌دار (Discovered Attack)، کیش دوگانه (Double Check) و آسیاب بادی (Windmill) را تشخیص بدهی و از ناتوانی حریف در دفاع از دو کیش هم‌زمان بهره ببری.',
    intro: [
      'حمله کشف‌دار (Discovered Attack) زمانی رخ می‌دهد که یک مهره را حرکت می‌دهی و با کنار رفتن آن، خط حمله یک مهره خطی (رخ، فیل یا وزیر) پشت سرش باز می‌شود.',
      'قوی‌ترین شکل آن کیش دوگانه (Double Check) است: هم مهره متحرک و هم مهره‌ای که خطش باز می‌شود کیش می‌دهند. در کیش دوگانه تنها دفاع قانونی حرکت دادن شاه است. شکل تکرارشونده این ایده یعنی آسیاب بادی (Windmill): رخ با هر بار رفتن و برگشتن کیش کشف‌دار می‌دهد و مهره‌های حریف را یکی‌یکی جمع می‌کند.'
    ],
    examples: [
      {
        id: 'tactics-discovered-ex-1',
        title: 'کیش دوگانه برای گرفتن وزیر روی ستون e',
        fen: '3qk3/pp3ppp/8/8/4N3/8/PP2RPPP/4R1K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Nf6+', note: 'کیش دوگانه: هم اسب f6 و هم رخ جلویی e2 کیش می‌دهند. گرفتن اسب با gxf6 کیش رخ را برطرف نمی‌کند.' },
          { san: 'Kf8', note: 'تنها حرکت قانونی سیاه است.' },
          { san: 'Re8+', note: 'رخ با حمایت اسب f6 کیش می‌دهد و وزیر سیاه در d8 را به دام می‌اندازد.' },
          { san: 'Qxe8', note: 'سیاه ناچار به دادن وزیر در برابر رخ است.' },
          { san: 'Rxe8#', note: 'رخ دوم وزیر را می‌گیرد و مات می‌کند. اسب f6 از رخ روی e8 دفاع می‌کند؛ بنابراین Kxe8 قانونی نیست.' }
        ]
      },
      {
        id: 'tactics-discovered-ex-2',
        title: 'آسیاب بادی (Windmill): جمع کردن پیاده‌ها با کیش کشف‌دار تکرارشونده',
        fen: '7k/1p3pRN/8/8/8/8/1B6/6K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Rxf7+', note: 'کیش کشف‌دار از فیل b2! رخ پیاده f7 را می‌زند.' },
          { san: 'Kg8', note: 'این تنها پاسخ است. شاه به g8 می‌رود؛ رخ در f7 فعلاً از دسترس شاه بیرون است.' },
          { san: 'Rg7+', note: 'رخ با کیش برمی‌گردد. اسب h7 خانهٔ f8 را می‌پوشاند، پس شاه نمی‌تواند از آن سمت فرار کند.' },
          { san: 'Kh8', note: 'شاه دوباره روی قطر مرگبار فیل b2 می‌نشیند.' },
          { san: 'Rxb7+', note: 'باز هم کیش کشف‌دار و گرفتن پیادهٔ بعدی. سیاه برای بار دوم فقط Kg8 دارد؛ سفید در این چرخه هر دو پیاده را گرفته است.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'tactics-discovered-quiz-1',
        prompt: 'در این موقعیت نوبت سفید است. با کدام حرکت اسب یک کیش دوگانه می‌سازی که هم وزیر d5 را تهدید کند و هم فرار به f8 را با مات پاسخ دهد؟',
        fen: '4k3/pp3ppp/8/3q4/4N3/8/PP3PPP/4R1K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Nf6+'],
        hint: 'با کنار رفتن اسب e4 خط کیش رخ e1 باز می‌شود؛ خانه‌ای را پیدا کن که هم کیش بدهد و هم به وزیر d5 حمله کند.',
        wrongFeedback: 'این حرکت کیش دوگانه همراه با حمله مستقیم به وزیر d5 ایجاد نمی‌کند.',
        explanation: 'با Nf6+ کیش دوگانه رخ می‌دهد و سیاه نمی‌تواند اسب را بگیرد؛ اگر Kf8 برود Re8# مات است و اگر Kd8 برود Nxd5 وزیر سیاه را می‌گیرد.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-discovered-quiz-2',
        prompt: 'فیل سفید در b2 روی قطر b2–g7 به شاه سیاه نگاه می‌کند و رخ e5 مانع دید آن است. کدام حرکت رخ سفید با کیش کشف‌دار، وزیر سیاه را می‌گیرد؟',
        fen: '8/6k1/8/q3R3/8/8/1B6/6K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Rxa5+'],
        hint: 'با کنار رفتن رخ از e5 خط کیش فیل b2 باز می‌شود؛ کدام مهره ارزشمند روی عرض پنجم است؟',
        wrongFeedback: 'به قطر b2–g7 و عرض پنجم نگاه کن؛ رخ e5 می‌تواند با کیش کشف‌دار وزیر را بگیرد.',
        explanation: 'حرکت Rxa5+ یک حمله کشف‌دار ایدئال است: سفید هم وزیر سیاه را رایگان می‌گیرد و هم با کیش فیل b2 اجازه هیچ ضدحمله‌ای به سیاه نمی‌دهد.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-discovered-quiz-3',
        prompt: 'نوبت سیاه است و سفید با Nf6+ و رخ e1 هم‌زمان کیش دوگانه داده است. تنها حرکت قانونی شاه سیاه کدام است؟',
        fen: '4kr2/pp3ppp/5N2/8/8/8/PP3PPP/4R1K1 b - - 1 1',
        orientation: 'black',
        solutions: ['Kd8'],
        hint: 'در کیش دوگانه نمی‌توانی اسب را بزنی؛ فقط حرکت دادن شاه قانونی است.',
        wrongFeedback: 'روی کیش دوگانه فقط حرکت شاه قانونی است! تنها خانه امن کنار e8 را پیدا کن.',
        explanation: 'خانه f8 با رخ و f7 با پیادهٔ خود سیاه اشغال است. رخ e1 خانهٔ e7 و اسب f6 خانهٔ d7 را می‌بندند؛ پس Kd8 تنها حرکت قانونی سیاه است.',
        source: ACADEMY_SOURCE
      }
    ],
    commonMistakes: [
      {
        kind: 'position',
        id: 'tactics-discovered-mistake-1',
        title: 'کنار رفتن اشتباه در حمله کشف‌دار و از دست دادن تهدید اصلی',
        fen: '4k3/pp3ppp/8/3q4/4N3/8/PP3PPP/4R1K1 w - - 0 1',
        orientation: 'white',
        mistakePly: 1,
        explanation: 'در حمله کشف‌دار فقط باز شدن خط کافی نیست؛ همیشه بررسی کن مهره متحرک به کدام خانه می‌رود تا کیش را به نتیجه واقعی تبدیل کند.',
        moves: [
          { san: 'Nc5+', note: 'اشتباه: کیش کشف‌دار است اما هیچ تهدیدی روی وزیر d5 ندارد.' },
          { san: 'Kf8', note: 'سیاه وزیرش را حفظ می‌کند. Qe6 دفاع نبود چون اسب c5 آن را می‌گرفت؛ پس از Kf8 نیز Re8+ به Kxe8 می‌خورد.' }
        ]
      }
    ],
    coverage: [
      { topicId: 'double-check', activityId: 'tactics-discovered-ex-1' },
      { topicId: 'double-check', activityId: 'tactics-discovered-quiz-1' },
      { topicId: 'double-check', activityId: 'tactics-discovered-quiz-3' },
      { topicId: 'discovered-attack', activityId: 'tactics-discovered-quiz-2' },
      { topicId: 'windmill', activityId: 'tactics-discovered-ex-2' }
    ],
    summary: [
      'در کیش دوگانه تنها دفاع قانونی حرکت دادن شاه است.',
      'آسیاب بادی از تکرار کیش کشف‌دار برای جمع کردن مهره‌ها بهره می‌برد.',
      'در حمله کشف‌دار همیشه همه مقاصد مهره متحرک را چک کن تا بیشترین سود را بگیری.'
    ],
    source: ACADEMY_SOURCE
  },

  // T08 (New - advanced, order 8) — Zwischenzug, Overload, Interference!
  {
    id: 'tactics-zwischenzug-overload-interference',
    title: 'حرکت میانی، بار اضافی و تداخل',
    pillarId: 'tactics',
    level: 'advanced',
    eloRange: '1400+',
    order: 8,
    estimatedMinutes: 8,
    prerequisites: ['tactics-tactical-motifs', 'tactics-discovered-attack'],
    learningObjective:
      'بتوانی پیش از پس‌گرفتن خودکار دنبال حرکت میانی (Zwischenzug) بگردی، مهره دارای بار اضافی (Overload) را بشناسی و تداخل (Interference) را برای قطع خط دفاع به کار ببری.',
    intro: [
      'در سطح پیشرفته‌تر، سه تکنیک ظریف تفاوت زیادی ایجاد می‌کنند:',
      '۱) حرکت میانی (Zwischenzug): به جای پس گرفتن فوری یک مهره، اول یک کیش یا تهدید قوی‌تر وسط می‌اندازی و بعد مهره را پس می‌گیری. ۲) بار اضافی (Overload): مهره‌ای از حریف هم‌زمان دو وظیفه دفاعی مهم دارد و با حمله به یکی، وظیفه دیگر فرو می‌ریزد. ۳) تداخل (Interference): قرار دادن یک مهره در میانه خط دفاع بین دو مهره حریف تا ارتباط آن‌ها قطع شود.'
    ],
    examples: [
      {
        id: 'tactics-advanced-ex-1',
        title: 'حرکت میانی (Zwischenzug): کیش پیش از پس‌گرفتن فیل',
        fen: '4k3/3r1ppp/8/6B1/B2b4/8/3Q1PPP/3R2K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Re1+', note: 'قبل از گرفتن فیل، سفید کیش میان‌حرکت می‌دهد. فیل g5 جلوی Kd8 را می‌گیرد و رخ سیاه نمی‌تواند d7 را برای سد کردن کیش ترک کند: قطر فیل a4 باز می‌شود.' },
          { san: 'Kf8', note: 'دو دفاع دیگر هر دو مات می‌شوند: Be3 Qxe3+ Kf8 Qe8# و Be5 Qxd7+ Kf8 Qc8#.' },
          { san: 'Qxd4', note: 'سفید فیل را می‌گیرد. سیاه می‌تواند این ماتِ یک‌حرکتی را عقب بیندازد، مثلاً h6 Re8+ Kxe8 Qxd7+ Kf8 Qe8#؛ در آن شاخه رخ سیاه d7 را ترک نکرده و فیل از e8 دفاع نمی‌کند.' },
          { san: 'Rxd4', note: 'رخ هنگام گرفتن وزیر، قطر a4–e8 را باز می‌کند.' },
          { san: 'Re8#', note: 'فیل a4 از رخ e8 پشتیبانی می‌کند. شاه نمی‌تواند رخ را بگیرد و هیچ خانهٔ فراری ندارد.' }
        ]
      },
      {
        id: 'tactics-advanced-ex-2',
        title: 'بار اضافی (Overload): وزیر سیاه بین دفاع از فیل b7 و رخ d8',
        fen: '3r2k1/1b1q1ppp/8/8/8/1Q5P/5PP1/3RR1K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Qxb7', note: 'وزیر سفید فیل b7 را می‌زند. وزیر سیاه در d7 دارای بار اضافی است: هم باید از b7 دفاع کند و هم از رخ d8 روی عرض هشتم.' },
          { san: 'Qxb7', note: 'اگر سیاه وزیر سفید را بزند، وظیفه دومش (دفاع از رخ d8 و عرض هشتم) فرو می‌ریزد.' },
          { san: 'Rxd8#', note: 'پس از قبول قربانی، کیش‌ومات است. دفاع جدی‌تر Qxd1 است: پس از Rxd1 Rxd1+ Kh2 سفید به‌جای مات فوری، وزیر در برابر رخ دارد و برتری‌اش را حفظ می‌کند.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'tactics-advanced-quiz-1',
        prompt: 'تداخل (Interference): رخ سیاه در a8 از خانه e8 روی عرض هشتم دفاع می‌کند. کدام حرکت فیل سفید میان رخ a8 و خانه e8 قرار می‌گیرد و خط ارتباط آن‌ها را قطع می‌کند؟',
        fen: 'r5k1/5ppp/8/5B2/8/8/4QPPP/2R3K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Bc8'],
        hint: 'خانه‌ای روی عرض هشتم بین a8 و e8 پیدا کن که فیل f5 بتواند روی آن بنشیند.',
        wrongFeedback: 'فیل را طوری حرکت بده که مسیر رخ a8 به سمت e8 را ببندد.',
        explanation: 'پیش از تداخل، Qe8+ با Rxe8 جواب می‌گیرد. بعد از Bc8، اگر سیاه فقط رخ را در همان خط نگه دارد، Qe8# ممکن است. اگر Rxc8، آنگاه Rxc8# از ستون c. با h6 یا g6 سیاه راه تنفس می‌سازد و مات فوری را رد می‌کند؛ تداخل به‌تنهایی مات اجباری نیست.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-advanced-quiz-2',
        prompt: 'حرکت میانی (Zwischenzug): اسب سیاه در d4 است و گرفتن فوری با رخ (Rxd4) به Rxd4 می‌خورد. کدام کیش میانی وزیر هم‌زمان به شاه e8 کیش می‌دهد و اسب d4 را هدف می‌گیرد؟',
        fen: '3rk3/5ppp/8/8/3n4/8/2Q2PPP/3R2K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Qe4+'],
        hint: 'پیش از پس گرفتن اسب d4، یک کیش وزیر روی ستون e یا عرض چهارم بررسی کن.',
        wrongFeedback: 'گرفتن فوری Rxd4 یک رخ از دست می‌دهد؛ به جای آن دنبال کیش میانی با وزیر باش.',
        explanation: 'پس از Qe4+ سه دفاع هست. در برابر Ne6، خط Rxd8+ Kxd8 دو رخ را از صفحه برمی‌دارد و وزیر سفید مقابل اسب می‌ماند. بعد از Kf8 Rxd4 Rxd4 Qxd4، اسب در جریان تعویض رخ‌ها از دست می‌رود. بعد از Kd7، گرفتن اسب با Rxd4+ همراه کیش است.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-advanced-quiz-3',
        prompt: 'بار اضافی (Overload): رخ سیاه در d8 تنها مدافع وزیر e8 و عرض هشتم است. کدام حرکت کیش‌دار سفید این مدافع دارای بار اضافی را فرو می‌ریزد؟',
        fen: '3rq1k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Qxe8+'],
        hint: 'وزیر جلویی را با کیش به عرض هشتم ببر؛ تنها پاسخ قانونی سیاه Rxe8 است.',
        wrongFeedback: 'به فشار دوگانه وزیر و رخ سفید روی ستون باز e دقت کن.',
        explanation: 'با Qxe8+ تنها پاسخ قانونی سیاه Rxe8 است و بلافاصله با Rxe8# مات می‌شود. چون یک رخ سیاه نمی‌تواند به تنهایی از دو حمله هم‌زمان روی عرض هشتم دفاع کند.',
        source: ACADEMY_SOURCE
      }
    ],
    commonMistakes: [
      {
        kind: 'position',
        id: 'tactics-advanced-mistake-1',
        title: 'گرفتن خودکار و تعویض وزیر در برابر رخ و فیل',
        fen: '4k3/3r1ppp/8/8/3b4/8/3Q1PPP/3R2K1 w - - 0 1',
        orientation: 'white',
        mistakePly: 1,
        explanation: 'با گرفتن فوری، وزیر سفید در برابر رخ و فیل از دست می‌رود. Re1+ حرکت نامزد بهتری است؛ مثلاً پس از Re7 Rxe7+ Kxe7 Qxd4 سفید وزیرش را نگه می‌دارد. بدون فیل a4، پس از Kf8 نباید پشتیبانی از e8 را فرض کنی.',
        moves: [
          { san: 'Qxd4', note: 'اشتباه! سفید بی‌درنگ فیل را پس می‌گیرد و کیش میانی Re1+ را از دست می‌دهد.' },
          { san: 'Rxd4', note: 'سیاه با رخ وزیر را می‌گیرد؛ ترکیب هنوز تمام نشده است.' },
          { san: 'Rxd4', note: 'رخ سفید پس می‌گیرد و تنها رخ روی صفحه است. نتیجهٔ کلِ تعویض: سفید وزیر را داده و در مقابل رخ و فیل گرفته است.' }
        ]
      }
    ],
    activities: [
      {
        id: 'tactics-advanced-act-threats',
        title: 'مکث اجباری برای بررسی حرکت میانی',
        instruction: 'در هر تعویض مهره در بازی بعدی، ۲ ثانیه مکث کن و بپرس: آیا من یا حریفم قبل از پس گرفتن، یک کیش یا تهدید میانی داریم؟'
      }
    ],
    coverage: [
      { topicId: 'zwischenzug', activityId: 'tactics-advanced-ex-1' },
      { topicId: 'zwischenzug', activityId: 'tactics-advanced-quiz-2' },
      { topicId: 'overload', activityId: 'tactics-advanced-ex-2' },
      { topicId: 'overload', activityId: 'tactics-advanced-quiz-3' },
      { topicId: 'interference', activityId: 'tactics-advanced-quiz-1' }
    ],
    summary: [
      'قبل از پس گرفتن خودکار، همیشه کیش‌ها و تهدیدهای میانی (Zwischenzug) را بررسی کن.',
      'مهره‌ای که دو وظیفه دفاعی هم‌زمان دارد (Overload) با ضربه به یکی از وظایفش فرو می‌ریزد.',
      'تداخل (Interference) خط ارتباطی دو مدافع حریف را قطع می‌کند.'
    ],
    source: ACADEMY_SOURCE
  },

  // T09 (New - advanced, order 9) — Calculation, Perpetual Check, Stalemate Trick!
  {
    id: 'tactics-calculation-and-draws',
    title: 'محاسبهٔ ترکیب‌های چندحرکتی؛ از برد تا نجات',
    pillarId: 'tactics',
    level: 'advanced',
    eloRange: '1400+',
    order: 9,
    estimatedMinutes: 8,
    prerequisites: ['tactics-named-mates', 'tactics-zwischenzug-overload-interference'],
    learningObjective:
      'بتوانی دو حرکت نامزد را با جدی‌ترین پاسخ حریف مقایسه کنی، حرکت اول ترکیب را درست انتخاب کنی و کیش دائمی و ترفند پات را برای نجات بازی‌های سخت بشناسی.',
    intro: [
      'در ترکیب‌های چندحرکتی، راز موفقیت این نیست که همه چیز را تا انتها ببینی؛ بلکه باید جدی‌ترین دفاع حریف را پیدا کنی و حرکت اولی را انتخاب کنی که در برابر آن پاسخ هم کار می‌کند.',
      'وقتی یک بازی را عقب هستی، همیشه دو ابزار نجات را در ذهن داشته باش: کیش دائمی (Perpetual Check) که با تکرار کیش‌ها بازی را مساوی می‌کند، و ترفند پات (Stalemate Trick) که با قربانی کردن آخرین مهره فعال، حریف را به موقعیت مساوی می‌رساند.'
    ],
    examples: [
      {
        id: 'tactics-calc-ex-1',
        title: 'کیش دائمی (Perpetual Check) برای نجات در برابر رخ و تهدید ترفیع',
        fen: '7k/r5p1/8/8/8/8/pq3PPP/4Q1K1 w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Qe8+', note: 'سیاه وزیر، رخ و تهدید ترفیع a2 دارد. سفید با کیش فرصت ترفیع را از او می‌گیرد.' },
          { san: 'Kh7', note: 'تنها پاسخ قانونی است: نه رخ می‌تواند روی g8 سد بسازد و نه وزیر.' },
          { san: 'Qh5+', note: 'کیش روی ستون h؛ در h6 هیچ سدی در دسترس سیاه نیست.' },
          { san: 'Kg8', note: 'تنها پاسخ قانونی است. شاه همان دو خانه را در چرخه تکرار می‌کند.' },
          { san: 'Qe8+', note: 'روی e8 همان کیش تکرار می‌شود؛ نوبت حرکت هم مثل قبل با سیاه است.' },
          { san: 'Kh7', note: 'سیاه ناچار است همان پاسخ را تکرار کند.' },
          { san: 'Qh5+', note: 'وزیر بدون فرصت دادن برای ترفیع، دوباره کیش می‌دهد.' },
          { san: 'Kg8', note: 'این بار هم راه دیگری وجود ندارد.' },
          { san: 'Qe8+', note: 'موقعیتِ پس از کیش روی e8 برای بار سوم رخ داده؛ سفید می‌تواند تساوی به‌دلیل تکرار را مطالبه کند.' }
        ]
      },
      {
        id: 'tactics-calc-ex-2',
        title: 'ترفند پات (Stalemate Trick) با قربانی رخ',
        fen: '7K/7p/6k1/8/8/6q1/8/7R w - - 0 1',
        orientation: 'white',
        moves: [
          { san: 'Rh6+', note: 'سفید آخرین مهرهٔ فعالش را پیشنهاد می‌دهد. این دام است، نه مساوی اجباری: سیاه می‌تواند با Kf7 رد کند.' },
          { san: 'Kxh6', note: 'پات! شاه سفید در h8 هیچ حرکت قانونی ندارد و کیش هم نیست. در دفاع دقیق، پس از Kf7 Rxh7+ Kf8 Rf7+ Kxf7 Kh7 Qg7# سیاه می‌برد.' }
        ]
      }
    ],
    exercises: [
      {
        id: 'tactics-calc-quiz-1',
        prompt: 'حرکت آرام Qe7 را با یک کیش وزیر مقایسه کن: با کدام کیش سفید در دو حرکت مات اجباری دارد؟',
        fen: '3r2k1/5ppp/1b6/8/8/7P/4QPP1/4R1K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Qe8+'],
        hint: 'کیش روی عرض هشتم را با بقیه حرکت‌های آرام مقایسه کن.',
        wrongFeedback: 'همیشه گزینه‌های کیش اجباری را در اولویت فهرست نامزدها قرار بده.',
        explanation: 'بعد از Qe8+، فقط Rxe8 ممکن است و Rxe8# مات می‌کند. در مقابل، Qe7 به سیاه فرصت h6 می‌دهد؛ پس همان الگوی مات اجباری روی ردیف آخر را ندارد.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-calc-quiz-2',
        prompt: 'سیاه رخ اضافه و تهدید ترفیع a2 دارد. کدام کیشِ وزیر، شاه را در چرخه‌ای اجباری میان g8 و h7 نگه می‌دارد؟',
        fen: '6k1/1r4p1/8/8/4Q3/8/p1q2PPP/6K1 w - - 0 1',
        orientation: 'white',
        solutions: ['Qe8+'],
        hint: 'وزیر را با کیش به عرض هشتم ببر تا به سیاه اجازه وزیرسازی ندهی.',
        wrongFeedback: 'هر کیش مساوی نمی‌کند. پاسخ Kf8 به Qd5+ را با کیش روی ردیف هشتم مقایسه کن.',
        explanation: 'بعد از Qe8+ فقط Kh7 قانونی است؛ پس از Qh5+ فقط Kg8. سفید دوباره Qe8+ می‌زند و با تکرار سه‌بارهٔ موقعیت مساوی را مطالبه می‌کند.',
        source: ACADEMY_SOURCE
      },
      {
        id: 'tactics-calc-quiz-3',
        prompt: 'ترفند پات (Stalemate Trick): سفید یک وزیر عقب است و در خطر باخت قطعی قرار دارد. کدام حرکت کیش‌دار رخ سفید، در صورت قبول شدن توسط شاه سیاه، بلافاصله پات می‌سازد؟',
        fen: 'K7/p7/1k6/8/8/1q6/8/R7 w - - 0 1',
        orientation: 'white',
        solutions: ['Ra6+'],
        hint: 'رخ را طوری قربانی کن که اگر شاه سیاه آن را بزند، شاه سفید هیچ حرکت قانونی نداشته باشد.',
        wrongFeedback: 'به موقعیت شاه سفید در گوشه a8 نگاه کن؛ قربانی رخ روی a6 راه فرار را کامل می‌بندد.',
        explanation: 'اگر Kxa6، سفید پات می‌شود. سیاه سه راه رد کردن دارد: Kc7، Kc5 یا Kb5. یک ادامهٔ برد در برابر Kc7: Rxa7+ Kc8 Rc7+ Kxc7 Ka7 Qa4#؛ پس مساوی اجباری نیست.',
        source: ACADEMY_SOURCE
      }
    ],
    commonMistakes: [
      {
        kind: 'position',
        id: 'tactics-calc-mistake-1',
        title: 'حرکت شتاب‌زده و دادن پات تصادفی در موقعیت برنده',
        fen: '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1',
        orientation: 'white',
        mistakePly: 1,
        immediateResult: 'stalemate',
        explanation: 'اینجا Qg7# و Qh7# هر دو مات‌اند. پیش از حرکتِ بدون کیش بررسی کن آیا شاه حریف دست‌کم یک حرکت قانونی خواهد داشت.',
        moves: [
          { san: 'Kf6', note: 'هیچ‌یک از خانه‌های g8، g7 و h7 برای شاه سیاه آزاد نیست و h8 کیش هم نیست: پات.' }
        ]
      }
    ],
    activities: [
      {
        id: 'tactics-calc-act-calc',
        title: 'مقایسه دو نامزد با جدی‌ترین پاسخ حریف',
        instruction: 'در یک لحظه بحرانی بازی، دو حرکت نامزد بنویس و برای هر کدام جدی‌ترین دفاع حریف را تصور کن؛ سپس حرکت اول را انتخاب کن.'
      },
      {
        id: 'tactics-calc-act-time',
        title: 'مدیریت زمان در تصمیم بحرانی',
        instruction: 'در موقعیت پیچیده، برای بررسی ایمنی (کیش، مات، پات) زمان ذخیره کن و اگر زمان کم شد، از محاسبه عمیق‌تر به بررسی ایمنی برگرد.'
      },
      {
        id: 'tactics-calc-act-engine',
        title: 'سنجش جدی‌ترین دفاع با گزارش موتور',
        instruction: 'پس از پایان بازی، فقط درباره همان موقعیت بحرانی از گزارش موتور بپرس: آیا دفاعی جدی‌تر از آنچه من حساب کردم وجود داشت؟'
      }
    ],
    coverage: [
      { topicId: 'candidate-moves', activityId: 'tactics-calc-quiz-1' },
      { topicId: 'perpetual-check', activityId: 'tactics-calc-ex-1' },
      { topicId: 'perpetual-check', activityId: 'tactics-calc-quiz-2' },
      { topicId: 'stalemate-trick', activityId: 'tactics-calc-ex-2' },
      { topicId: 'stalemate-trick', activityId: 'tactics-calc-quiz-3' },
    ],
    summary: [
      'همیشه جدی‌ترین دفاع حریف را پیش از اجرای ترکیب بررسی کن.',
      'کیش دائمی و ترفند پات دو ابزار مهم برای نجات در موقعیت‌های دشوار هستند.',
      'در موقعیت‌های کاملاً برنده، مراقب باش با یک حرکت شتاب‌زده به حریف پات ندهی.'
    ],
    source: ACADEMY_SOURCE
  }
];
