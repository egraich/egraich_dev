export type Lang = 'en' | 'ru';

export const copy = {
  en: {
    siteTitle: 'egraich.dev',
    homeDesc: 'Portfolio of egraich — hardware & embedded developer from Belarus. ESP32 and C++, Python bots, AI integrations.',
    homeKeywords: 'egraich, hardware engineer, embedded systems, ESP32, C++, Python, Belarus',
    certsTitle: 'Certificates — egraich.dev',
    certsDesc: 'Certificates of egraich — verified programs and challenges. Hack Club Stardance (with NASA & AMD) and more.',
    linksTitle: 'Short Links (egrai.ch) — egraich.dev',
    linksDesc: 'Directory of egrai.ch/* short links for egraich: Telegram, GitHub, research paper, certificates, and social profiles.',
    nfTitle: '404 — egraich.dev',
    skipToMain: 'Skip to content',
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      certs: 'Certs',
      links: 'Links',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      langSwitch: 'RU',
      langSwitchTitle: 'Русская версия',
      cmdHint: 'Search & shortcuts (Ctrl+K)'
    },
    hero: {
      avatarAlt: 'egraich avatar',
      role: 'Hardware & Software Engineer',
      tag: 'ESP32, C++ & Telegram bots',
      ctaProjects: 'View projects',
      ctaCerts: 'Certificates',
      ctaContact: 'Contact me',
      status: 'open to interesting projects',
      scrollAria: 'Scroll down'
    },
    about: {
      title: 'About me',
      p1Before: "I'm a ",
      p1BoldAge: '-year-old developer',
      p1Mid: ' from Belarus. I started with Python and now focus primarily on embedded hardware and ',
      p1BoldHw: 'Arduino/ESP32 with C++',
      p1After: '.',
      p2Before: 'Outside of hardware, I build AI-powered tools, developer utilities, and ',
      p2BoldTg: 'Telegram',
      p2After: ' bots.',
      focusTitle: 'Focus areas',
      focusChips: [
        { label: 'Embedded', kind: 'hw' },
        { label: 'ESP32', kind: 'hw' },
        { label: 'Python', kind: 'lang' },
        { label: 'C++', kind: 'lang' },
        { label: 'AI integrations', kind: 'sw' },
        { label: 'Telegram bots', kind: 'sw' }
      ]
    },
    projects: {
      title: 'Projects',
      sub: 'Selected builds across embedded hardware and Python.',
      featuredBadge: '★ Featured',
      allCategories: 'All',
      categories: {
        hardware: 'Hardware & Embedded',
        'ai-bots': 'AI & Bots',
        software: 'Software'
      },
      sortLabel: 'Sort:',
      sortOptions: {
        featured: 'Featured',
        newest: 'Newest',
        stars: 'GitHub Stars',
        alpha: 'A–Z'
      },
      resetFilters: 'Reset filters',
      empty: 'No projects match the selected filters.',
      detailsBtn: 'Details',
      paperBtn: 'Research Paper',
      githubBtn: 'GitHub',
      starsLabel: 'stars',
      modalHighlights: 'Highlights',
      modalClose: 'Close dialog'
    },
    skills: {
      title: 'Skills',
      groups: [
        {
          title: 'Languages',
          kind: 'lang',
          items: ['Python', 'C++', 'C#']
        },
        {
          title: 'Hardware',
          kind: 'hw',
          items: ['ESP32', 'Arduino', '802.11']
        },
        {
          title: 'Tools & frameworks',
          kind: 'sw',
          items: ['aiogram', 'NumPy', 'Docker', 'SQLite', 'Git', 'Linux', 'PostgreSQL']
        }
      ]
    },
    contact: {
      title: 'Contact',
      telegram: 'Telegram',
      github: 'GitHub',
      shortlinksToggle: 'Short links (egrai.ch)',
      shortlinksDesc: 'Click any link below to copy its short egrai.ch address.',
      allShortlinksBtn: 'Browse all links →',
      copyBtn: 'Copy',
      copiedToast: 'Copied:'
    },
    certs: {
      kicker: '~/certs',
      title: 'Certificates',
      sub: 'Verified milestones from programs and challenges — each one soldered into place.',
      verifyBtn: 'Verify certificate',
      pdfBtn: 'View PDF',
      socketPart: 'EG-??-??????',
      socketName: 'Next certificate',
      socketMeta: 'socket reserved · soldering in progress',
      socketDesc: 'The next one is already on the bench. This footprint stays on the board until it ships.'
    },
    linksPage: {
      kicker: '~/links',
      title: 'Short Links',
      sub: 'Quick egrai.ch redirects — copy a short link in one click or open it directly.',
      searchPlaceholder: 'Filter links (e.g. tg, paper, github)...',
      allGroups: 'All',
      groups: {
        contact: 'Contact',
        dev: 'Dev & Research',
        social: 'Social',
        docs: 'Docs & Certs',
        fun: 'Extras'
      },
      copyShort: 'Copy egrai.ch',
      openTarget: 'Open',
      empty: 'No links match your search.'
    },
    palette: {
      placeholder: 'Search pages, projects, tags, or short links…',
      hint: 'Jump to sections, copy egrai.ch links, or adjust graphics mode',
      close: 'Esc',
      groups: {
        nav: 'Navigation',
        links: 'Short links (egrai.ch)',
        projects: 'Projects',
        settings: 'Preferences'
      },
      tierLabel: 'Graphics:',
      tiers: {
        auto: 'Auto',
        high: 'High (WebGL2)',
        medium: 'Medium (2D)',
        low: 'Low (Static)'
      }
    },
    footer: {
      status: 'open to opportunities',
      linksLabel: 'Short links',
      certsLabel: 'Certificates',
      llmsLabel: 'llms.txt'
    }
  },
  ru: {
    siteTitle: 'egraich.dev',
    homeDesc: 'Портфолио egraich — разработчик встраиваемых систем из Беларуси. ESP32 и C++, боты на Python, интеграции ИИ.',
    homeKeywords: 'egraich, embedded, ESP32, C++, Python, встраиваемые системы, Беларусь',
    certsTitle: 'Сертификаты — egraich.dev',
    certsDesc: 'Сертификаты egraich — подтверждённые программы и челленджи. Hack Club Stardance (при участии NASA и AMD) и другие.',
    linksTitle: 'Короткие ссылки (egrai.ch) — egraich.dev',
    linksDesc: 'Каталог коротких ссылок egrai.ch/* для egraich: Telegram, GitHub, научная статья, сертификаты и соцсети.',
    nfTitle: '404 — egraich.dev',
    skipToMain: 'Перейти к содержимому',
    nav: {
      about: 'Обо мне',
      projects: 'Проекты',
      skills: 'Навыки',
      certs: 'Сертификаты',
      links: 'Ссылки',
      contact: 'Контакты',
      menuOpen: 'Открыть меню навигации',
      menuClose: 'Закрыть меню навигации',
      langSwitch: 'EN',
      langSwitchTitle: 'English version',
      cmdHint: 'Поиск и команды (Ctrl+K)'
    },
    hero: {
      avatarAlt: 'аватар egraich',
      role: 'Инженер в области железа и ПО',
      tag: 'ESP32, C++ & Telegram-боты',
      ctaProjects: 'Проекты',
      ctaCerts: 'Сертификаты',
      ctaContact: 'Связаться',
      status: 'открыт к интересным проектам',
      scrollAria: 'Прокрутить вниз'
    },
    about: {
      title: 'Обо мне',
      p1Before: 'Мне ',
      p1BoldAge: ' лет',
      p1Mid: ', я разработчик из Беларуси. Начинал с Python, а сейчас в основном занимаюсь электроникой и проектами на ',
      p1BoldHw: 'Arduino и ESP32 (C++)',
      p1After: '.',
      p2Before: 'Помимо железа делаю пет-проекты на стыке ИИ, автоматизации и ',
      p2BoldTg: 'Telegram',
      p2After: '-ботов.',
      focusTitle: 'Направления',
      focusChips: [
        { label: 'Встраиваемые системы', kind: 'hw' },
        { label: 'ESP32', kind: 'hw' },
        { label: 'Python', kind: 'lang' },
        { label: 'C++', kind: 'lang' },
        { label: 'Интеграции ИИ', kind: 'sw' },
        { label: 'Telegram-боты', kind: 'sw' }
      ]
    },
    projects: {
      title: 'Проекты',
      sub: 'Избранные проекты: от электроники на ESP32 до утилит на Python.',
      featuredBadge: '★ Избранное',
      allCategories: 'Все',
      categories: {
        hardware: 'Железо и Embedded',
        'ai-bots': 'ИИ и боты',
        software: 'ПО'
      },
      sortLabel: 'Сортировка:',
      sortOptions: {
        featured: 'Избранные',
        newest: 'Сначала новые',
        stars: 'Звёзды GitHub',
        alpha: 'По алфавиту'
      },
      resetFilters: 'Сбросить фильтры',
      empty: 'Нет проектов по выбранным фильтрам.',
      detailsBtn: 'Подробнее',
      paperBtn: 'Статья (PDF)',
      githubBtn: 'GitHub',
      starsLabel: 'звёзд',
      modalHighlights: 'Особенности',
      modalClose: 'Закрыть окно'
    },
    skills: {
      title: 'Навыки',
      groups: [
        {
          title: 'Языки',
          kind: 'lang',
          items: ['Python', 'C++', 'C#']
        },
        {
          title: 'Железо',
          kind: 'hw',
          items: ['ESP32', 'Arduino', '802.11']
        },
        {
          title: 'Инструменты и фреймворки',
          kind: 'sw',
          items: ['aiogram', 'NumPy', 'Docker', 'SQLite', 'Git', 'Linux', 'PostgreSQL']
        }
      ]
    },
    contact: {
      title: 'Контакты',
      telegram: 'Telegram',
      github: 'GitHub',
      shortlinksToggle: 'Короткие ссылки (egrai.ch)',
      shortlinksDesc: 'Нажми на любую ссылку, чтобы скопировать короткий адрес egrai.ch.',
      allShortlinksBtn: 'Все ссылки на одной странице →',
      copyBtn: 'Копировать',
      copiedToast: 'Скопировано:'
    },
    certs: {
      kicker: '~/certs',
      title: 'Сертификаты',
      sub: 'Подтверждённые вехи из программ и челленджей — каждая впаяна на свою плату.',
      verifyBtn: 'Проверить сертификат',
      pdfBtn: 'Открыть PDF',
      socketPart: 'EG-??-??????',
      socketName: 'Следующий сертификат',
      socketMeta: 'разъём зарезервирован · пайка продолжается',
      socketDesc: 'Следующий уже на столе. Это посадочное место останется на плате, пока он не выйдет в релиз.'
    },
    linksPage: {
      kicker: '~/links',
      title: 'Короткие ссылки',
      sub: 'Быстрые редиректы через egrai.ch — копируй в один клик или открывай напрямую.',
      searchPlaceholder: 'Поиск по ссылкам (например: tg, paper, github)...',
      allGroups: 'Все',
      groups: {
        contact: 'Связь',
        dev: 'Разработка и наука',
        social: 'Соцсети',
        docs: 'Документы и сертификаты',
        fun: 'Дополнительно'
      },
      copyShort: 'Копировать egrai.ch',
      openTarget: 'Открыть',
      empty: 'По вашему запросу ничего не найдено.'
    },
    palette: {
      placeholder: 'Поиск по страницам, проектам, тегам и ссылкам…',
      hint: 'Навигация, копирование egrai.ch, фильтры и режим графики',
      close: 'Esc',
      groups: {
        nav: 'Навигация',
        links: 'Короткие ссылки (egrai.ch)',
        projects: 'Проекты',
        settings: 'Настройки'
      },
      tierLabel: 'Графика:',
      tiers: {
        auto: 'Авто',
        high: 'High (WebGL2)',
        medium: 'Medium (2D)',
        low: 'Low (Статика)'
      }
    },
    footer: {
      status: 'открыт к предложениям',
      linksLabel: 'Короткие ссылки',
      certsLabel: 'Сертификаты',
      llmsLabel: 'llms.txt'
    }
  }
} as const;
