export const LOCALES = ['en', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];

export type LocalizedText = Readonly<Record<Locale, string>>;

export type NavSectionId = 'home' | 'services' | 'about' | 'portfolio' | 'contactme';

export interface Dictionary {
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly skipToContent: string;
  };
  readonly nav: {
    readonly items: Readonly<Record<NavSectionId, string>>;
    readonly hireMe: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    readonly languageLabel: string;
  };
  readonly hero: {
    readonly availability: string;
    readonly name: string;
    readonly roleTop: string;
    readonly roleBottom: string;
    readonly summary: string;
    readonly hireMe: string;
    readonly downloadCv: string;
    readonly requestCv: string;
    readonly portraitAlt: string;
    readonly portraitAria: string;
    readonly pillars: readonly {
      readonly value: string;
      readonly label: string;
    }[];
  };
  readonly services: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly items: readonly {
      readonly id: 'frontend' | 'react' | 'ui' | 'js' | 'ts' | 'perf';
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly about: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly body: string;
    readonly principlesTitle: string;
    readonly principles: readonly string[];
    readonly stackTitle: string;
    readonly locationLabel: string;
    readonly locationValue: string;
    readonly focusLabel: string;
    readonly focusValue: string;
  };
  readonly portfolio: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly filterAll: string;
    readonly filterPublished: string;
    readonly badgeComingSoon: string;
    readonly viewCode: string;
    readonly liveDemo: string;
    readonly slotHint: string;
    readonly emptyTitle: string;
    readonly emptyDescription: string;
    readonly emptyReset: string;
    readonly emptyCta: string;
  };
  readonly contact: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly directTitle: string;
    readonly copyEmail: string;
    readonly copiedEmail: string;
    readonly copyFailed: string;
    readonly telegramLabel: string;
    readonly emailLabel: string;
    readonly phoneLabel: string;
    readonly githubLabel: string;
    readonly formTitle: string;
    readonly nameLabel: string;
    readonly namePlaceholder: string;
    readonly emailInputLabel: string;
    readonly emailPlaceholder: string;
    readonly messageLabel: string;
    readonly messagePlaceholder: string;
    readonly cvPrefillMessage: string;
    readonly submit: string;
    readonly openTelegramAgain: string;
    readonly copyRequestText: string;
    readonly copiedRequestText: string;
    readonly successTelegramTitle: string;
    readonly successTelegramBody: string;
    readonly sendAnother: string;
    readonly errors: {
      readonly nameRequired: string;
      readonly nameShort: string;
      readonly emailRequired: string;
      readonly emailInvalid: string;
      readonly messageRequired: string;
      readonly messageShort: string;
    };
  };
  readonly footer: {
    readonly tagline: string;
    readonly rights: string;
    readonly backToTop: string;
  };
}

export const DICTIONARY: Readonly<Record<Locale, Dictionary>> = {
  en: {
    meta: {
      title: 'ULAR. — Mateev Ular | Frontend Developer',
      description:
        'Portfolio of Mateev Ular — Frontend Developer building React, TypeScript, and Telegram Mini App interfaces.',
      skipToContent: 'Skip to main content',
    },
    nav: {
      items: {
        home: 'Home',
        services: 'Skills',
        about: 'About',
        portfolio: 'Work',
        contactme: 'Contact',
      },
      hireMe: 'Hire Me',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Switch language',
    },
    hero: {
      availability: 'Available for projects',
      name: 'Mateev Ular',
      roleTop: 'Frontend',
      roleBottom: 'Developer.',
      summary:
        'I build fast web interfaces, SPAs, and Telegram Mini Apps with React and TypeScript. Clean architecture, sharp layouts, and responsive UX without bloat.',
      hireMe: 'Hire Me',
      downloadCv: 'Download CV',
      requestCv: 'Request CV',
      portraitAlt: 'Portrait of Mateev Ular, Frontend Developer',
      portraitAria: 'Message Mateev Ular on Telegram (@Merts228)',
      pillars: [
        { value: 'React · TS', label: 'Typed frontend systems' },
        { value: '360px – 4K', label: 'Tested responsive grid' },
        { value: 'Mini Apps', label: 'Telegram web products' },
      ],
    },
    services: {
      eyebrow: 'Skills',
      title: 'What I build',
      subtitle:
        'Frontend engineering focused on maintainable code, clear state, and interfaces that stay fast on real devices.',
      items: [
        {
          id: 'frontend',
          title: 'React Architecture',
          description:
            'Clean component boundaries and predictable state that hold up as features grow.',
        },
        {
          id: 'ts',
          title: 'Strict TypeScript',
          description:
            'Typed API contracts, forms, and domain models that catch bugs before runtime.',
        },
        {
          id: 'ui',
          title: 'Responsive UI & CSS',
          description:
            '4px/8px spatial grids from 360px phones to 4K monitors with WCAG AA contrast and keyboard nav.',
        },
        {
          id: 'react',
          title: 'Telegram Mini Apps',
          description:
            'In-app Telegram web interfaces wired to bots, user dashboards, and payment flows.',
        },
        {
          id: 'js',
          title: 'API & Client Logic',
          description:
            'REST integrations, client validation, async flows, and proper loading, empty, and error states.',
        },
        {
          id: 'perf',
          title: 'Performance & Motion',
          description:
            'Lean bundles, zero unnecessary re-renders, and 60fps transitions respecting reduced motion.',
        },
      ],
    },
    about: {
      eyebrow: 'About',
      title: 'Interfaces built to hold up in production',
      lead: "I'm Mateev Ular, a frontend developer from Kyrgyzstan working with React, TypeScript, and Telegram Mini Apps.",
      body: 'I prefer direct code over premature abstractions: clear component structure, honest edge states (loading, empty, error), and layouts checked on real mobile screens and wide displays.',
      principlesTitle: 'Working principles',
      principles: [
        '4px/8px spacing grid and clear typographic hierarchy',
        'Strict TypeScript with minimal runtime dependencies',
        'Responsive layouts tested from 360px to ultrawide displays',
        'Direct communication in Telegram without layers of delay',
      ],
      stackTitle: 'Stack',
      locationLabel: 'Location',
      locationValue: 'Kyrgyzstan (UTC+6) · Remote',
      focusLabel: 'Primary Focus',
      focusValue: 'React, TypeScript, Tailwind CSS, Telegram Mini Apps',
    },
    portfolio: {
      eyebrow: 'Selected Work',
      title: 'Projects',
      subtitle:
        'Commercial products, educational platforms, and community tools. Filter by stack or domain.',
      filterAll: 'All',
      filterPublished: 'Published',
      badgeComingSoon: 'Soon',
      viewCode: 'GitHub',
      liveDemo: 'Open Project',
      slotHint: 'Upcoming project',
      emptyTitle: 'No projects match this filter',
      emptyDescription: 'Pick another tag or reset the filter to view all projects.',
      emptyReset: 'Show all projects',
      emptyCta: 'Discuss a project',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Start a conversation',
      subtitle:
        'Need a frontend developer for a product, landing page, or Telegram Mini App? Fill in the form to open a pre-filled Telegram chat, or reach out directly.',
      directTitle: 'Direct links',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      copyFailed: 'Copy failed',
      telegramLabel: 'Telegram',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      githubLabel: 'GitHub',
      formTitle: 'Quick brief',
      nameLabel: 'Your name',
      namePlaceholder: 'Alex Morgan',
      emailInputLabel: 'Your email',
      emailPlaceholder: 'alex@example.com',
      messageLabel: 'Project details',
      messagePlaceholder: 'Briefly describe the task, stack, or timeline...',
      cvPrefillMessage: 'Hi Ular! Could you share your latest CV?',
      submit: 'Send via Telegram',
      openTelegramAgain: 'Open Telegram (@Merts228)',
      copyRequestText: 'Copy request text',
      copiedRequestText: 'Request copied!',
      successTelegramTitle: 'Telegram chat opened (@Merts228)',
      successTelegramBody:
        'A pre-filled chat opened in a new tab. If the popup was blocked, open Telegram below or copy the message text.',
      sendAnother: 'Send another',
      errors: {
        nameRequired: 'Enter your name.',
        nameShort: 'At least 2 characters.',
        emailRequired: 'Enter your email.',
        emailInvalid: 'Enter a valid email.',
        messageRequired: 'Write a short message.',
        messageShort: 'At least 10 characters.',
      },
    },
    footer: {
      tagline: 'Frontend Developer · React & TypeScript',
      rights: '© 2026 Mateev Ular',
      backToTop: 'Top',
    },
  },
  ru: {
    meta: {
      title: 'ULAR. — Матеев Улар | Frontend-разработчик',
      description:
        'Портфолио Матеева Улара — Frontend-разработчик: React, TypeScript, Tailwind CSS и Telegram Mini Apps.',
      skipToContent: 'Перейти к основному содержимому',
    },
    nav: {
      items: {
        home: 'Главная',
        services: 'Навыки',
        about: 'Обо мне',
        portfolio: 'Проекты',
        contactme: 'Контакты',
      },
      hireMe: 'Связаться',
      openMenu: 'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      languageLabel: 'Переключить язык',
    },
    hero: {
      availability: 'Открыт к проектам',
      name: 'Матеев Улар',
      roleTop: 'Frontend-',
      roleBottom: 'разработчик.',
      summary:
        'Делаю быстрые веб-интерфейсы, SPA и Telegram Mini Apps на React и TypeScript. Чистая архитектура, точная вёрстка и живой UX без лишнего веса.',
      hireMe: 'Связаться',
      downloadCv: 'Скачать CV',
      requestCv: 'Запросить CV',
      portraitAlt: 'Портрет Матеева Улара, Frontend-разработчика',
      portraitAria: 'Написать Матееву Улару в Telegram (@Merts228)',
      pillars: [
        { value: 'React · TS', label: 'Типизированный фронтенд' },
        { value: '360px – 4K', label: 'Честный адаптив' },
        { value: 'Mini Apps', label: 'Веб-сервисы в Telegram' },
      ],
    },
    services: {
      eyebrow: 'Навыки',
      title: 'Что я делаю',
      subtitle:
        'Инженерный подход к фронтенду: понятный код, предсказуемое состояние и интерфейсы, которые не тормозят на реальных устройствах.',
      items: [
        {
          id: 'frontend',
          title: 'Архитектура на React',
          description:
            'Проектирую структуру компонентов и состояние так, чтобы продукт рос без переписывания.',
        },
        {
          id: 'ts',
          title: 'Строгий TypeScript',
          description:
            'Типизирую API, формы и данные на этапе сборки — меньше багов в проде и ясные контракты.',
        },
        {
          id: 'ui',
          title: 'Адаптивный UI и CSS',
          description:
            'Вёрстка по сетке 4px/8px от 360px до 4K с читаемым контрастом WCAG AA и поддержкой клавиатуры.',
        },
        {
          id: 'react',
          title: 'Telegram Mini Apps',
          description:
            'Встроенные веб-приложения в Telegram с личными кабинетами, биллингом и связкой с ботами.',
        },
        {
          id: 'js',
          title: 'API и клиентская логика',
          description:
            'Интеграция REST API, валидация форм, обработка состояний загрузки, пустых списков и ошибок.',
        },
        {
          id: 'perf',
          title: 'Скорость и моушен',
          description:
            'Лёгкий бандл, отсутствие лишних рендеров и плавные 60fps-анимации с поддержкой reduced-motion.',
        },
      ],
    },
    about: {
      eyebrow: 'Обо мне',
      title: 'Пишу интерфейсы, которыми удобно пользоваться',
      lead: 'Я Матеев Улар, frontend-разработчик из Кыргызстана. Работаю с React, TypeScript и Telegram Mini Apps.',
      body: 'В работе ценю конкретику: чистый код без лишних обёрток, проработанные крайние состояния (загрузка, пусто, ошибка) и адаптив, проверенный на реальных телефонах и широких мониторах.',
      principlesTitle: 'Принципы работы',
      principles: [
        'Сетка 4px/8px и чёткая иерархия типографики',
        'Строгий TypeScript и минимум лишних зависимостей',
        'Адаптив, проверенный от 360px до широких 4K-экранов',
        'Прямая связь в Telegram без долгих согласований',
      ],
      stackTitle: 'Стек',
      locationLabel: 'Локация',
      locationValue: 'Кыргызстан (UTC+6) · Удалённо',
      focusLabel: 'Основной фокус',
      focusValue: 'React, TypeScript, Tailwind CSS, Telegram Mini Apps',
    },
    portfolio: {
      eyebrow: 'Избранное',
      title: 'Проекты',
      subtitle:
        'Коммерческие продукты, образовательные сервисы и веб-платформы. Фильтруйте по стеку и направлениям.',
      filterAll: 'Все',
      filterPublished: 'Опубликованные',
      badgeComingSoon: 'Скоро',
      viewCode: 'GitHub',
      liveDemo: 'Открыть проект',
      slotHint: 'Скоро в релизе',
      emptyTitle: 'По этому фильтру проектов нет',
      emptyDescription: 'Выберите другой тег или сбросьте фильтр, чтобы увидеть все проекты.',
      emptyReset: 'Показать все проекты',
      emptyCta: 'Обсудить задачу',
    },
    contact: {
      eyebrow: 'Контакты',
      title: 'Обсудить задачу',
      subtitle:
        'Нужен фронтенд под продукт, лендинг или Telegram Mini App? Заполните форму — откроется чат в Telegram с готовым текстом, или напишите напрямую.',
      directTitle: 'Прямые контакты',
      copyEmail: 'Копировать email',
      copiedEmail: 'Скопировано!',
      copyFailed: 'Не удалось скопировать',
      telegramLabel: 'Telegram',
      emailLabel: 'Почта',
      phoneLabel: 'Телефон',
      githubLabel: 'GitHub',
      formTitle: 'Коротко о задаче',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Алексей Смирнов',
      emailInputLabel: 'Ваш email',
      emailPlaceholder: 'alex@example.com',
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Опишите задачу, стек или сроки...',
      cvPrefillMessage: 'Привет, Улар! Пришли, пожалуйста, актуальное CV.',
      submit: 'Отправить в Telegram',
      openTelegramAgain: 'Открыть Telegram (@Merts228)',
      copyRequestText: 'Скопировать текст заявки',
      copiedRequestText: 'Текст скопирован!',
      successTelegramTitle: 'Чат в Telegram открыт (@Merts228)',
      successTelegramBody:
        'Диалог с готовым текстом открыт в новой вкладке. Если браузер заблокировал окно — откройте Telegram по кнопке или скопируйте текст заявки.',
      sendAnother: 'Написать ещё',
      errors: {
        nameRequired: 'Укажите имя.',
        nameShort: 'Минимум 2 символа.',
        emailRequired: 'Укажите email.',
        emailInvalid: 'Введите корректный email.',
        messageRequired: 'Напишите сообщение.',
        messageShort: 'Минимум 10 символов.',
      },
    },
    footer: {
      tagline: 'Frontend-разработчик · React и TypeScript',
      rights: '© 2026 Матеев Улар',
      backToTop: 'Наверх',
    },
  },
};
