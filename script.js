/* =========================================================================
   Val16 — портфолио
   -------------------------------------------------------------------------
   ВСЁ, ЧТО НУЖНО РЕДАКТИРОВАТЬ, — В ОБЪЕКТЕ SITE_CONFIG НИЖЕ.
   Правила простые:
   • Текст на двух языках записывается так:  { ru: 'Привет', en: 'Hello' }
   • Если текст одинаковый для обоих языков — можно просто строкой: 'GitHub'
   • Перенос строки внутри текста — символ \n
   • Пути к файлам — только относительные: './assets/...'
   • После правки просто сохраните файл и обновите страницу (F5).
   ========================================================================= */

const SITE_CONFIG = {

  /* ---------------------------------------------------------------------
     ОБЩЕЕ
     --------------------------------------------------------------------- */

  // Язык по умолчанию при первом заходе: 'ru' или 'en'.
  // (Потом выбор посетителя запоминается в браузере.)
  defaultLang: 'ru',

  // Тема оформления по умолчанию при первом заходе: 'dark' (тёмная) или 'light' (светлая).
  // (Потом выбор посетителя запоминается в браузере.)
  defaultTheme: 'dark',

  // Заголовок вкладки браузера и описание для поисковиков / превью ссылок.
  meta: {
    title:       { ru: 'Val16 — портфолио', en: 'Val16 — portfolio' },
    description: { ru: 'Val16: резюме, проекты и контакты.', en: 'Val16: resume, projects and contacts.' },
  },

  // Логотип в шапке. Варианты:
  //   './assets/logo-static.webp'   — статичный текстовый (по умолчанию)
  //   './assets/logo-animated.svg'  — анимированный
  headerLogo: './assets/logo-static.webp',

  /* ---------------------------------------------------------------------
     ШАПКА / МЕНЮ
     --------------------------------------------------------------------- */

  // Пункты меню. id — это id секции на странице (about / portfolio / contacts),
  // label — подпись. Порядок в массиве = порядок в меню.
  nav: [
    { id: 'about',     label: { ru: 'Резюме',    en: 'Resume' } },
    { id: 'portfolio', label: { ru: 'Портфолио', en: 'Portfolio' } },
    { id: 'contacts',  label: { ru: 'Контакты',  en: 'Contacts' } },
  ],

  header: {
    // Кнопка связи справа в шапке (ведёт к блоку «Контакты»).
    cta: { ru: 'Связаться', en: 'Contact' },
  },

  /* ---------------------------------------------------------------------
     ПЕРВЫЙ ЭКРАН (HERO)
     --------------------------------------------------------------------- */
  hero: {
    // Маленькая плашка над заголовком.
    eyebrow:  { ru: 'Портфолио / 2026', en: 'Portfolio / 2026' },
    // Главный девиз (крупный заголовок). \n — перенос строки.
    motto:    { ru: 'Выше гор.\nБыстрее ветра.', en: 'Above peaks.\nFaster than wind.' },
    // Короткий подзаголовок под девизом.
    subtitle: {
      ru: 'Разрабатываю быстрые и чистые цифровые продукты: от идеи и дизайна до запуска. Без лишнего — только скорость, точность и характер.',
      en: 'I build fast, clean digital products — from idea and design to launch. Nothing extra: just speed, precision and character.',
    },
    // Подписи трёх кнопок под заголовком.
    btnResume:    { ru: 'Резюме',    en: 'Resume' },
    btnPortfolio: { ru: 'Портфолио', en: 'Portfolio' },
    btnContact:   { ru: 'Связаться', en: 'Get in touch' },
    // Технические подписи в верхних углах экрана (\n — новая строка).
    metaLeft:  { ru: 'VAL16 ©\nФРОНТЕНД / ДИЗАЙН', en: 'VAL16 ©\nFRONTEND / DESIGN' },
    metaRight: { ru: '55.75° N\n37.61° E',          en: '55.75° N\n37.61° E' },
    // Подсказка «листайте» внизу экрана.
    scrollHint: { ru: 'Листайте', en: 'Scroll' },
  },

  /* ---------------------------------------------------------------------
     ПАРАЛЛАКС-СЦЕНА (горы + сноубордист между первым экраном и резюме)
     --------------------------------------------------------------------- */
  scene: {
    // Слова бегущей строки сверху (контурные) и снизу (сплошные).
    row1: { ru: ['Выше', 'Быстрее', 'Чище'],      en: ['Higher', 'Faster', 'Cleaner'] },
    row2: { ru: ['Код', 'Дизайн', 'Скорость'],    en: ['Code', 'Design', 'Speed'] },
    // Стартовая «высота» счётчика в углу (уменьшается до 0 при скролле).
    altitude: 4810,
  },

  /* ---------------------------------------------------------------------
     ОБО МНЕ / РЕЗЮМЕ
     --------------------------------------------------------------------- */
  about: {
    label: { ru: '[01] Резюме', en: '[01] Resume' },
    title: { ru: 'Обо мне',     en: 'About me' },
    // Вводный абзац (крупный текст слева).
    intro: {
      ru: 'Привет! Я Val16 — фронтенд-разработчик и дизайнер интерфейсов. Делаю сайты и веб-приложения, которые быстро грузятся, чётко выглядят и приятно ощущаются. В свободное время — горы и сноуборд.',
      en: 'Hi! I am Val16 — a frontend developer and UI designer. I build websites and web apps that load fast, look sharp and feel great. Off-screen — mountains and snowboarding.',
    },
    // Короткие факты справа от интро (подпись: значение).
    facts: [
      { label: { ru: 'Локация', en: 'Location' }, value: { ru: 'Россия / удалённо', en: 'Russia / remote' } },
      { label: { ru: 'Опыт',    en: 'Experience' }, value: { ru: '5+ лет', en: '5+ years' } },
      { label: { ru: 'Статус',  en: 'Status' }, value: { ru: 'Открыт к проектам', en: 'Open to projects' } },
      { label: { ru: 'Языки',   en: 'Languages' }, value: { ru: 'Русский, English', en: 'Russian, English' } },
    ],

    // Заголовок блока опыта.
    experienceTitle: { ru: 'Опыт работы', en: 'Experience' },
    // Места работы. Добавляйте/удаляйте объекты — список перестроится сам.
    //   period  — период (строка),
    //   role    — должность,
    //   company — компания,
    //   description — что делали.
    experience: [
      {
        period: '2023 — NOW',
        role:    { ru: 'Senior Frontend-разработчик', en: 'Senior Frontend Developer' },
        company: 'Studio North',
        description: { ru: 'Архитектура фронтенда, дизайн-система, ускорение загрузки в 2 раза.', en: 'Frontend architecture, design system, 2× faster load times.' },
      },
      {
        period: '2021 — 2023',
        role:    { ru: 'Frontend-разработчик', en: 'Frontend Developer' },
        company: 'Peak Digital',
        description: { ru: 'Лендинги и SPA для e-commerce, анимации, интеграции с API.', en: 'Landing pages and SPAs for e-commerce, animations, API integrations.' },
      },
      {
        period: '2019 — 2021',
        role:    { ru: 'Веб-дизайнер / верстальщик', en: 'Web designer / HTML developer' },
        company: { ru: 'Фриланс', en: 'Freelance' },
        description: { ru: 'Дизайн и вёрстка сайтов для малого бизнеса, айдентика.', en: 'Design and markup for small business websites, branding.' },
      },
    ],

    // Заголовок блока навыков.
    skillsTitle: { ru: 'Стек и навыки', en: 'Stack & skills' },
    // Навыки по группам. group — название группы, items — теги.
    skills: [
      { group: { ru: 'Фронтенд', en: 'Frontend' }, items: ['HTML', 'CSS / SCSS', 'JavaScript', 'TypeScript', 'React', 'Vue'] },
      { group: { ru: 'Дизайн',   en: 'Design' },   items: ['Figma', 'UI / UX', 'Motion', 'Типографика / Typography'] },
      { group: { ru: 'Инструменты', en: 'Tools' }, items: ['Git', 'GitHub Pages', 'Vite', 'Canvas / WebGL', 'Node.js'] },
    ],

    // Кнопка «скачать резюме». Положите PDF в assets/ и укажите путь,
    // например './assets/cv.pdf'. Пустая строка '' — кнопка скрыта.
    cvFile: '',
    cvButton: { ru: 'Скачать резюме (PDF)', en: 'Download CV (PDF)' },
  },

  /* ---------------------------------------------------------------------
     ПОРТФОЛИО
     --------------------------------------------------------------------- */
  portfolio: {
    label:    { ru: '[02] Портфолио', en: '[02] Portfolio' },
    title:    { ru: 'Проекты',        en: 'Projects' },
    subtitle: { ru: 'Избранные работы. Нажмите на карточку, чтобы открыть проект.', en: 'Selected work. Click a card to open the project.' },
    // Подпись ссылки внизу каждой карточки.
    linkText: { ru: 'Открыть проект', en: 'View project' },
    // Список проектов. Каждый объект — одна карточка:
    //   title       — название,
    //   year        — год (строка),
    //   description — краткое описание,
    //   tags        — массив тегов,
    //   link        — ссылка (откроется в новой вкладке),
    //   image       — (необязательно) превью: './assets/project-1.webp'. Пусто '' — без картинки.
    projects: [
      {
        title: 'Summit Store',
        year: '2026',
        description: { ru: 'Интернет-магазин горного снаряжения: каталог, фильтры, корзина.', en: 'Mountain gear online store: catalog, filters, cart.' },
        tags: ['React', 'TypeScript', 'E-commerce'],
        link: 'https://github.com/',
        image: '',
      },
      {
        title: 'Snowline',
        year: '2025',
        description: { ru: 'Приложение прогноза снега для райдеров с картой склонов.', en: 'Snow forecast app for riders with a slope map.' },
        tags: ['Vue', 'API', 'Maps'],
        link: 'https://github.com/',
        image: '',
      },
      {
        title: 'Val16 Identity',
        year: '2025',
        description: { ru: 'Айдентика и анимированный логотип: горы, маскот, шрифт.', en: 'Brand identity and animated logo: mountains, mascot, type.' },
        tags: ['Branding', 'SVG', 'Motion'],
        link: 'https://github.com/',
        image: '',
      },
      {
        title: 'Particle Field',
        year: '2024',
        description: { ru: 'Интерактивный фон из частиц на Canvas без библиотек.', en: 'Interactive Canvas particle background, zero libraries.' },
        tags: ['Canvas', 'JavaScript', 'Creative'],
        link: 'https://github.com/',
        image: '',
      },
      {
        title: 'Freeride Club',
        year: '2023',
        description: { ru: 'Лендинг райдерского клуба с записью на туры.', en: 'Landing page for a riders club with tour booking.' },
        tags: ['HTML', 'CSS', 'Landing'],
        link: 'https://github.com/',
        image: '',
      },
      {
        title: 'Dashboard X',
        year: '2023',
        description: { ru: 'Админ-панель с графиками и тёмной/светлой темой.', en: 'Admin dashboard with charts and light/dark themes.' },
        tags: ['React', 'Charts', 'UI'],
        link: 'https://github.com/',
        image: '',
      },
    ],
  },

  /* ---------------------------------------------------------------------
     КОНТАКТЫ
     --------------------------------------------------------------------- */
  contacts: {
    label: { ru: '[03] Контакты', en: '[03] Contacts' },
    title: { ru: 'На связи',      en: "Let's talk" },
    text:  { ru: 'Открыт к новым проектам и сотрудничеству. Пишите — отвечаю быстро.', en: 'Open to new projects and collaborations. Drop a line — I reply fast.' },
    // Список контактов. label — крупная подпись, value — то, что видно справа,
    // url — ссылка. Для почты: 'mailto:адрес', для Telegram: 'https://t.me/ник'.
    links: [
      { label: 'Telegram', value: '@val16',          url: 'https://t.me/val16' },
      { label: 'GitHub',   value: 'github.com/val16', url: 'https://github.com/val16' },
      { label: { ru: 'Почта', en: 'Email' }, value: 'hello@val16.dev', url: 'mailto:hello@val16.dev' },
    ],
  },

  /* ---------------------------------------------------------------------
     ФУТЕР
     --------------------------------------------------------------------- */
  footer: {
    // {year} автоматически заменится на текущий год.
    copyright: { ru: '© {year} Val16. Все права защищены.', en: '© {year} Val16. All rights reserved.' },
    note:      { ru: 'Сделано вручную. Без фреймворков.', en: 'Handmade. No frameworks.' },
    toTop:     { ru: 'Наверх ↑', en: 'Back to top ↑' },
  },

  /* ---------------------------------------------------------------------
     ЧАСТИЦЫ НА ПЕРВОМ ЭКРАНЕ (Canvas)
     --------------------------------------------------------------------- */
  particles: {
    enabled: true,          // false — полностью отключить частицы

    count: 1400,            // количество частиц на компьютере (больше = плотнее, но тяжелее)
    countMobile: 550,       // количество частиц на телефонах (ширина экрана < 768px)

    sizeMin: 1,             // минимальный размер частицы, px
    sizeMax: 2.6,           // максимальный размер частицы, px
    color: '#000000',       // цвет частиц (например '#333333' — мягче)
    opacity: 0.9,           // непрозрачность частиц: 0…1

    centerClear: 0.55,      // «просвет» в центре под текстом: 0 — нет, 1 — центр почти пустой

    mode: 'repel',          // реакция на курсор: 'repel' — отталкивать, 'attract' — притягивать
    mouseRadius: 170,       // радиус влияния курсора, px
    mouseForce: 1.4,        // сила реакции на курсор (0.5 — слабо, 3 — очень резко)
    swirl: 0,               // закручивание вокруг курсора (вихрь). 0 — без вихря
    drag: 0,                // насколько частицы «увлекаются» движением мыши (шлейф)

    trailLength: 12,        // длина следа: сколько прошлых позиций курсора тоже влияют на частицы
    trailForce: 0,          // сила следа относительно основной силы курсора (0 — без шлейфа)

    returnSpeed: 0.018,     // скорость возврата частиц на место (больше = быстрее «пружинят»)
    friction: 0.9,          // трение: 0.8 — быстро тормозят, 0.97 — долго скользят

    stretch: 0,             // вытягивание частиц в штрихи при движении (0 — всегда точки)
    drift: 3,               // амплитуда лёгкого «дыхания» частиц в покое, px
    driftSpeed: 0.0008,     // скорость «дыхания»

    autoPilot: true,        // если мышь не двигается (или телефон) — «виртуальный курсор» сам гуляет по экрану
  },

  /* ---------------------------------------------------------------------
     ПАРАЛЛАКС ЛОГОТИПА НА ПЕРВОМ ЭКРАНЕ
     --------------------------------------------------------------------- */
  stage: {
    mouseShift: 26,         // насколько слои логотипа смещаются за мышкой, px
    scrollShift: 0.35,      // насколько слои разъезжаются при скролле (0 — не разъезжаются)
  },
};

/* =========================================================================
   ДАЛЬШЕ — КОД САЙТА. Обычно его менять не нужно.
   ========================================================================= */

(() => {
  'use strict';

  const C = SITE_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------------- тема (Light / Dark) ---------------- */
  const LS_THEME = 'val16-theme';
  let theme = (() => {
    try { const s = localStorage.getItem(LS_THEME); if (s === 'light' || s === 'dark') return s; } catch (e) {}
    return C.defaultTheme === 'dark' ? 'dark' : 'light';
  })();
  let redrawParticles = null;

  function applyTheme(next) {
    theme = next === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const tc = $('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', theme === 'dark' ? '#0A0A0C' : '#FFFFFF');
    const btn = $('#themeToggle');
    if (btn) btn.setAttribute('aria-pressed', String(theme === 'dark'));
    if (redrawParticles) redrawParticles();
  }
  applyTheme(theme);

  const themeBtn = $('#themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(LS_THEME, next); } catch (e) {}
      applyTheme(next);
    });
  }

  /* ---------------- язык ---------------- */
  const LS_KEY = 'val16-lang';
  let lang = (() => {
    try { const s = localStorage.getItem(LS_KEY); if (s === 'ru' || s === 'en') return s; } catch (e) {}
    return C.defaultLang || 'ru';
  })();

  // Возвращает текст на текущем языке
  const t = (v) => {
    if (v == null) return '';
    if (typeof v === 'string' || typeof v === 'number') return String(v);
    if (Array.isArray(v)) return v;
    return v[lang] ?? v.ru ?? v.en ?? '';
  };
  const getPath = (obj, path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), obj);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const html = (s) => esc(s).replace(/\n/g, '<br>');
  const isExternal = (url) => /^https?:\/\//i.test(url);
  const linkAttrs = (url) => (isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : '');

  /* ---------------- рендер ---------------- */
  function renderStatic() {
    $$('[data-i18n]').forEach((el) => {
      const val = getPath(C, el.dataset.i18n);
      if (val !== undefined) el.innerHTML = html(t(val));
    });
    document.documentElement.lang = lang;
    document.title = t(C.meta.title);
    const md = $('meta[name="description"]');
    if (md) md.setAttribute('content', t(C.meta.description));
    $$('.lang__btn').forEach((b) => b.classList.toggle('is-active', b.dataset.lang === lang));
    if (C.headerLogo) $('#headerLogo').src = C.headerLogo;
  }

  function renderNav() {
    const items = C.nav.map((n, i) =>
      `<a href="#${esc(n.id)}" data-num="${String(i + 1).padStart(2, '0')}" data-section="${esc(n.id)}">${esc(t(n.label))}</a>`).join('');
    $('#nav').innerHTML = items;
    $('#mobileNav').innerHTML = items;
  }

  function renderAbout() {
    const a = C.about;
    $('#aboutFacts').innerHTML = `<dl>${(a.facts || []).map((f) =>
      `<div class="fact"><dt>${esc(t(f.label))}</dt><dd>${esc(t(f.value))}</dd></div>`).join('')}</dl>`;

    $('#experience').innerHTML = (a.experience || []).map((e, i) => `
      <li class="reveal" style="--d:${i * 0.08}s">
        <span class="exp__period mono">${esc(t(e.period))}</span>
        <div class="exp__role">${esc(t(e.role))}<span class="exp__company">${esc(t(e.company))}</span></div>
        <p class="exp__desc">${html(t(e.description))}</p>
      </li>`).join('');

    $('#skills').innerHTML = (a.skills || []).map((g, i) => `
      <div class="skill-group reveal" style="--d:${i * 0.08}s">
        <p class="skill-group__name">${esc(t(g.group))}</p>
        <div class="tags">${(g.items || []).map((s) => `<span class="tag">${esc(t(s))}</span>`).join('')}</div>
      </div>`).join('');

    const cvWrap = $('#cvWrap');
    if (a.cvFile) { cvWrap.hidden = false; $('#cvLink').href = a.cvFile; }
    else cvWrap.hidden = true;
  }

  function renderProjects() {
    const p = C.portfolio;
    $('#projects').innerHTML = (p.projects || []).map((pr, i) => `
      <article class="project reveal" style="--d:${(i % 3) * 0.08}s">
        <div class="project__meta"><span>${String(i + 1).padStart(2, '0')}</span><span>${esc(t(pr.year))}</span></div>
        ${pr.image ? `<img class="project__img" src="${esc(pr.image)}" alt="${esc(t(pr.title))}" loading="lazy">` : ''}
        <h3 class="project__title">${esc(t(pr.title))}</h3>
        <p class="project__desc">${html(t(pr.description))}</p>
        <div class="tags">${(pr.tags || []).map((s) => `<span class="tag">${esc(t(s))}</span>`).join('')}</div>
        <a class="project__link" href="${esc(pr.link || '#')}"${linkAttrs(pr.link || '')}>
          <span>${esc(t(p.linkText))}</span><span class="arrow">↗</span>
        </a>
      </article>`).join('');
  }

  function renderContacts() {
    $('#contactsList').innerHTML = (C.contacts.links || []).map((l, i) => `
      <a class="contact reveal" style="--d:${i * 0.08}s" href="${esc(l.url)}"${linkAttrs(l.url)}>
        <span class="contact__label">${esc(t(l.label))}</span>
        <span class="contact__value">${esc(t(l.value))}</span>
        <span class="contact__arrow">↗</span>
      </a>`).join('');
    $('#footerCopy').textContent = t(C.footer.copyright).replace('{year}', new Date().getFullYear());
  }

  function renderScene() {
    const row = (words) => {
      const w = t(words) || [];
      const one = w.map((x) => `<span>${esc(x)}</span>`).join('');
      return one.repeat(5);
    };
    $('#sceneRow1').innerHTML = row(C.scene.row1);
    $('#sceneRow2').innerHTML = row(C.scene.row2);
  }

  function renderAll() {
    renderStatic();
    renderNav();
    renderAbout();
    renderProjects();
    renderContacts();
    renderScene();
    observeReveals();
    bindNavActive();
  }

  /* ---------------- появление при скролле ---------------- */
  let revealIO = null;
  function observeReveals() {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-visible'); revealIO.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    }
    $$('.reveal:not(.is-visible)').forEach((el) => {
      // элементы, которые уже выше экрана, показываем сразу
      if (el.getBoundingClientRect().bottom < 0) el.classList.add('is-visible');
      else revealIO.observe(el);
    });
  }

  /* ---------------- активный пункт меню ---------------- */
  let navIO = null;
  function bindNavActive() {
    if (!('IntersectionObserver' in window)) return;
    if (navIO) navIO.disconnect();
    navIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        // на первом экране и в сцене — ни один пункт не подсвечен
        $$('[data-section]').forEach((a) => a.classList.toggle('is-active', a.dataset.section === en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    C.nav.forEach((n) => { const s = document.getElementById(n.id); if (s) navIO.observe(s); });
    ['hero', 'scene'].forEach((id) => { const s = document.getElementById(id); if (s) navIO.observe(s); });
  }

  /* ---------------- переключатель языка ---------------- */
  $$('.lang__btn').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
    renderAll();
  }));

  /* ---------------- мобильное меню ---------------- */
  const burger = $('#burger');
  const menu = $('#mobileMenu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* =======================================================================
     ЧАСТИЦЫ
     ======================================================================= */
  function initParticles() {
    const P = C.particles;
    const canvas = $('#particles');
    const hero = $('#hero');
    if (!P.enabled || !canvas) { if (canvas) canvas.remove(); return; }
    const ctx = canvas.getContext('2d');

    let W = 0, H = 0, DPR = 1;
    let parts = [];
    const mouse = { x: -9999, y: -9999, vx: 0, vy: 0, active: false, last: 0 };
    const trail = []; // прошлые позиции курсора
    let running = false, visible = true, raf = 0, time = 0;

    function build() {
      const rect = hero.getBoundingClientRect();
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const target = W < 768 ? P.countMobile : P.count;
      // Равномерная сетка с дрожанием — частицы покрывают экран без «дыр»
      const cols = Math.max(1, Math.round(Math.sqrt(target * W / H)));
      const rows = Math.max(1, Math.round(target / cols));
      const cw = W / cols, ch = H / rows;
      parts = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const hx = (c + Math.random()) * cw;
          const hy = (r + Math.random()) * ch;
          // просвет в центре
          const nx = (hx - W / 2) / (W * 0.42), ny = (hy - H / 2) / (H * 0.42);
          const d = Math.sqrt(nx * nx + ny * ny);
          if (d < 1 && Math.random() < P.centerClear * (1 - d * d)) continue;
          parts.push({
            hx, hy, x: hx, y: hy, vx: 0, vy: 0,
            s: lerp(P.sizeMin, P.sizeMax, Math.pow(Math.random(), 2)),
            ph: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    function applyForce(p, fx, fy, R, k) {
      const dx = p.x - fx, dy = p.y - fy;
      const d2 = dx * dx + dy * dy;
      if (d2 > R * R || d2 < 0.01) return;
      const d = Math.sqrt(d2);
      const f = (1 - d / R); const f2 = f * f * k;
      const dir = P.mode === 'attract' ? -1 : 1;
      const ux = dx / d, uy = dy / d;
      p.vx += ux * f2 * dir * 2.2 + (-uy) * f2 * P.swirl * 2;
      p.vy += uy * f2 * dir * 2.2 + (ux) * f2 * P.swirl * 2;
      // увлечение движением мыши — шлейф
      p.vx += mouse.vx * f2 * P.drag;
      p.vy += mouse.vy * f2 * P.drag;
    }

    function step(now) {
      time = now || 0;
      // автопилот: виртуальный курсор, если мышь неактивна > 2.5 с
      if (P.autoPilot && (!mouse.active || time - mouse.last > 2500)) {
        const tt = time * 0.00035;
        const nx = W * (0.5 + 0.36 * Math.sin(tt * 1.3) * Math.cos(tt * 0.7));
        const ny = H * (0.5 + 0.32 * Math.sin(tt * 0.9 + 1.2));
        mouse.vx = nx - (mouse.x < -999 ? nx : mouse.x);
        mouse.vy = ny - (mouse.y < -999 ? ny : mouse.y);
        mouse.x = nx; mouse.y = ny;
        mouse.auto = true;
      } else mouse.auto = false;

      trail.unshift({ x: mouse.x, y: mouse.y });
      if (trail.length > P.trailLength) trail.length = P.trailLength;

      const R = P.mouseRadius, F = P.mouseForce;
      const fr = P.friction, rs = P.returnSpeed;
      const dA = P.drift, dS = P.driftSpeed;

      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        // пружина к «дому» + лёгкое дыхание
        const tx = p.hx + Math.sin(time * dS + p.ph) * dA;
        const ty = p.hy + Math.cos(time * dS * 1.3 + p.ph) * dA;
        p.vx += (tx - p.x) * rs;
        p.vy += (ty - p.y) * rs;
        // курсор
        applyForce(p, mouse.x, mouse.y, R, F);
        // след курсора (каждая 2-я точка — экономим вычисления)
        for (let j = 2; j < trail.length; j += 2) {
          const k = (1 - j / trail.length) * P.trailForce * F;
          applyForce(p, trail[j].x, trail[j].y, R * 0.7, k);
        }
        p.vx *= fr; p.vy *= fr;
        p.x += p.vx; p.y += p.vy;
      }
      mouse.vx *= 0.8; mouse.vy *= 0.8;
      draw();
    }

    function draw() {
      const col = theme === 'dark' ? '#FFFFFF' : (P.color || '#000000');
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = P.opacity;
      ctx.fillStyle = col;
      ctx.strokeStyle = col;
      ctx.lineCap = 'butt';
      ctx.lineWidth = (P.sizeMin + P.sizeMax) / 2;
      ctx.beginPath();
      let hasLines = false;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const sp = Math.abs(p.vx) + Math.abs(p.vy);
        if (P.stretch > 0 && sp > 0.6) {
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * P.stretch, p.y - p.vy * P.stretch);
          hasLines = true;
        }
      }
      if (hasLines) ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const sp = Math.abs(p.vx) + Math.abs(p.vy);
        if (!(P.stretch > 0 && sp > 0.6)) {
          const r = p.s * 0.55;
          ctx.moveTo(p.x + r, p.y);
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      step(now);
      raf = requestAnimationFrame(loop);
    }
    function start() { if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(loop); } }
    function stop() { running = false; cancelAnimationFrame(raf); }

    // события мыши / касаний (слушаем на всём hero, т.к. текст поверх канваса)
    hero.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (mouse.x > -999 && !mouse.auto) { mouse.vx = x - mouse.x; mouse.vy = y - mouse.y; }
      mouse.x = x; mouse.y = y; mouse.active = true; mouse.last = performance.now();
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { mouse.active = false; if (!P.autoPilot) { mouse.x = mouse.y = -9999; } });

    let rt = 0;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); if (!running) draw(); }, 150); });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

    redrawParticles = () => { if (!running) draw(); };
    build();
    if (reduceMotion) { draw(); return; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }).observe(hero);
    }
    start();
  }

  /* =======================================================================
     ПАРАЛЛАКС: логотип на первом экране + сцена с горами и сноубордистом
     ======================================================================= */
  function initParallax() {
    const hero = $('#hero');
    const layers = $$('.stage__layer');
    const S = C.stage;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const scene = $('#scene');
    const row1 = $('#sceneRow1'), row2 = $('#sceneRow2');
    const mount = $('#sceneMountains'), mascot = $('#sceneMascot');
    const alt = $('#sceneAlt'), prog = $('#sceneProgress');
    let sp = 0; // сглаженный прогресс сцены

    hero.addEventListener('pointermove', (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { mouse.tx = 0; mouse.ty = 0; });

    function frame() {
      const vh = window.innerHeight, vw = window.innerWidth;
      const y = window.scrollY;

      // --- слои логотипа (используем CSS-свойство translate, чтобы не конфликтовать с анимацией появления)
      if (y < vh * 1.2) {
        mouse.x = lerp(mouse.x, mouse.tx, 0.08);
        mouse.y = lerp(mouse.y, mouse.ty, 0.08);
        layers.forEach((l) => {
          const d = parseFloat(l.dataset.depth) || 0.5;
          let x = mouse.x * S.mouseShift * d;
          let yy = mouse.y * S.mouseShift * d * 0.7;
          const sc = y * S.scrollShift * d;
          if (l.classList.contains('stage__mascot')) { x -= sc * 1.2; yy += sc * 0.9; }
          else if (l.classList.contains('stage__logo')) { yy += sc * 0.6; }
          else { yy -= sc * 0.3; }
          l.style.translate = `${x.toFixed(2)}px ${yy.toFixed(2)}px`;
        });
      }

      // --- сцена
      const r = scene.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        const p = clamp(-r.top / (r.height - vh), 0, 1);
        sp = lerp(sp, p, 0.12);
        const q = sp;
        row1.style.transform = `translate3d(${(-5 - q * 35).toFixed(2)}%,0,0)`;
        row2.style.transform = `translate3d(${(-45 + q * 35).toFixed(2)}%,0,0)`;
        mount.style.transform = `translate3d(-50%, ${((1 - q) * 22).toFixed(2)}vh, 0) scale(${(0.7 + q * 0.75).toFixed(3)})`;

        // сноубордист «едет» по склону справа-сверху вниз-влево, закладывая дуги
        const mw = mascot.offsetWidth || 200;
        const wave = Math.sin(q * Math.PI * 3);
        const mx = lerp(vw * 0.86, vw * 0.04, q) - mw / 2;
        const my = lerp(vh * 0.06, vh * 0.62, q) + wave * vh * 0.04;
        const rot = -8 + wave * 12;
        const sc = 0.75 + q * 0.6;
        mascot.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;

        alt.textContent = String(Math.round((C.scene.altitude || 0) * (1 - q))).padStart(4, '0');
        prog.style.transform = `scaleX(${q.toFixed(4)})`;
      }
      requestAnimationFrame(frame);
    }

    if (reduceMotion) {
      // без движения: ставим сцену в среднее положение
      mount.style.transform = 'translate3d(-50%, 0, 0) scale(1)';
      mascot.style.transform = `translate3d(${window.innerWidth * 0.45}px, ${window.innerHeight * 0.3}px, 0)`;
      return;
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- старт ---------------- */
  renderAll();
  initParticles();
  initParallax();
})();
