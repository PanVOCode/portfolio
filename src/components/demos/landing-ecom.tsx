import Link from "next/link";
import Image from "next/image";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import styles from "./landing-ecom.module.css";

const head = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-head",
  weight: ["500", "600", "700"],
});

const body = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export function LandingEcomPageSite() {
  return (
    <main className={`${styles.page} ${head.variable} ${body.variable}`}>
      <section className={styles.masthead}>
        <header className={styles.top}>
          <p className={styles.brand}>Maison Noir</p>
          <Link href="/" className={styles.back}>
            Назад в портфолио
          </Link>
        </header>

        <div className={styles.hero}>
          <article className={styles.copy}>
            <p className={styles.kicker}>Editorial commerce execution</p>
            <h1>Smell like a private gallery at midnight.</h1>
            <p>
              Реальный eCommerce-first результат: hero, коллекция, карточки,
              подписка и визуальная айдентика luxury-бренда в одном цельном
              арт-дирекшне.
            </p>
          </article>
          <article className={styles.art} aria-hidden>
            <Image
              src="/assets/3d/faceted-core.svg"
              alt=""
              width={640}
              height={640}
              className={styles.core}
            />
            <svg className={styles.star} viewBox="0 0 500 500">
              <polygon points="250,20 292,208 480,250 292,292 250,480 208,292 20,250 208,208" />
            </svg>
          </article>
        </div>
      </section>

      <section className={styles.products}>
        <article className={styles.cardWide}>
          <p>Best seller</p>
          <h3>Velvet Cedar</h3>
          <span>Кедр, табак и ваниль · 220g</span>
          <strong>7 900 RUB</strong>
        </article>
        <article className={styles.card}>
          <p>New</p>
          <h3>Amber Rain</h3>
          <span>6 500 RUB</span>
        </article>
        <article className={styles.card}>
          <p>Limited</p>
          <h3>White Smoke</h3>
          <span>8 300 RUB</span>
        </article>
      </section>

      <section className={styles.storyCta}>
        <article className={styles.story}>
          <h2>Бренд-манифест</h2>
          <p>
            Maison Noir собирает ароматы, как куратор собирает выставку:
            ограниченные серии, насыщенный характер и визуал, который работает на
            premium-конверсию.
          </p>
        </article>
        <article className={styles.cta}>
          <h2>Private Drop List</h2>
          <p>Подпишитесь, чтобы получить доступ к новым релизам до анонса.</p>
          <label htmlFor="maison-email" className={styles.srOnly}>
            Email
          </label>
          <input id="maison-email" type="email" placeholder="Email" />
          <button type="button">Войти в private list</button>
        </article>
      </section>
    </main>
  );
}
