import Link from "next/link";
import type { ReactElement } from "react";
import { contacts } from "@/data/contacts";

type DemoLandingProps = {
  slug?: string;
  projectName: string;
  niche: string;
  category: string;
  headline: string;
  subheadline: string;
  points: string[];
  metric: string;
  asciiWireframe: string;
  backgroundPlan: string;
};

export function DemoLanding({
  slug,
  projectName,
  niche,
  category,
  headline,
  subheadline,
  points,
  metric,
  asciiWireframe,
  backgroundPlan,
}: DemoLandingProps) {
  const identityBySlug: Record<
    string,
    {
      tag: string;
      memory: string;
      surface: string;
      accent: string;
      tone: string;
      differentiator: string;
    }
  > = {
    "landing-b2c": {
      tag: "Urban Pulse",
      memory: "Контрастный ритм городского сервиса",
      surface: "Глубокий графит + теплый янтарный свет",
      accent: "Плашки CTA в стиле дорожных табло",
      tone: "Скорость, конкретика, доверие",
      differentiator: "Диагональный hero с геометрией движения",
    },
    "landing-saas": {
      tag: "Crystal Systems",
      memory: "Холодная техно-витрина продукта",
      surface: "Стеклянные слои с изумрудными огнями",
      accent: "Контурные data-панели с сиянием",
      tone: "Точность, инженерность, чистота",
      differentiator: "Микс псевдо-dashboard и лендинга",
    },
    "landing-ecom": {
      tag: "Luxury Catalog",
      memory: "Редакционный fashion-commerce стиль",
      surface: "Черный бархат + медные акценты",
      accent: "Карточки как страницы бренд-лукбука",
      tone: "Премиальность, вкус, статус",
      differentiator: "Типографический oversize + тонкие рамки",
    },
    "service-multipage": {
      tag: "Blueprint Bureau",
      memory: "Инженерная подача без визуального шума",
      surface: "Сине-стальной фон с сеткой",
      accent: "Техничные шильды и координатные метки",
      tone: "Рациональность, структура, контроль",
      differentiator: "Схемная композиция в духе проектной документации",
    },
    "bot-booking": {
      tag: "Soft Concierge",
      memory: "Дружелюбный сервисный интерфейс",
      surface: "Глубокая синева + неоновая лайм-подсветка",
      accent: "Чат-пузырьки с тактильными тенями",
      tone: "Легкость, забота, предсказуемость",
      differentiator: "Композиция как сценарий диалога в мессенджере",
    },
    "bot-support-ai": {
      tag: "Ops Control",
      memory: "NOC-эстетика центра поддержки",
      surface: "Почти монохром + сигнальные цвета статусов",
      accent: "Слоты confidence и escalation",
      tone: "Надежность, скорость реакции, дисциплина",
      differentiator: "Структура интерфейса как пульт оператора",
    },
    "tma-catalog": {
      tag: "Telegram Commerce OS",
      memory: "Нативный mini app внутри Telegram",
      surface: "Темная telegram-палитра + bright cyan",
      accent: "Bottom-sheet карточки и sticky MainButton",
      tone: "Нативность, плавность, мобильность",
      differentiator: "Полный in-app путь: каталог -> корзина -> статус",
    },
    "ai-doc-extractor": {
      tag: "Paperless Core",
      memory: "Кабинетная AI-система обработки документов",
      surface: "Темный slate с янтарными индикаторами",
      accent: "Панели extraction/validation/export",
      tone: "Точность, спокойствие, контроль рисков",
      differentiator: "Ритм экрана как последовательность pipeline",
    },
    "ai-ticket-router": {
      tag: "Signal Router",
      memory: "Потоковый центр маршрутизации обращений",
      surface: "Угольный фон + акцентные priority-полосы",
      accent: "Ступени ingest/classify/prioritize",
      tone: "Оперативность, прозрачность, порядок",
      differentiator: "Визуальный нарратив очередей и SLA",
    },
    "crm-lite": {
      tag: "Sales Atelier",
      memory: "CRM с акцентом на рабочий ритм команды",
      surface: "Графит + бирюзовые пины этапов",
      accent: "Сделки в формате tactile-борда",
      tone: "Практичность, ясность, фокус на сделке",
      differentiator: "Стиль цифровой доски менеджера",
    },
    "analytics-dashboard": {
      tag: "Metric Observatory",
      memory: "Атмосфера командного центра аналитики",
      surface: "Ночное небо + тонкие неоновые линии",
      accent: "KPI-карточки как приборная панель",
      tone: "Видимость, контроль, ранние сигналы",
      differentiator: "Графическая драматургия вокруг KPI",
    },
  };

  const resolvedSlug = slug ?? projectName.toLowerCase().replace(/\s+/g, "-");
  const identity = identityBySlug[resolvedSlug] ?? identityBySlug["landing-b2c"];
  const slugClass = `demoCase--${resolvedSlug.replace(/[^a-z0-9-]/g, "")}`;

  const visualBySlug: Record<string, ReactElement> = {
    "landing-b2c": (
      <section className="visualSite visualSite--b2c">
        <div className="visualSite__hero">
          <div>
            <p className="visualSite__kicker">Local Service Funnel</p>
            <h2>Заявки за 60 секунд, без лишних шагов</h2>
            <p>
              Оффер, мини-квиз и форма контакта выстроены в один короткий маршрут
              под рекламу и быстрый отклик.
            </p>
            <div className="demoCase__actions">
              <a className="action action--primary" href="#lead-form">
                Запустить похожий лендинг
              </a>
            </div>
          </div>
          <div className="visualCard">
            <p>Quick Quiz</p>
            <span>1. Какая услуга нужна?</span>
            <span>2. Когда удобно начать?</span>
            <span>3. Куда прислать расчет?</span>
          </div>
        </div>
      </section>
    ),
    "landing-saas": (
      <section className="visualSite visualSite--saas">
        <div className="visualSite__hero">
          <div>
            <p className="visualSite__kicker">SaaS Demo Request</p>
            <h2>Сайт как демо-воронка B2B-продукта</h2>
            <p>Технический визуал с блоками use-cases и квалификацией лида.</p>
          </div>
          <div className="visualMetrics">
            <article>
              <p>MRR Pipeline</p>
              <strong>+18%</strong>
            </article>
            <article>
              <p>Qualified Demos</p>
              <strong>42 / week</strong>
            </article>
            <article>
              <p>Activation Time</p>
              <strong>5 min</strong>
            </article>
          </div>
        </div>
      </section>
    ),
    "landing-ecom": (
      <section className="visualSite visualSite--ecom">
        <div className="visualShowcase">
          <article className="visualCard visualCard--tall">
            <p>Drop 24</p>
            <span>Лимитированная подборка с акцентом на повторные покупки.</span>
          </article>
          <article className="visualCard">
            <p>Lookbook</p>
            <span>Редакционная подача и контрастная типографика.</span>
          </article>
          <article className="visualCard">
            <p>Retention Offer</p>
            <span>Автосценарий возврата клиента в мессенджер.</span>
          </article>
        </div>
      </section>
    ),
    "service-multipage": (
      <section className="visualSite visualSite--service">
        <div className="visualSitemap">
          <article>
            <p>Home</p>
            <span>Позиционирование + CTA</span>
          </article>
          <article>
            <p>Services</p>
            <span>Структура пакетов и этапов</span>
          </article>
          <article>
            <p>Cases</p>
            <span>Доказательная база и результат</span>
          </article>
          <article>
            <p>Contact</p>
            <span>Форма, мессенджер, быстрый старт</span>
          </article>
        </div>
      </section>
    ),
    "bot-booking": (
      <section className="visualSite visualSite--bot">
        <div className="chatMock">
          <div className="chatMock__bubble chatMock__bubble--left">Выберите услугу</div>
          <div className="chatMock__bubble chatMock__bubble--right">Маникюр + покрытие</div>
          <div className="chatMock__bubble chatMock__bubble--left">Выберите время</div>
          <div className="chatMock__bubble chatMock__bubble--right">Пятница 18:30</div>
        </div>
      </section>
    ),
    "bot-support-ai": (
      <section className="visualSite visualSite--support">
        <div className="opsGrid">
          <article>
            <p>FAQ AUTO</p>
            <span>Confidence 0.91</span>
          </article>
          <article>
            <p>ESCALATION</p>
            <span>Передача оператору за 1 клик</span>
          </article>
          <article>
            <p>SLA TIMER</p>
            <span>00:03:28</span>
          </article>
        </div>
      </section>
    ),
    "tma-catalog": (
      <section className="visualSite visualSite--tma">
        <div className="phoneFrame">
          <p className="phoneFrame__title">Telegram Mini App</p>
          <div className="phoneFrame__sheet">
            <span>Каталог</span>
            <span>Корзина</span>
            <span>Checkout</span>
            <span>Status</span>
          </div>
          <button type="button" className="phoneFrame__button">
            MainButton: Оформить заказ
          </button>
        </div>
      </section>
    ),
    "ai-doc-extractor": (
      <section className="visualSite visualSite--ai-docs">
        <div className="pipeline">
          <span>Upload</span>
          <span>Extract</span>
          <span>Validate</span>
          <span>Export</span>
        </div>
      </section>
    ),
    "ai-ticket-router": (
      <section className="visualSite visualSite--ai-router">
        <div className="lanes">
          <article>
            <p>High Priority</p>
            <span>14 tickets</span>
          </article>
          <article>
            <p>Standard</p>
            <span>43 tickets</span>
          </article>
          <article>
            <p>Auto-resolved</p>
            <span>67 tickets</span>
          </article>
        </div>
      </section>
    ),
    "crm-lite": (
      <section className="visualSite visualSite--crm">
        <div className="kanban">
          <article>
            <p>Lead</p>
            <span>12</span>
          </article>
          <article>
            <p>Call</p>
            <span>8</span>
          </article>
          <article>
            <p>Offer</p>
            <span>5</span>
          </article>
          <article>
            <p>Won</p>
            <span>3</span>
          </article>
        </div>
      </section>
    ),
    "analytics-dashboard": (
      <section className="visualSite visualSite--analytics">
        <div className="kpiRow">
          <article>
            <p>Revenue</p>
            <strong>2.4M</strong>
          </article>
          <article>
            <p>Leads</p>
            <strong>1280</strong>
          </article>
          <article>
            <p>Conversion</p>
            <strong>11.2%</strong>
          </article>
        </div>
      </section>
    ),
  };

  return (
    <main className={`site demoCase ${slugClass}`}>
      <section className="demoCase__hero">
        <header className="demoCase__bar">
          <p>{identity.tag}</p>
          <p>
            {niche} / {category}
          </p>
        </header>

        <div className="demoCase__intro">
          <div>
            <p className="demoCase__lead">Custom Identity Prototype</p>
            <h1>{headline}</h1>
            <p>{subheadline}</p>
            <div className="demoCase__actions">
              <a className="action action--primary" href="#lead-form">
                Обсудить такую айдентику
              </a>
              <Link className="action" href="/">
                Назад в портфолио
              </Link>
            </div>
            <p className="demoCase__memory">{identity.memory}</p>
          </div>
          <aside className="demoCase__identityCard">
            <p>Identity Snapshot</p>
            <ul>
              <li>{identity.surface}</li>
              <li>{identity.accent}</li>
              <li>{identity.tone}</li>
              <li>{identity.differentiator}</li>
            </ul>
          </aside>
        </div>
      </section>

      {visualBySlug[resolvedSlug] ?? (
        <section className="visualSite">
          <div className="visualSite__hero">
            <div>
              <p className="visualSite__kicker">Custom Concept</p>
              <h2>{projectName}</h2>
              <p>{subheadline}</p>
            </div>
          </div>
        </section>
      )}

      <section className="demoCase__grid">
        <article>
          <p>Visual Blueprint</p>
          <span>{asciiWireframe}</span>
        </article>
        <article>
          <p>Background Direction</p>
          <span>{backgroundPlan}</span>
        </article>
        <article>
          <p>Business Effect</p>
          <span>{metric}</span>
        </article>
        <article>
          <p>Signature Detail</p>
          <span>{identity.differentiator}</span>
        </article>
      </section>

      <section className="servicesV2">
        <div className="blockHead">
          <p>Преимущества</p>
        </div>
        <div className="servicesV2__grid">
          {points.map((point, index) => (
            <article key={`${point}-${index}`}>
              <p>Feature</p>
              <span>{point}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="lead-form" className="contactV2">
        <div className="blockHead">
          <p>Старт проекта</p>
        </div>
        <article className="servicesV2__heroCard">
          <p>{projectName}</p>
          <span>Уникальная визуальная система + запуск за короткий цикл</span>
        </article>
        <div className="contactV2__grid">
          <article>
            <p>Telegram</p>
            <a href={contacts.telegramUrl}>{contacts.telegramHandle}</a>
          </article>
          <article>
            <p>Телефон</p>
            <a href={`tel:${contacts.phoneTel}`}>{contacts.phoneDisplay}</a>
          </article>
          <article>
            <p>Max</p>
            <a
              href={contacts.maxUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              max profile
            </a>
          </article>
        </div>
      </section>
    </main>
  );
}
