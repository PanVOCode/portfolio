import Link from "next/link";
import Image from "next/image";
import { DM_Sans, Playfair_Display } from "next/font/google";
import styles from "./landing-b2c.module.css";

const head = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-head",
  weight: ["500", "600", "700"],
});

const body = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  weight: ["400", "500", "700"],
});

export function LandingB2CPageSite() {
  return (
    <main className={`${styles.page} ${head.variable} ${body.variable}`}>
      <section className={styles.hero}>
        <header className={styles.top}>
          <p className={styles.brand}>CleanSpace Concierge</p>
          <Link href="/" className={styles.backTop}>
            Назад в портфолио
          </Link>
        </header>

        <div className={styles.heroGrid}>
          <article className={styles.heroCopy}>
            <p className={styles.kicker}>Премиальный B2C лендинг под поток заявок</p>
            <h1>Чистый дом. В тот же день.</h1>
            <p>
              Это готовый результат услуги: коммерческий лендинг с сильным
              оффером, визуальным “доказательством чистоты” и короткой формой
              записи, которая собирает лиды без трения.
            </p>
            <a className={styles.cta} href="#apply">
              Получить расчет за 2 минуты
            </a>
          </article>

          <article className={styles.heroVisual} aria-hidden>
            <Image
              src="/assets/3d/faceted-core.svg"
              alt=""
              width={520}
              height={520}
              className={styles.core}
            />
            <svg viewBox="0 0 640 460" className={styles.wave}>
              <path
                d="M0,280 C90,190 180,340 270,250 C360,170 450,300 640,120 L640,460 L0,460 Z"
                fill="rgba(125,155,118,0.32)"
              />
              <path
                d="M0,300 C120,210 210,370 320,270 C410,190 520,320 640,210 L640,460 L0,460 Z"
                fill="rgba(255,255,255,0.35)"
              />
            </svg>
          </article>
        </div>
      </section>

      <section className={styles.panels}>
        <article className={styles.panel}>
          <p className={styles.panelLabel}>Сценарий заявки</p>
          <h2>Оффер -&gt; Таймслот -&gt; Контакт -&gt; Telegram-подтверждение</h2>
        </article>
        <article className={styles.panel}>
          <p className={styles.panelLabel}>Результат запуска</p>
          <h2>Первые заявки в день старта рекламы</h2>
        </article>
      </section>

      <section id="apply" className={styles.apply}>
        <article className={styles.formBox}>
          <p className={styles.kicker}>Оставить заявку</p>
          <div className={styles.formGrid}>
            <label htmlFor="clean-name" className={styles.srOnly}>
              Ваше имя
            </label>
            <input id="clean-name" type="text" placeholder="Ваше имя" />
            <label htmlFor="clean-district" className={styles.srOnly}>
              Район
            </label>
            <input id="clean-district" type="text" placeholder="Район" />
            <label htmlFor="clean-contact" className={styles.srOnly}>
              Телефон или Telegram
            </label>
            <input
              id="clean-contact"
              type="tel"
              placeholder="Телефон или Telegram"
            />
            <button type="button">Подтвердить слот и получить смету</button>
          </div>
        </article>
      </section>

      <footer className={styles.footer}>
        <p>CleanSpace · Санкт-Петербург · 08:00–22:00</p>
        <Link href="/" className={styles.back}>
          Назад в портфолио
        </Link>
      </footer>
    </main>
  );
}
