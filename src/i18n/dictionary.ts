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
    readonly greeting: string;
    readonly name: string;
    readonly role: string;
    readonly summary: string;
    readonly hireMe: string;
    readonly downloadCv: string;
    readonly portraitAlt: string;
    readonly portraitAria: string;
    readonly stats: readonly {
      readonly value: string;
      readonly label: string;
    }[];
  };
  readonly services: {
    readonly title: string;
    readonly subtitle: string;
    readonly items: readonly {
      readonly id: 'frontend' | 'react' | 'ui' | 'js' | 'ts' | 'perf';
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly about: {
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
    readonly rights: string;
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
        services: 'Services',
        about: 'About me',
        portfolio: 'Portfolio',
        contactme: 'Contact me',
      },
      hireMe: 'Hire Me',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Switch language',
    },
    hero: {
      greeting: 'Hi, I am',
      name: 'Mateev Ular',
      role: 'FRONTEND DEVELOPER',
      summary:
        'I build fast web interfaces, SPAs, and Telegram Mini Apps with React and TypeScript.',
      hireMe: 'Hire Me',
      downloadCv: 'Download CV',
      portraitAlt: 'Portrait of Mateev Ular',
      portraitAria: 'Message Mateev Ular on Telegram (@Merts228)',
      stats: [
        { value: '5+', label: 'Shipped Projects' },
        { value: 'React / TS', label: 'Core Stack' },
        { value: 'EN / RU', label: 'Communication' },
      ],
    },
    services: {
      title: 'My Skills',
      subtitle:
        'Frontend engineering focused on maintainable code, clear state, and responsive interfaces.',
      items: [
        {
          id: 'frontend',
          title: 'Frontend Development',
          description:
            'Structured React & TypeScript interfaces with clean component boundaries and predictable state.',
        },
        {
          id: 'react',
          title: 'React & Mini Apps',
          description:
            'Interactive SPAs and Telegram Mini Apps connected to bots, user dashboards, and payment flows.',
        },
        {
          id: 'ui',
          title: 'UI Development',
          description:
            'Responsive HTML, CSS, and Tailwind layouts checked from 360px mobile screens to wide desktops.',
        },
        {
          id: 'js',
          title: 'API & Client Logic',
          description:
            'REST API integration, form validation, async flows, and clear loading, empty, and error states.',
        },
        {
          id: 'ts',
          title: 'TypeScript',
          description:
            'Strict static typing for API contracts, forms, and state so bugs get caught before production.',
        },
        {
          id: 'perf',
          title: 'Performance',
          description:
            'Lean bundles, clean rendering, accessible contrast, and smooth interactions across devices.',
        },
      ],
    },
    about: {
      title: 'About Me',
      lead: "I'm Mateev Ular, a frontend developer from Kyrgyzstan working with React, TypeScript, and Telegram Mini Apps.",
      body: 'I prefer straightforward code over unnecessary abstractions: readable components, handled edge states, and layouts tested on real phones and laptops.',
      principlesTitle: 'How I work',
      principles: [
        'Clean spacing and typography without visual clutter',
        'Strict TypeScript and minimal dependencies',
        'Responsive layouts tested from 360px to desktop',
        'Direct communication in Telegram or email',
      ],
      stackTitle: 'Core Stack',
      locationLabel: 'Location',
      locationValue: 'Kyrgyzstan (UTC+6) · Remote',
      focusLabel: 'Focus',
      focusValue: 'React, TypeScript, Tailwind CSS, Telegram Mini Apps',
    },
    portfolio: {
      title: 'Portfolio',
      subtitle: 'Selected commercial products, learning platforms, and web services.',
      filterAll: 'All',
      filterPublished: 'Published',
      badgeComingSoon: 'Soon',
      viewCode: 'GitHub',
      liveDemo: 'Open Project',
      slotHint: 'Upcoming project',
      emptyTitle: 'No projects match this filter',
      emptyDescription: 'Pick another tag or reset the filter to view all projects.',
      emptyReset: 'Show all projects',
      emptyCta: 'Contact me',
    },
    contact: {
      title: 'Contact Me',
      subtitle:
        'Have a project or question? Fill in the form to open a pre-filled Telegram chat, or reach out directly.',
      directTitle: 'Direct contacts',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      copyFailed: 'Copy failed',
      telegramLabel: 'Telegram',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      githubLabel: 'GitHub',
      formTitle: 'Send a message',
      nameLabel: 'Your name',
      namePlaceholder: 'Alex Morgan',
      emailInputLabel: 'Your email',
      emailPlaceholder: 'alex@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Briefly describe your task, stack, or timeline...',
      cvPrefillMessage: 'Hi Ular! Could you share your latest CV?',
      submit: 'Send via Telegram',
      openTelegramAgain: 'Open Telegram (@Merts228)',
      copyRequestText: 'Copy request text',
      copiedRequestText: 'Request copied!',
      successTelegramTitle: 'Telegram chat opened (@Merts228)',
      successTelegramBody:
        'A pre-filled chat opened in a new tab. If the popup was blocked, use the button below or copy the message text.',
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
      rights: '© 2026 Mateev Ular. All rights reserved.',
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
        portfolio: 'Портфолио',
        contactme: 'Контакты',
      },
      hireMe: 'Связаться',
      openMenu: 'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      languageLabel: 'Переключить язык',
    },
    hero: {
      greeting: 'Привет, я',
      name: 'Матеев Улар',
      role: 'FRONTEND DEVELOPER',
      summary:
        'Делаю быстрые веб-интерфейсы, SPA и Telegram Mini Apps на React и TypeScript.',
      hireMe: 'Связаться',
      downloadCv: 'Скачать CV',
      portraitAlt: 'Портрет Матеева Улара',
      portraitAria: 'Написать Матееву Улару в Telegram (@Merts228)',
      stats: [
        { value: '5+', label: 'Проектов' },
        { value: 'React / TS', label: 'Основной стек' },
        { value: 'EN / RU', label: 'Языки' },
      ],
    },
    services: {
      title: 'Мои навыки',
      subtitle:
        'Фронтенд-разработка с акцентом на понятный код, предсказуемое состояние и чистый адаптив.',
      items: [
        {
          id: 'frontend',
          title: 'Frontend-разработка',
          description:
            'Структурированные интерфейсы на React и TypeScript с чистой архитектурой компонентов.',
        },
        {
          id: 'react',
          title: 'React и Mini Apps',
          description:
            'Интерактивные SPA и Telegram Mini Apps со связкой с ботами, личными кабинетами и оплатами.',
        },
        {
          id: 'ui',
          title: 'Адаптивный UI',
          description:
            'Вёрстка на HTML, CSS и Tailwind, проверенная от экранов 360px до широких мониторов.',
        },
        {
          id: 'js',
          title: 'API и логика',
          description:
            'Интеграция REST API, валидация форм, обработка состояний загрузки, пустых списков и ошибок.',
        },
        {
          id: 'ts',
          title: 'TypeScript',
          description:
            'Строгая типизация контрактов API, форм и состояния — меньше багов на этапе сборки.',
        },
        {
          id: 'perf',
          title: 'Производительность',
          description:
            'Лёгкая сборка, быстрый рендер, читаемый контраст и плавная работа на реальных устройствах.',
        },
      ],
    },
    about: {
      title: 'Обо мне',
      lead: 'Я Матеев Улар, frontend-разработчик из Кыргызстана. Работаю с React, TypeScript и Telegram Mini Apps.',
      body: 'Предпочитаю простой и понятный код без лишних обёрток: читаемые компоненты, проработанные крайние состояния и вёрстку, которая не разваливается на телефонах и ноутбуках.',
      principlesTitle: 'Как я работаю',
      principles: [
        'Чистая вёрстка и иерархия без визуального шума',
        'Строгий TypeScript и минимум лишних зависимостей',
        'Адаптив от 360px до десктопа',
        'Прямая и быстрая связь в Telegram или по почте',
      ],
      stackTitle: 'Основной стек',
      locationLabel: 'Локация',
      locationValue: 'Кыргызстан (UTC+6) · Удалённо',
      focusLabel: 'Фокус',
      focusValue: 'React, TypeScript, Tailwind CSS, Telegram Mini Apps',
    },
    portfolio: {
      title: 'Портфолио',
      subtitle: 'Реальные коммерческие продукты, образовательные платформы и веб-сервисы.',
      filterAll: 'Все',
      filterPublished: 'Опубликованные',
      badgeComingSoon: 'Скоро',
      viewCode: 'GitHub',
      liveDemo: 'Открыть проект',
      slotHint: 'Скоро в релизе',
      emptyTitle: 'По этому фильтру проектов нет',
      emptyDescription: 'Выберите другой тег или сбросьте фильтр, чтобы увидеть все проекты.',
      emptyReset: 'Показать все проекты',
      emptyCta: 'Связаться',
    },
    contact: {
      title: 'Связаться со мной',
      subtitle:
        'Есть задача или вопрос? Заполните форму — откроется чат в Telegram с готовым текстом, или напишите напрямую.',
      directTitle: 'Прямые контакты',
      copyEmail: 'Копировать email',
      copiedEmail: 'Скопировано!',
      copyFailed: 'Не удалось скопировать',
      telegramLabel: 'Telegram',
      emailLabel: 'Почта',
      phoneLabel: 'Телефон',
      githubLabel: 'GitHub',
      formTitle: 'Написать сообщение',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Алексей Смирнов',
      emailInputLabel: 'Ваш email',
      emailPlaceholder: 'alex@example.com',
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Коротко опишите задачу, стек или сроки...',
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
      rights: '© 2026 Матеев Улар. Все права защищены.',
    },
  },
};
