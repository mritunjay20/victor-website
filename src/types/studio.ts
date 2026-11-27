export type SectionId =
  | 'home'
  | 'about'
  | 'technology'
  | 'innovation'
  | 'works'
  | 'contacts';

export type NavId = 'home' | 'about' | 'works' | 'services' | 'contacts';
export type Language = 'ENG' | 'RUS';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  image: string;
  summary: string;
  outcome: string;
  architecture: string;
}

export interface TechModule {
  id: string;
  index: string;
  title: string;
  spec: string;
  description: string;
  nodes: [number, number][];
}

export interface InnovationConcept {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  principles: string[];
}

export interface StudioCopy {
  nav: Record<NavId, string>;
  hero: {
    kicker: string;
    description: string;
    cta: string;
    aiTag: string;
    neuralTag: string;
    digitalTag: string;
    emotionTag: string;
    statusTag: string;
    techTitle: string;
    techDesc: string;
    innovTitle: string;
    innovDesc: string;
  };
  about: {
    index: string;
    kicker: string;
    title: string;
    lead: string;
    pillars: { value: string; label: string }[];
    manifesto: string;
    cta: string;
  };
  technology: {
    index: string;
    kicker: string;
    title: string;
    subtitle: string;
    modules: TechModule[];
  };
  innovation: {
    index: string;
    kicker: string;
    title: string;
    concepts: InnovationConcept[];
  };
  works: {
    index: string;
    kicker: string;
    title: string;
    items: ProjectItem[];
  };
  contacts: {
    index: string;
    kicker: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    scopeLabel: string;
    messageLabel: string;
    submitLabel: string;
    successTitle: string;
    successBody: string;
    resetLabel: string;
    copyLabel: string;
    copiedLabel: string;
    backToTop: string;
  };
}

export const STUDIO_COPY: Record<Language, StudioCopy> = {
  ENG: {
    nav: {
      home: 'HOME',
      about: 'ABOUT',
      works: 'WORKS',
      services: 'SERVICES',
      contacts: 'CONTACTS',
    },
    hero: {
      kicker: 'HERE AND NOW',
      description:
        'People who think about the future, about how to improve their lives, and take action in this direction, have a plan of action.',
      cta: "LET'S GO",
      aiTag: 'ARTIFICIAL INTELLIGENCE',
      neuralTag: 'NEURAL SYSTEM',
      digitalTag: 'DIGITAL INTELLIGENCE',
      emotionTag: '3D EMOTION',
      statusTag: 'SYSTEM STATUS · ACTIVE',
      techTitle: 'TECHNOLOGY',
      techDesc: 'Explore new dimensions of technology and intelligent digital experiences.',
      innovTitle: 'INNOVATION',
      innovDesc: 'Transform possibilities into innovative solutions and futuristic experiences.',
    },
    about: {
      index: 'SECTION 01',
      kicker: 'ABOUT N:EV',
      title: 'Architecting Intelligent Realities',
      lead: 'N:EV is an independent futuristic technology and creative engineering studio designing spatial interfaces, neural software systems, and high-precision digital flagship experiences.',
      pillars: [
        { value: '2019', label: 'Studio Founded' },
        { value: '42', label: 'Deployed Systems' },
        { value: '14', label: 'International Honors' },
      ],
      manifesto:
        'We merge deterministic software architecture with three-dimensional visual emotion—transforming complex machine intelligence into calm, tactile human instruments.',
      cta: 'EXPLORE TECHNOLOGY',
    },
    technology: {
      index: 'SECTION 02',
      kicker: 'TECHNOLOGY',
      title: 'Core Computational Stack',
      subtitle:
        'Modular engineering disciplines designed to bridge real-time inference, optical rendering, and ultra-responsive web delivery.',
      modules: [
        {
          id: 'neural-core',
          index: '01',
          title: 'Neural Inference Core',
          spec: 'Sub-40ms Edge Dispatch',
          description:
            'Structured model orchestration pipelines delivering real-time telemetry, adaptive context routing, and deterministic state validation.',
          nodes: [
            [18, 62],
            [42, 34],
            [68, 52],
            [86, 26],
          ],
        },
        {
          id: 'optical-shader',
          index: '02',
          title: 'Optical Visor Shaders',
          spec: '60fps GPU Pipeline',
          description:
            'Physically based lighting, micro-surface reflections, and dark-spectrum contrast calibration engineered for smooth laptop performance.',
          nodes: [
            [20, 28],
            [48, 64],
            [72, 36],
            [88, 54],
          ],
        },
        {
          id: 'spatial-telemetry',
          index: '03',
          title: 'Spatial Interface Grid',
          spec: '4-Column Structural Matrix',
          description:
            'Precision geometric layouts combining responsive viewport scaling, accessible keyboard navigation, and zero visual clutter.',
          nodes: [
            [16, 48],
            [40, 48],
            [64, 24],
            [84, 66],
          ],
        },
      ],
    },
    innovation: {
      index: 'SECTION 03',
      kicker: 'INNOVATION',
      title: 'Experimental Digital Craft',
      concepts: [
        {
          id: 'emotion-engine',
          index: '01',
          title: '3D Emotion Architecture',
          subtitle: 'Kinetic Depth & Tactile Feedback',
          description:
            'Moving beyond flat web templates into depth-calibrated visual environments where lighting, perspective, and motion respond directly to human intent.',
          principles: [
            'GPU-composited parallax & 3D tilt physics',
            'Zero visual noise or decorative clutter',
            'Restrained electric-blue focal accents',
          ],
        },
        {
          id: 'autonomous-brand',
          index: '02',
          title: 'Autonomous Brand Systems',
          subtitle: 'Identity Engineered as Code',
          description:
            'Living typographic wordmarks, modular design tokens, and multi-language digital flagships built to scale seamlessly from desktop monitors to mobile viewports.',
          principles: [
            'Custom vector stencil typography',
            'Deterministic light & contrast balance',
            'Bilingual content architecture',
          ],
        },
        {
          id: 'edge-performance',
          index: '03',
          title: 'Zero-Friction Performance',
          subtitle: 'Cinematic Fidelity Without Bloat',
          description:
            'Every shader, mask, and transition is budgeted for ordinary hardware—respecting reduced-motion preferences while maintaining crisp studio aesthetics.',
          principles: [
            'Real asset-tracked loading sequence',
            'Lazy-loaded high-resolution previews',
            'Full keyboard & screen-reader support',
          ],
        },
      ],
    },
    works: {
      index: 'SECTION 04',
      kicker: 'PROJECTS',
      title: 'Selected Works',
      items: [
        {
          id: 'aether-os',
          index: '01',
          title: 'Aether Neural Core',
          category: 'Spatial OS · Hardware Compute',
          year: '2026',
          image: '/src/assets/images/project_aether_neural_1795701334634.jpg',
          summary:
            'Real-time cognitive cockpit and hardware interface built for autonomous robotics teams to monitor multi-agent inference.',
          outcome: '38% faster anomaly triage across 120+ active nodes.',
          architecture: 'Custom Shaders · TypeScript · Low-Latency Stream',
        },
        {
          id: 'kinetix-vision',
          index: '02',
          title: 'Kinetix Optical Visor',
          category: '3D Emotion · Industrial Design',
          year: '2025',
          image: '/src/assets/images/project_kinetix_visor_1795701335106.jpg',
          summary:
            'Interactive flagship showcase featuring photorealistic helmet optics, dynamic light refraction, and tactile spec exploration.',
          outcome: '4.6x average session depth during global product launch.',
          architecture: 'PBR Lighting · Motion Physics · Edge CDN',
        },
        {
          id: 'solaris-grid',
          index: '03',
          title: 'Solaris Spatial Grid',
          category: 'Intelligent Infrastructure',
          year: '2025',
          image: '/src/assets/images/project_solaris_grid_1795701335258.jpg',
          summary:
            'Unified command interface balancing distributed energy storage with predictive demand forecasting across Nordic microgrids.',
          outcome: '99.94% operational continuity across peak winter cycles.',
          architecture: 'Deterministic UI · Spatial Telemetry · React',
        },
      ],
    },
    contacts: {
      index: 'SECTION 05',
      kicker: 'CONTACT',
      title: 'Initiate Dialogue',
      subtitle:
        'Available for strategic partnerships in intelligent software interfaces, 3D web experiences, and digital flagship platforms.',
      nameLabel: 'FULL NAME',
      emailLabel: 'WORK EMAIL',
      scopeLabel: 'PRIMARY FOCUS',
      messageLabel: 'PROJECT BRIEF',
      submitLabel: 'TRANSMIT BRIEF',
      successTitle: 'Brief Received',
      successBody:
        'Our studio directors will review your inquiry and respond within 24 business hours.',
      resetLabel: 'SEND ANOTHER BRIEF',
      copyLabel: 'COPY EMAIL',
      copiedLabel: 'COPIED',
      backToTop: 'BACK TO TOP',
    },
  },
  RUS: {
    nav: {
      home: 'ГЛАВНАЯ',
      about: 'О СТУДИИ',
      works: 'ПРОЕКТЫ',
      services: 'УСЛУГИ',
      contacts: 'КОНТАКТЫ',
    },
    hero: {
      kicker: 'ЗДЕСЬ И СЕЙЧАС',
      description:
        'Люди, которые думают о будущем, о том, как улучшить свою жизнь и действуют в этом направлении, имеют четкий план действий.',
      cta: 'ВПЕРЁД',
      aiTag: 'ИСКУССТВЕННЫЙ ИНТЕЛЛЕКТ',
      neuralTag: 'НЕЙРОННАЯ СИСТЕМА',
      digitalTag: 'ЦИФРОВОЙ ИНТЕЛЛЕКТ',
      emotionTag: '3D ЭМОЦИЯ',
      statusTag: 'СТАТУС СИСТЕМЫ · АКТИВНА',
      techTitle: 'ТЕХНОЛОГИИ',
      techDesc: 'Откройте новые измерения технологий и интеллектуального цифрового опыта.',
      innovTitle: 'ИННОВАЦИИ',
      innovDesc: 'Превращайте возможности в передовые решения и футуристические продукты.',
    },
    about: {
      index: 'РАЗДЕЛ 01',
      kicker: 'О СТУДИИ N:EV',
      title: 'Архитектура Интеллектуальных Систем',
      lead: 'N:EV — независимая студия футуристических технологий и креативной инженерии, создающая пространственные интерфейсы и флагманские цифровые продукты.',
      pillars: [
        { value: '2019', label: 'Год основания' },
        { value: '42', label: 'Запущенных систем' },
        { value: '14', label: 'Международных наград' },
      ],
      manifesto:
        'Мы объединяем детерминированную архитектуру программного обеспечения с трёхмерной визуальной эстетикой, превращая сложный интеллект в чистые инструменты.',
      cta: 'К ТЕХНОЛОГИЯМ',
    },
    technology: {
      index: 'РАЗДЕЛ 02',
      kicker: 'ТЕХНОЛОГИИ',
      title: 'Вычислительный Стек',
      subtitle:
        'Модульные инженерные решения, объединяющие ИИ-инференс реального времени, оптический рендеринг и высокую производительность веб-систем.',
      modules: [
        {
          id: 'neural-core',
          index: '01',
          title: 'Ядро Нейро-Инференса',
          spec: 'Отклик менее 40 мс',
          description:
            'Структурированные конвейеры оркестрации моделей, обеспечивающие телеметрию реального времени и строгую валидацию состояний.',
          nodes: [
            [18, 62],
            [42, 34],
            [68, 52],
            [86, 26],
          ],
        },
        {
          id: 'optical-shader',
          index: '02',
          title: 'Оптические Шейдеры',
          spec: 'GPU-конвейер 60 кадров/с',
          description:
            'Физически корректное освещение, отражения тёмного спектра и калибровка контраста для плавной работы на любых устройствах.',
          nodes: [
            [20, 28],
            [48, 64],
            [72, 36],
            [88, 54],
          ],
        },
        {
          id: 'spatial-telemetry',
          index: '03',
          title: 'Пространственная Сетка',
          spec: '4-колоночная матрица',
          description:
            'Точная геометрическая композиция с адаптивным масштабированием, доступностью с клавиатуры и отсутствием визуального шума.',
          nodes: [
            [16, 48],
            [40, 48],
            [64, 24],
            [84, 66],
          ],
        },
      ],
    },
    innovation: {
      index: 'РАЗДЕЛ 03',
      kicker: 'ИННОВАЦИИ',
      title: 'Экспериментальный Цифровой Дизайн',
      concepts: [
        {
          id: 'emotion-engine',
          index: '01',
          title: 'Архитектура 3D Эмоций',
          subtitle: 'Глубина и тактильный отклик',
          description:
            'Выход за рамки плоских шаблонов в глубинные интерфейсы, где свет, перспектива и движение реагируют на действия пользователя.',
          principles: [
            'Параллакс и 3D-наклон на GPU',
            'Отсутствие декоративного шума',
            'Точечные акценты синего цвета',
          ],
        },
        {
          id: 'autonomous-brand',
          index: '02',
          title: 'Автономные Системы Бренда',
          subtitle: 'Айдентика как код',
          description:
            'Живая типографика, модульные дизайн-токены и двуязычные флагманские платформы, масштабируемые от мониторов до смартфонов.',
          principles: [
            'Кастомная векторная типографика',
            'Выверенный баланс тёмного контраста',
            'Двуязычная архитектура контента',
          ],
        },
        {
          id: 'edge-performance',
          index: '03',
          title: 'Нулевое Трение и Скорость',
          subtitle: 'Кинематографичность без перегруза',
          description:
            'Каждый эффект и переход оптимизирован под обычные ноутбуки с поддержкой настроек снижения анимации.',
          principles: [
            'Реальный трекинг загрузки ассетов',
            'Отложенная загрузка изображений',
            'Полная поддержка клавиатуры',
          ],
        },
      ],
    },
    works: {
      index: 'РАЗДЕЛ 04',
      kicker: 'ПРОЕКТЫ',
      title: 'Избранные Работы',
      items: [
        {
          id: 'aether-os',
          index: '01',
          title: 'Aether Neural Core',
          category: 'Пространственная ОС · Вычисления',
          year: '2026',
          image: '/src/assets/images/project_aether_neural_1795701334634.jpg',
          summary:
            'Когнитивная панель управления реального времени для команд автономной робототехники и мониторинга нейросетей.',
          outcome: 'На 38% быстрее диагностика аномалий в сети из 120+ узлов.',
          architecture: 'Шейдеры · TypeScript · Потоковая телеметрия',
        },
        {
          id: 'kinetix-vision',
          index: '02',
          title: 'Kinetix Optical Visor',
          category: '3D Эмоция · Промышленный дизайн',
          year: '2025',
          image: '/src/assets/images/project_kinetix_visor_1795701335106.jpg',
          summary:
            'Интерактивная презентация оптических шлемов с реалистичным преломлением света и изучением характеристик.',
          outcome: 'Рост глубины сессии в 4.6 раза во время мирового релиза.',
          architecture: 'PBR Освещение · Физика движения · Edge CDN',
        },
        {
          id: 'solaris-grid',
          index: '03',
          title: 'Solaris Spatial Grid',
          category: 'Интеллектуальная инфраструктура',
          year: '2025',
          image: '/src/assets/images/project_solaris_grid_1795701335258.jpg',
          summary:
            'Единый центр управления распределённым хранением энергии с предиктивным прогнозированием нагрузок.',
          outcome: '99.94% стабильности работы в пиковые зимние циклы.',
          architecture: 'Детерминированный UI · Телеметрия · React',
        },
      ],
    },
    contacts: {
      index: 'РАЗДЕЛ 05',
      kicker: 'КОНТАКТЫ',
      title: 'Начать Диалог',
      subtitle:
        'Открыты к стратегическим партнёрствам в области интеллектуальных интерфейсов, 3D-веба и флагманских систем.',
      nameLabel: 'ВАШЕ ИМЯ',
      emailLabel: 'РАБОЧИЙ EMAIL',
      scopeLabel: 'НАПРАВЛЕНИЕ',
      messageLabel: 'ОПИСАНИЕ ЗАДАЧИ',
      submitLabel: 'ОТПРАВИТЬ ЗАПРОС',
      successTitle: 'Запрос получен',
      successBody: 'Наша команда изучит бриф и ответит вам в течение 24 рабочих часов.',
      resetLabel: 'ОТПРАВИТЬ ЕЩЁ ОДИН ЗАПРОС',
      copyLabel: 'КОПИРОВАТЬ EMAIL',
      copiedLabel: 'СКОПИРОВАНО',
      backToTop: 'НАВЕРХ',
    },
  },
};
