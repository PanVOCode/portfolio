import Link from "next/link";
import Image from "next/image";
import styles from "./tma-catalog.module.css";

export function TmaCatalogPageSite() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p>FreshBox Mini App</p>
        <Link href="/">Назад в портфолио</Link>
      </header>

      <section className={styles.stage}>
        <article className={styles.copy}>
          <p className={styles.kicker}>Telegram-native TMA execution</p>
          <h1>Order flow that feels born inside Telegram.</h1>
          <p>
            Полноценный full-screen концепт TMA: каталог, корзина, sticky
            MainButton и bottom-sheet сценарий оформления без выхода из Telegram.
          </p>
          <div className={styles.badges}>
            <span>tg.ready()</span>
            <span>tg.expand()</span>
            <span>MainButton API</span>
          </div>
        </article>

        <article className={styles.phone}>
          <header className={styles.top}>
            <div>
              <p className={styles.brand}>FreshBox</p>
              <span className={styles.muted}>Telegram Mini App</span>
            </div>
            <span className={styles.muted}>12:42</span>
          </header>

          <section className={styles.body}>
            <div className={styles.chips}>
              <span>Популярное</span>
              <span>Боулы</span>
              <span>Салаты</span>
              <span>Напитки</span>
            </div>

            <div className={styles.grid}>
              <article className={styles.card}>
                <div className={styles.thumb} />
                <p>Green bowl</p>
                <strong>390 RUB</strong>
              </article>
              <article className={styles.card}>
                <div className={styles.thumb} />
                <p>Chicken wrap</p>
                <strong>320 RUB</strong>
              </article>
              <article className={styles.card}>
                <div className={styles.thumb} />
                <p>Berry smoothie</p>
                <strong>260 RUB</strong>
              </article>
              <article className={styles.card}>
                <div className={styles.thumb} />
                <p>Protein salad</p>
                <strong>410 RUB</strong>
              </article>
            </div>

            <div className={styles.sheet}>
              <div className={styles.row}>
                <span>2 позиции в корзине</span>
                <strong>710 RUB</strong>
              </div>
              <button type="button" className={styles.mainButton}>
                MainButton: Оформить заказ
              </button>
            </div>
          </section>
        </article>

        <Image
          src="/assets/3d/faceted-core.svg"
          alt=""
          width={700}
          height={700}
          className={styles.core}
        />
      </section>
      <svg className={styles.lines} viewBox="0 0 1440 360" aria-hidden>
        <path d="M0,220 C180,140 320,300 540,220 C760,140 920,280 1440,120" />
        <path d="M0,280 C200,180 340,320 560,260 C820,190 960,300 1440,220" />
      </svg>
    </main>
  );
}
