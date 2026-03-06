import Link from "next/link";
import Image from "next/image";
import { Nunito } from "next/font/google";
import styles from "./bot-booking.module.css";

const ui = Nunito({
  subsets: ["latin", "cyrillic"],
  variable: "--font-ui",
  weight: ["500", "700", "800"],
});

export function BotBookingPageSite() {
  return (
    <main className={`${styles.page} ${ui.variable}`}>
      <header className={styles.top}>
        <p className={styles.brand}>Glow Studio Booking Bot</p>
        <Link href="/" className={styles.back}>
          Назад в портфолио
        </Link>
      </header>

      <section className={styles.stage}>
        <article className={styles.copy}>
          <p className={styles.kicker}>Bot funnel execution</p>
          <h1>Bookings that feel like a premium chat concierge.</h1>
          <p>
            Это не описание услуги, а финальный визуальный результат бота записи:
            сценарий диалога, выбор слота и подтверждение в одном экранном опыте.
          </p>
        </article>

        <article className={styles.chat}>
          <div className={`${styles.bubble} ${styles.left}`}>
            Привет! Я помогу записаться в Glow. Что выбираем?
          </div>
          <div className={`${styles.bubble} ${styles.right} ${styles.b2}`}>
            Маникюр + покрытие
          </div>
          <div className={`${styles.bubble} ${styles.left} ${styles.b3}`}>
            Отлично. Какой день удобен?
          </div>
          <div className={`${styles.bubble} ${styles.right} ${styles.b4}`}>
            Пятница после 18:00
          </div>
          <div className={`${styles.bubble} ${styles.left} ${styles.b5}`}>
            Есть 18:30 и 19:10. Подтвердить 18:30?
          </div>
          <div className={`${styles.bubble} ${styles.right} ${styles.b6}`}>
            Да, подтверждаю
          </div>
        </article>

        <article className={styles.panel}>
          <p className={styles.kicker}>Итог записи</p>
          <h2>Запись создана, напоминание за 24 часа уже в очереди</h2>
          <div className={styles.slots}>
            <span>18:00</span>
            <span>18:30</span>
            <span>19:10</span>
            <span>20:00</span>
          </div>
          <button type="button" className={styles.btn}>
            Подтвердить запись
          </button>
        </article>

        <Image
          src="/assets/3d/faceted-core.svg"
          alt=""
          width={620}
          height={620}
          className={styles.core}
        />
        <svg className={styles.speech} viewBox="0 0 460 280" aria-hidden>
          <path d="M40 30h380a20 20 0 0 1 20 20v150a20 20 0 0 1-20 20H180l-58 40v-40H40a20 20 0 0 1-20-20V50a20 20 0 0 1 20-20Z" />
        </svg>
      </section>
    </main>
  );
}
