export type Lang = 'en' | 'ru';

export const copy = {
  en: {
    siteTitle: 'egraich.dev',
    homeDesc: 'Portfolio of egraich — hardware & embedded developer from Belarus. ESP32 and C++, Python bots, AI integrations.',
    homeKeywords: 'egraich, hardware engineer, embedded systems, ESP32, C++, Python, Belarus',
    certsTitle: 'Certificates — egraich.dev',
    certsDesc: 'Certificates of egraich — verified programs and challenges. Hack Club Stardance (with NASA & AMD) and more.',
    linksTitle: 'Shortlinks (egrai.ch) — egraich.dev',
    linksDesc: 'Directory of ultra-short egrai.ch/* links for egraich: Telegram, GitHub, research paper, certificates, and social profiles.',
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
      p1Mid: ' from Belarus. I started my path with Python, and now I completely focus on engineering and building projects on ',
      p1BoldHw: 'Arduino/ESP32 with C++',
      p1After: '.',
      p2Before: 'Currently, I actively develop my own pet projects, specializing in embedded systems, AI integration, and ',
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
      sub: 'Some of my projects — filter by category, tag, or sort order',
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
      shortlinksToggle: 'Ultra-short links (egrai.ch/*)',
      shortlinksDesc: 'Tap any link below to copy its ultra-short egrai.ch URL for sharing.',
      allShortlinksBtn: 'Open full /links/ directory →',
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
      title: 'Ultra-Short Links',
      sub: 'Quick-share egrai.ch/* redirects — click to copy the short URL or open the destination.',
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
      placeholder: 'Type a command, page, tag, or shortlink…',
      hint: 'Navigate, copy egrai.ch/* links, filter projects, or switch visual tier',
      close: 'Esc',
      groups: {
        nav: 'Navigation',
        links: 'Copy Shortlink (egrai.ch/*)',
        projects: 'Projects',
        settings: 'Performance & Language'
      },
      tierLabel: 'Performance tier:',
      tiers: {
        auto: 'Auto',
        high: 'High (WebGL2)',
        medium: 'Medium (2D)',
        low: 'Low (Static)'
      }
    },
    footer: {
      status: 'open to opportunities',
      linksLabel: 'Shortlinks',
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
    linksDesc: 'Каталог сверхкоротких ссылок egrai.ch/* для egraich: Telegram, GitHub, научная статья, сертификаты и соцсети.',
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
      p1Before: 'Я ',
      p1BoldAge: '-летний разработчик',
      p1Mid: ' из Беларуси. Я начинал свой путь с Python, а сейчас полностью переключился на создание проектов на ',
      p1BoldHw: 'Arduino/ESP32 на C++',
      p1After: '.',
      p2Before: 'Сейчас я активно занимаюсь разработкой собственных пет-проектов, специализируясь на встраиваемых системах, интеграции ИИ и ',
      p2BoldTg: 'Telegram',
      p2After: ' ботах.',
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
      sub: 'Некоторые из моих проектов — фильтрация по категориям, тегам и сортировка',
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
      shortlinksToggle: 'Сверхкороткие ссылки (egrai.ch/*)',
      shortlinksDesc: 'Нажми на любую ссылку ниже, чтобы в один клик скопировать короткий адрес egrai.ch.',
      allShortlinksBtn: 'Открыть всю страницу /ru/links/ →',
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
      title: 'Сверхкороткие ссылки',
      sub: 'Быстрые редиректы через egrai.ch/* — копируй короткий адрес в один клик или открывай напрямую.',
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
      placeholder: 'Введите команду, страницу, тег или короткую ссылку…',
      hint: 'Навигация, копирование egrai.ch/*, фильтр проектов и режим производительности',
      close: 'Esc',
      groups: {
        nav: 'Навигация',
        links: 'Копировать ссылку (egrai.ch/*)',
        projects: 'Проекты',
        settings: 'Производительность и язык'
      },
      tierLabel: 'Режим графики:',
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
