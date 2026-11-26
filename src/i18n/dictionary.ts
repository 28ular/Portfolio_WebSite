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
    readonly greeting: string;
    readonly name: string;
    readonly role: string;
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
    readonly caseLabel: string;
    readonly badgeComingSoon: string;
    readonly badgeLive: string;
    readonly viewCode: string;
    readonly liveDemo: string;
    readonly slotHint: string;
    readonly previewFallback: string;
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
    readonly submitting: string;
    readonly retry: string;
    readonly fallbackMailto: string;
    readonly fallbackTelegram: string;
    readonly successEndpointTitle: string;
    readonly successEndpointBody: string;
    readonly successMailtoTitle: string;
    readonly successMailtoBody: string;
    readonly sendAnother: string;
    readonly errors: {
      readonly nameRequired: string;
      readonly nameShort: string;
      readonly emailRequired: string;
      readonly emailInvalid: string;
      readonly messageRequired: string;
      readonly messageShort: string;
      readonly submitFailed: string;
      readonly networkTimeout: string;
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
        'Portfolio of Mateev Ular — Frontend Developer specializing in React, TypeScript, Tailwind CSS, responsive interfaces, and web performance.',
      skipToContent: 'Skip to main content',
    },
    nav: {
      items: {
        home: 'Home',
        services: 'Skills',
        about: 'About',
        portfolio: 'Portfolio',
        contactme: 'Contact',
      },
      hireMe: 'Hire Me',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Switch language',
    },
    hero: {
      availability: 'Open for frontend projects',
      greeting: 'Hi, I am',
      name: 'Mateev Ular',
      role: 'Frontend Developer',
      summary:
        'I build fast, accessible, and responsive web interfaces with React, TypeScript, and Tailwind CSS — focused on clean architecture and reliable UX.',
      hireMe: 'Hire Me',
      downloadCv: 'Download CV',
      requestCv: 'Request CV',
      portraitAlt: 'Portrait of Mateev Ular, Frontend Developer',
      portraitAria: 'Message Mateev Ular on Telegram (@Merts228)',
      pillars: [
        { value: 'React + TS', label: 'Typed UI architecture' },
        { value: '360px – 4K', label: 'Mobile-first responsive' },
        { value: 'WCAG AA', label: 'Accessible & fast UX' },
      ],
    },
    services: {
      eyebrow: 'Capabilities',
      title: 'My Skills',
      subtitle:
        'Focused on building modern, responsive, and maintainable frontend applications with clean code and attention to interface details.',
      items: [
        {
          id: 'frontend',
          title: 'Frontend Architecture',
          description:
            'Structured React & TypeScript interfaces with predictable state, clean component boundaries, and long-term maintainability.',
        },
        {
          id: 'react',
          title: 'React Development',
          description:
            'Interactive single-page applications built with modern React hooks, composition patterns, and zero unnecessary re-renders.',
        },
        {
          id: 'ui',
          title: 'Responsive UI & CSS',
          description:
            '4px/8px spatial grids, crisp typography, accessible contrast, and pixel-accurate layouts from 360px mobile screens to 4K monitors.',
        },
        {
          id: 'js',
          title: 'API & Client Logic',
          description:
            'Reliable client-side validation, async flows, error handling, and clean integration with REST APIs and third-party services.',
        },
        {
          id: 'ts',
          title: 'Strict TypeScript',
          description:
            'End-to-end type safety with discriminated unions, narrow data contracts, and zero runtime overhead.',
        },
        {
          id: 'perf',
          title: 'Performance & A11y',
          description:
            'Fast initial loads, semantic HTML, full keyboard navigation, and reduced-motion support across devices.',
        },
      ],
    },
    about: {
      eyebrow: 'About Me',
      title: 'Engineering interfaces that feel effortless',
      lead: 'I am Mateev Ular, a frontend developer focused on turning ideas and designs into clean, responsive web products.',
      body: 'I value clarity over complexity: readable TypeScript, well-structured components, honest UX states (loading, empty, error), and layouts that work reliably on real devices rather than only on a single desktop viewport.',
      principlesTitle: 'How I work',
      principles: [
        'Mobile-first layouts on a strict 4px/8px spacing system',
        'Strict TypeScript data contracts and minimal dependencies',
        'Complete UI states: loading, empty, error, active, and focus-visible',
        'Fast communication and transparent delivery in Telegram or email',
      ],
      stackTitle: 'Core Stack',
      locationLabel: 'Location',
      locationValue: 'Kyrgyzstan (UTC+6) · Remote',
      focusLabel: 'Primary Focus',
      focusValue: 'React, TypeScript, Tailwind CSS, Vite',
    },
    portfolio: {
      eyebrow: 'Selected Work',
      title: 'Portfolio',
      subtitle:
        'Commercial, educational, and social-impact products built across web, Telegram Mini Apps, and full-stack platforms. Filter by stack or domain.',
      filterAll: 'All',
      filterPublished: 'Published',
      caseLabel: 'Case',
      badgeComingSoon: 'Coming soon',
      badgeLive: 'Published',
      viewCode: 'GitHub',
      liveDemo: 'Open Project',
      slotHint: 'Project slot ready — will be published soon',
      previewFallback: 'Preview unavailable',
      emptyTitle: 'No projects match this filter yet',
      emptyDescription:
        'Try another category or reset the active filter to browse all showcased projects.',
      emptyReset: 'Show all projects',
      emptyCta: 'Discuss a project',
    },
    contact: {
      eyebrow: 'Get In Touch',
      title: 'Contact Me',
      subtitle:
        'Have a frontend task, landing page, or React/TypeScript product in mind? Send a message or reach out directly via Telegram.',
      directTitle: 'Direct channels',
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
      messageLabel: 'Project details',
      messagePlaceholder: 'Tell me briefly about your project, timeline, or question...',
      cvPrefillMessage: 'Hi Ular! Could you please share your latest CV / resume?',
      submit: 'Send Message',
      submitting: 'Sending...',
      retry: 'Try again',
      fallbackMailto: 'Open in Email app',
      fallbackTelegram: 'Message on Telegram',
      successEndpointTitle: 'Message sent',
      successEndpointBody: 'Thanks for reaching out! I will reply as soon as possible.',
      successMailtoTitle: 'Email draft ready',
      successMailtoBody:
        'Your mail client was opened with the pre-filled message. If it did not open, copy the email or message me on Telegram.',
      sendAnother: 'Send another message',
      errors: {
        nameRequired: 'Please enter your name.',
        nameShort: 'Name must be at least 2 characters.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Enter a valid email address.',
        messageRequired: 'Please write a short message.',
        messageShort: 'Message must be at least 10 characters.',
        submitFailed: 'Could not send the form right now. Retry or use a direct channel below.',
        networkTimeout: 'Request timed out. Check your connection or use a direct channel below.',
      },
    },
    footer: {
      tagline: 'Frontend Developer · React & TypeScript',
      rights: '© 2026 Mateev Ular. All rights reserved.',
      backToTop: 'Back to top',
    },
  },
  ru: {
    meta: {
      title: 'ULAR. — Матеев Улар | Frontend-разработчик',
      description:
        'Портфолио Матеева Улара — Frontend-разработчика: React, TypeScript, Tailwind CSS, адаптивная вёрстка и быстрые веб-интерфейсы.',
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
      availability: 'Открыт к проектам и задачам',
      greeting: 'Привет, я',
      name: 'Матеев Улар',
      role: 'Frontend-разработчик',
      summary:
        'Разрабатываю быстрые, адаптивные и доступные веб-интерфейсы на React, TypeScript и Tailwind CSS — с акцентом на чистую архитектуру и понятный UX.',
      hireMe: 'Связаться',
      downloadCv: 'Скачать резюме',
      requestCv: 'Запросить резюме',
      portraitAlt: 'Портрет Матеева Улара, Frontend-разработчика',
      portraitAria: 'Написать Матееву Улару в Telegram (@Merts228)',
      pillars: [
        { value: 'React + TS', label: 'Типизированная архитектура' },
        { value: '360px – 4K', label: 'Честный адаптив' },
        { value: 'WCAG AA', label: 'Доступность и скорость' },
      ],
    },
    services: {
      eyebrow: 'Компетенции',
      title: 'Мои навыки',
      subtitle:
        'Создаю современные и поддерживаемые фронтенд-приложения с чистой структурой кода и вниманием к деталям интерфейса.',
      items: [
        {
          id: 'frontend',
          title: 'Архитектура фронтенда',
          description:
            'Продуманная структура компонентов на React и TypeScript с предсказуемым состоянием и лёгкой масштабируемостью.',
        },
        {
          id: 'react',
          title: 'Разработка на React',
          description:
            'Интерактивные SPA-интерфейсы на современных хуках, композиции компонентов и без лишних ре-рендеров.',
        },
        {
          id: 'ui',
          title: 'Адаптивный UI и CSS',
          description:
            'Сетка 4px/8px, аккуратная типографика, высокий контраст и точная вёрстка от 360px на смартфоне до 4K-экранов.',
        },
        {
          id: 'js',
          title: 'Логика и API-интеграции',
          description:
            'Валидация форм, надёжная обработка асинхронных запросов, ошибок и интеграция с внешними REST API.',
        },
        {
          id: 'ts',
          title: 'Строгий TypeScript',
          description:
            'Типобезопасные контракты данных, discriminated unions и проверка типов на этапе сборки без лишнего оверхеда.',
        },
        {
          id: 'perf',
          title: 'Скорость и доступность',
          description:
            'Оптимизация загрузки, семантический HTML, навигация с клавиатуры и поддержка prefers-reduced-motion.',
        },
      ],
    },
    about: {
      eyebrow: 'Обо мне',
      title: 'Делаю интерфейсы понятными и надёжными',
      lead: 'Я Матеев Улар — frontend-разработчик, превращающий идеи и макеты в аккуратные, быстрые веб-продукты.',
      body: 'Ставлю простоту и качество выше переусложнения: строгий TypeScript, чистые компоненты, проработанные состояния интерфейса (загрузка, пустой список, ошибка) и адаптив, который одинаково хорошо работает на реальных устройствах.',
      principlesTitle: 'Принципы работы',
      principles: [
        'Mobile-first вёрстка по единой сетке отступов 4px/8px',
        'Строгий TypeScript и минимум лишних зависимостей',
        'Все состояния UI: loading, empty, error, active и focus-visible',
        'Быстрая связь и прозрачный прогресс в Telegram или по почте',
      ],
      stackTitle: 'Основной стек',
      locationLabel: 'Локация',
      locationValue: 'Кыргызстан (UTC+6) · Удалённо',
      focusLabel: 'Фокус',
      focusValue: 'React, TypeScript, Tailwind CSS, Vite',
    },
    portfolio: {
      eyebrow: 'Проекты',
      title: 'Портфолио',
      subtitle:
        'Коммерческие, образовательные и социальные продукты в вебе и Telegram Mini Apps. Используйте фильтры по направлениям и технологиям.',
      filterAll: 'Все',
      filterPublished: 'Опубликованные',
      caseLabel: 'Кейс',
      badgeComingSoon: 'Скоро',
      badgeLive: 'Опубликован',
      viewCode: 'GitHub',
      liveDemo: 'Открыть проект',
      slotHint: 'Слот подготовлен — проект скоро появится здесь',
      previewFallback: 'Превью недоступно',
      emptyTitle: 'По этому фильтру проектов пока нет',
      emptyDescription:
        'Попробуйте другую категорию или сбросьте фильтр, чтобы увидеть все проекты витрины.',
      emptyReset: 'Показать все проекты',
      emptyCta: 'Обсудить проект',
    },
    contact: {
      eyebrow: 'Обратная связь',
      title: 'Связаться со мной',
      subtitle:
        'Есть задача по фронтенду, лендингу или интерфейсу на React/TypeScript? Оставь сообщение в форме или напиши в Telegram.',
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
      messagePlaceholder: 'Коротко опишите задачу, сроки или вопрос...',
      cvPrefillMessage: 'Привет, Улар! Можешь, пожалуйста, прислать актуальное резюме (CV)?',
      submit: 'Отправить',
      submitting: 'Отправка...',
      retry: 'Повторить',
      fallbackMailto: 'Открыть в почте',
      fallbackTelegram: 'Написать в Telegram',
      successEndpointTitle: 'Сообщение отправлено',
      successEndpointBody: 'Спасибо за обращение! Отвечу в ближайшее время.',
      successMailtoTitle: 'Черновик письма готов',
      successMailtoBody:
        'Открыт ваш почтовый клиент с заполненным письмом. Если он не открылся — скопируйте email или напишите в Telegram.',
      sendAnother: 'Отправить ещё сообщение',
      errors: {
        nameRequired: 'Укажите ваше имя.',
        nameShort: 'Имя должно содержать минимум 2 символа.',
        emailRequired: 'Укажите адрес электронной почты.',
        emailInvalid: 'Введите корректный email.',
        messageRequired: 'Напишите текст сообщения.',
        messageShort: 'Сообщение должно содержать минимум 10 символов.',
        submitFailed: 'Не удалось отправить форму сейчас. Повторите попытку или напишите напрямую.',
        networkTimeout: 'Превышено время ожидания. Проверьте соединение или напишите напрямую.',
      },
    },
    footer: {
      tagline: 'Frontend-разработчик · React и TypeScript',
      rights: '© 2026 Матеев Улар. Все права защищены.',
      backToTop: 'Наверх',
    },
  },
};
