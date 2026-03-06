import type { CaseCategory } from "@/data/cases";

export type DemoCase = {
  slug: string;
  title: string;
  category: CaseCategory;
  niche: string;
  headline: string;
  subheadline: string;
  summary: string;
  result: string;
  timeline: string;
  points: string[];
  metric: string;
  asciiWireframe: string;
  backgroundPlan: string;
};

export const demoCases: DemoCase[] = [
  {
    slug: "landing-b2c",
    title: "Landing B2C Funnel",
    category: "websites",
    niche: "Локальные услуги",
    headline: "Лендинг с быстрым приемом заявок",
    subheadline:
      "Страница под короткий путь клиента: оффер, квиз, контакт и запуск рекламы.",
    summary: "Квиз-лендинг для локального сервиса с Telegram-лидами.",
    result: "Стабильный поток заявок",
    timeline: "2-3 дня",
    points: [
      "Крупный оффер в первом экране",
      "Форма с минимальным количеством полей",
      "Лиды сразу уходят в Telegram",
      "Готовая структура для рекламы",
    ],
    metric: "Первые лиды в день запуска",
    asciiWireframe:
      "HERO -> VALUE STRIP -> QUIZ BLOCK -> TRUST -> CTA FORM -> CONTACT",
    backgroundPlan:
      "Темный градиент + боковой свет слева, шум 3%, тонкая сетка по вертикали.",
  },
  {
    slug: "landing-saas",
    title: "Landing SaaS Product",
    category: "websites",
    niche: "SaaS / IT",
    headline: "Лендинг под демо-запросы и квалификацию",
    subheadline:
      "Показывает ценность продукта в первые секунды и ведет в demo request без лишних шагов.",
    summary: "Сайт AI-инструмента с демо-формой и автоответом.",
    result: "Больше целевых обращений",
    timeline: "3-4 дня",
    points: [
      "Понятная формулировка ценности продукта",
      "Секция сценариев использования",
      "Форма демо + автоответ в мессенджер",
      "Структура для B2B трафика",
    ],
    metric: "Новые демо-запросы в первые 48 часов",
    asciiWireframe:
      "HERO VALUE -> USE CASES -> PRODUCT SNAPSHOTS -> DEMO FORM -> FAQ -> CTA",
    backgroundPlan:
      "Глубокий графит + холодный неон справа, стеклянные карточки с мягким blur.",
  },
  {
    slug: "landing-ecom",
    title: "Landing eCommerce Boost",
    category: "websites",
    niche: "Каталог и продажи",
    headline: "Промо-лендинг под повторные продажи",
    subheadline:
      "Упрощает путь до покупки: оффер, подбор, заявка, повторный контакт в мессенджере.",
    summary: "Промо-лендинг каталога с заявкой и сценариями ретаргета.",
    result: "Рост повторных обращений",
    timeline: "3-5 дней",
    points: [
      "Коммерческий блок с ключевыми выгодами",
      "Быстрый подбор категории товара",
      "Подписка на повторный контакт",
      "Сценарий активации клиентской базы",
    ],
    metric: "Быстрый возврат клиентов в диалог",
    asciiWireframe:
      "HERO OFFER -> CATALOG PREVIEW -> BENEFITS GRID -> REPEAT SALES CTA -> CONTACT",
    backgroundPlan:
      "Темный фон + теплый акцент для товарных блоков, градиентные плашки на hover.",
  },
  {
    slug: "service-multipage",
    title: "Service Multipage Site",
    category: "websites",
    niche: "Услуги под ключ",
    headline: "Многостраничный сайт с сильной структурой услуг",
    subheadline:
      "Главная, услуги, кейсы и контакты собраны в цельную систему под продажи.",
    summary: "Многостраничный сайт услуг с фокусом на конверсию.",
    result: "Четкое позиционирование компании",
    timeline: "4-5 дней",
    points: [
      "Информационная архитектура под SEO и лиды",
      "Секции услуг с понятной навигацией",
      "Сильные CTA на каждой странице",
      "Единая визуальная система для бренда",
    ],
    metric: "Готовый сайт услуг за рабочую неделю",
    asciiWireframe:
      "HOME -> SERVICES -> CASES -> ABOUT -> CONTACT (sticky navigation)",
    backgroundPlan:
      "Текстурный фон с контрастной типографикой и полосами-переходами между секциями.",
  },
  {
    slug: "bot-booking",
    title: "Telegram Booking Bot",
    category: "bots",
    niche: "Автоматизация записи",
    headline: "Бот записи и напоминаний без ручной рутины",
    subheadline:
      "Клиент выбирает время, получает подтверждение, менеджер видит статусы в одном потоке.",
    summary: "Запись, напоминания и уведомления менеджеру в одном боте.",
    result: "Меньше ручной рутины",
    timeline: "2-4 дня",
    points: [
      "Сценарий записи без перегрузки интерфейса",
      "Автоматические напоминания клиенту",
      "Уведомления менеджеру о каждом шаге",
      "Резервный сценарий переноса записи",
    ],
    metric: "Запуск рабочего бота за несколько дней",
    asciiWireframe:
      "WELCOME -> SERVICE PICKER -> TIME SLOTS -> CONFIRM -> REMINDER -> ADMIN ALERTS",
    backgroundPlan:
      "Неоновый акцент по кнопкам и спокойный темный бэкграунд для читаемости диалогов.",
  },
  {
    slug: "bot-support-ai",
    title: "AI Support Telegram Bot",
    category: "bots",
    niche: "Поддержка и FAQ",
    headline: "Бот поддержки с передачей оператору",
    subheadline:
      "Типовые вопросы закрывает автоматизация, сложные кейсы отправляются человеку.",
    summary: "Telegram-бот поддержки с AI-блоком и ручной эскалацией.",
    result: "Быстрее ответы клиентам",
    timeline: "3-5 дней",
    points: [
      "База частых вопросов и быстрые ответы",
      "AI-обработка типовых запросов",
      "Передача диалога оператору в 1 клик",
      "Журнал запросов и статусов",
    ],
    metric: "Снижение нагрузки на первую линию поддержки",
    asciiWireframe:
      "INTENT DETECTION -> FAQ ANSWER -> CONFIDENCE CHECK -> HUMAN HANDOFF",
    backgroundPlan:
      "Монохром с кислотным акцентом на статусах confidence и escalation.",
  },
  {
    slug: "tma-catalog",
    title: "TMA Catalog Flow",
    category: "tma",
    niche: "Telegram Mini App",
    headline: "Mini App каталог внутри Telegram",
    subheadline:
      "Каталог, корзина и статусы заказа прямо в Telegram без внешних переходов.",
    summary: "Mini App с каталогом, заказом и статусами внутри Telegram.",
    result: "Удобнее путь до заказа",
    timeline: "3-5 дней",
    points: [
      "Карточки каталога и фильтры",
      "Корзина и быстрый checkout",
      "Статусы заказа в реальном времени",
      "Интеграция с уведомлениями менеджера",
    ],
    metric: "Целый сценарий заказа внутри одного интерфейса",
    asciiWireframe:
      "CATALOG GRID -> PRODUCT CARD -> CART -> CHECKOUT -> ORDER STATUS",
    backgroundPlan:
      "Стеклянные контейнеры + световые ребра и микро-тени для эффекта depth.",
  },
  {
    slug: "ai-doc-extractor",
    title: "AI Document Extractor",
    category: "ai",
    niche: "Документооборот",
    headline: "AI-извлечение данных из документов",
    subheadline:
      "Система берет договоры и акты, выделяет нужные поля и отправляет в таблицу или CRM.",
    summary: "Извлечение данных из документов в таблицу и CRM.",
    result: "Быстрее обработка документов",
    timeline: "2-4 дня",
    points: [
      "Парсинг ключевых полей из PDF и сканов",
      "Валидация форматов и обязательных значений",
      "Выгрузка в таблицы и CRM",
      "Отчет о проблемных документах",
    ],
    metric: "Экономия времени на рутинной обработке",
    asciiWireframe:
      "UPLOAD -> PARSE -> FIELD VALIDATION -> REVIEW TABLE -> EXPORT",
    backgroundPlan:
      "Темный кабинетный стиль с мягкими световыми панелями для data-блоков.",
  },
  {
    slug: "ai-ticket-router",
    title: "AI Ticket Router",
    category: "ai",
    niche: "Распределение обращений",
    headline: "AI-классификация входящих обращений",
    subheadline:
      "Письма и сообщения распределяются по приоритету и теме, команда видит чистую очередь.",
    summary: "AI-роутинг обращений по теме и приоритету.",
    result: "Прозрачный поток задач",
    timeline: "3-5 дней",
    points: [
      "Автоматическая классификация по категориям",
      "Приоритизация срочных обращений",
      "Шаблоны черновиков ответов",
      "Панель контроля нагрузки команды",
    ],
    metric: "Быстрая маршрутизация без ручной сортировки",
    asciiWireframe:
      "INGEST -> CLASSIFY -> PRIORITIZE -> QUEUE BOARD -> RESPONSE DRAFT",
    backgroundPlan:
      "Контрастные колонки с цветовым кодированием приоритетов.",
  },
  {
    slug: "crm-lite",
    title: "CRM Lite Pipeline",
    category: "integrations",
    niche: "Продажи и управление лидами",
    headline: "CRM-lite под индивидуальный процесс продаж",
    subheadline:
      "Воронка, задачи, история касаний и отчеты в одном легком интерфейсе.",
    summary: "Простая воронка лидов с задачами и отчетностью для команды.",
    result: "Прозрачный контроль лидов",
    timeline: "3-5 дней",
    points: [
      "Этапы сделки и статус-линии",
      "Задачи и напоминания менеджерам",
      "История коммуникаций по лидy",
      "Отчеты по конверсии этапов",
    ],
    metric: "Прозрачная воронка и контроль процесса",
    asciiWireframe:
      "PIPELINE BOARD -> LEAD CARD -> TASKS -> NOTES -> KPI DASH",
    backgroundPlan:
      "Сеточный фон с акцентными карточками и подсветкой активного этапа.",
  },
  {
    slug: "analytics-dashboard",
    title: "Analytics Dashboard",
    category: "integrations",
    niche: "Аналитика и KPI",
    headline: "Дашборд заявок и продаж в реальном времени",
    subheadline:
      "Собирает данные из таблиц, CRM и ботов, показывает ключевые метрики без ручной сборки отчетов.",
    summary: "Дашборд аналитики для оперативных решений.",
    result: "Быстрее контроль ключевых KPI",
    timeline: "3-5 дней",
    points: [
      "Единое окно с метриками продаж",
      "Фильтры по каналам и периодам",
      "Алерты по отклонениям",
      "Экспорт отчетов в один клик",
    ],
    metric: "Оперативная аналитика без ручных сводок",
    asciiWireframe:
      "KPI HERO -> TREND CHARTS -> CHANNEL BREAKDOWN -> ALERT PANEL -> EXPORT",
    backgroundPlan:
      "Глубокий графит + тонкие неоновые линии графиков и фоновая шумовая текстура.",
  },
];

export const demoCaseBySlug: Record<string, DemoCase> = demoCases.reduce(
  (acc, demo) => {
    acc[demo.slug] = demo;
    return acc;
  },
  {} as Record<string, DemoCase>,
);
