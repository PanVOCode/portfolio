import Link from "next/link";
import Image from "next/image";
import { JetBrains_Mono, Manrope } from "next/font/google";
import styles from "./landing-saas.module.css";

const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  weight: ["400", "500", "700", "800"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["500", "700"],
});

export function LandingSaasPageSite() {
  return (
    <main className={`${styles.page} ${sans.variable} ${mono.variable}`}>
      <header className={styles.top}>
        <p className={styles.brand}>Arcline // Revenue OS</p>
        <div className={styles.topLinks}>
          <a href="#proof">Proof</a>
          <a href="#demo">Demo</a>
          <Link href="/">Portfolio</Link>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.kicker}>Enterprise SaaS landing execution</p>
          <h1>Predict revenue drift before quarter close.</h1>
          <p>
            Полноценный коммерческий экран B2B продукта: визуал продукта,
            доказательная метрика и сценарий “запросить демо” в одном первом
            развороте.
          </p>
          <a href="#demo" className={styles.cta}>
            Book live demo
          </a>
        </div>

        <div className={styles.stage} aria-hidden>
          <div className={styles.rings} />
          <Image
            src="/assets/3d/faceted-core.svg"
            alt=""
            width={700}
            height={700}
            className={styles.core}
          />
          <svg className={styles.gridSvg} viewBox="0 0 800 400">
            <path d="M0 320 Q200 260 400 280 T800 240" />
            <path d="M0 340 Q180 300 380 320 T800 290" />
            <path d="M0 360 Q220 330 420 340 T800 320" />
          </svg>
        </div>
      </section>

      <section id="proof" className={styles.metrics}>
        <article>
          <p>ARR Uplift</p>
          <strong>+32%</strong>
        </article>
        <article>
          <p>Forecast Error</p>
          <strong>2.9%</strong>
        </article>
        <article>
          <p>Cycle Time</p>
          <strong>-19 days</strong>
        </article>
      </section>

      <section className={styles.grid}>
        <article className={styles.featureRail}>
          <p className={styles.kicker}>Use cases</p>
          <ul>
            <li>RevOps command center with anomaly alerts</li>
            <li>Sales manager coaching feed by deal risk</li>
            <li>CFO-ready weekly board snapshot</li>
          </ul>
        </article>

        <article id="demo" className={styles.form}>
          <p className={styles.kicker}>Request demo</p>
          <div className={styles.formGrid}>
            <label htmlFor="demo-email" className={styles.srOnly}>
              Рабочий email
            </label>
            <input id="demo-email" type="email" placeholder="Work email" />
            <label htmlFor="demo-company" className={styles.srOnly}>
              Компания и размер команды
            </label>
            <input
              id="demo-company"
              type="text"
              placeholder="Company / team size"
            />
            <label htmlFor="demo-goal" className={styles.srOnly}>
              Какие метрики хотите контролировать?
            </label>
            <textarea
              id="demo-goal"
              placeholder="What KPI do you need to control first?"
            />
            <button type="button">Send request</button>
          </div>
        </article>
      </section>
    </main>
  );
}
