"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  caseCategories,
  portfolioCases,
  type CaseCategory,
} from "@/data/cases";
import { contacts } from "@/data/contacts";

export function PortfolioHome() {
  const [activeCategory, setActiveCategory] = useState<CaseCategory | "all">(
    "all",
  );

  const filteredCases = useMemo(() => {
    if (activeCategory === "all") {
      return portfolioCases;
    }

    return portfolioCases.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const featuredCases = portfolioCases.filter((item) => item.featured);

  return (
    <main className="site">
      <section className="heroV2">
        <header className="heroV2__bar">
          <p className="heroV2__brand">PAN VLADIMIR</p>
          <nav aria-label="Main navigation">
            <a href="#cases">Cases</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div className="heroV2__layout">
          <div className="heroV2__copy">
            <p className="heroV2__ghost">PAN VLADIMIR</p>
            <p className="heroV2__lead">FULL-CYCLE PRODUCT DEVELOPMENT / 2-5 DAYS</p>
            <h1>
              САЙТЫ
              <br />
              БОТЫ
              <br />
              AI-
              <br />
              СИСТЕМЫ
            </h1>
            <p className="heroV2__text">
              Под ключ для малого и среднего бизнеса: от идеи до запуска и
              поддержки. Вы даете задачу, я собираю систему и довожу до
              результата в сжатые сроки.
            </p>
            <div className="heroV2__actions">
              <a className="action action--primary" href="#contact">
                Запустить проект
              </a>
              <a className="action" href="#cases">
                Кейсы
              </a>
            </div>
            <p className="heroV2__microNote">
              11 демо-кейсов: 3 лендинга, боты, TMA, AI и интеграции.
            </p>
          </div>

          <figure className="heroV2__portrait">
            <Image
              src="/assets/3d/faceted-core.svg"
              alt=""
              width={220}
              height={220}
              aria-hidden
              className="heroV2__facet"
            />
            <Image
              src="/assets/vladimir-hero.png"
              alt="Пан Владимир"
              width={760}
              height={760}
              priority
            />
            <figcaption>СПбГУ — AI & Data Science</figcaption>
          </figure>
        </div>
      </section>

      <section className="tickerV2" aria-label="Ключевые направления">
        <div className="tickerV2__marquee">
          <div className="tickerV2__track">
            <span>Websites</span>
            <span>Telegram Bots</span>
            <span>TMA</span>
            <span>AI Systems</span>
            <span>Integrations</span>
            <span>Websites</span>
            <span>Telegram Bots</span>
            <span>TMA</span>
            <span>AI Systems</span>
            <span>Integrations</span>
          </div>
          <div className="tickerV2__track" aria-hidden="true">
            <span>Websites</span>
            <span>Telegram Bots</span>
            <span>TMA</span>
            <span>AI Systems</span>
            <span>Integrations</span>
            <span>Websites</span>
            <span>Telegram Bots</span>
            <span>TMA</span>
            <span>AI Systems</span>
            <span>Integrations</span>
          </div>
        </div>
      </section>

      <section id="cases" className="casesV2">
        <div className="blockHead">
          <p>Featured Cases</p>
          <Link href="/cases">Смотреть все</Link>
        </div>

        <div className="featuredCases">
          {featuredCases.map((item, index) => (
            <article key={item.id} className="featuredCases__card">
              <p className="featuredCases__index">{String(index + 1).padStart(2, "0")}</p>
              <p className="featuredCases__title">{item.title}</p>
              <p className="featuredCases__summary">{item.summary}</p>
              <div className="featuredCases__meta">
                <span>{item.result}</span>
                <span>{item.timeline}</span>
              </div>
              <Link href={item.href} aria-label={`Open demo for ${item.title}`}>
                Open demo
              </Link>
            </article>
          ))}
        </div>

        <div className="caseFilters">
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            className={activeCategory === "all" ? "is-active" : ""}
            onClick={() => setActiveCategory("all")}
          >
            All
          </button>
          {caseCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={activeCategory === category.id}
              className={activeCategory === category.id ? "is-active" : ""}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="caseRail" role="list" aria-label="Cases">
          {filteredCases.map((item) => (
            <article key={item.id} className="caseRail__card" role="listitem">
              <p className="caseRail__title">{item.title}</p>
              <div className="caseRail__meta">
                <span>{item.result}</span>
                <span>{item.timeline}</span>
              </div>
              <Link href={item.href} aria-label={`Открыть кейс ${item.title}`}>
                Открыть
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="servicesV2">
        <article className="servicesV2__heroCard">
          <p>Экспресс-разработка сайтов</p>
          <span>Первые результаты в день обращения</span>
        </article>

        <div className="servicesV2__grid">
          <article>
            <p>Web Development</p>
            <span>Лендинги, корпоративные сайты, личные кабинеты.</span>
          </article>
          <article>
            <p>Telegram & TMA</p>
            <span>Боты, mini apps, сценарии записи и продаж.</span>
          </article>
          <article>
            <p>AI Automation</p>
            <span>Ассистенты, классификация, обработка документов.</span>
          </article>
          <article>
            <p>Integrations</p>
            <span>CRM, платежи, отчеты, события и уведомления.</span>
          </article>
        </div>
      </section>

      <section id="process" className="processV2">
        <div className="blockHead">
          <p>Human Process</p>
        </div>
        <ol>
          <li>Вы описываете бизнес и цель в удобном формате.</li>
          <li>Если есть пожелания по стилю, фиксируем их сразу.</li>
          <li>Я собираю концепт и начинаю реализацию без перегруза вопросами.</li>
          <li>Запускаем проект и доводим его до стабильной работы.</li>
        </ol>
      </section>

      <section id="contact" className="contactV2">
        <div className="blockHead">
          <p>Contact</p>
        </div>
        <div className="contactV2__grid">
          <article>
            <p>Telegram</p>
            <a href={contacts.telegramUrl}>{contacts.telegramHandle}</a>
          </article>
          <article>
            <p>Phone</p>
            <a href={`tel:${contacts.phoneTel}`}>{contacts.phoneDisplay}</a>
          </article>
          <article>
            <p>Max</p>
            <a href={contacts.maxUrl} target="_blank" rel="noopener noreferrer">
              max profile
            </a>
          </article>
        </div>
      </section>

      <footer className="legalV2">
        <p>ИП Пан Владимир Олегович</p>
        <p>ОГРНИП 326508100030386 </p>
      </footer>
    </main>
  );
}
