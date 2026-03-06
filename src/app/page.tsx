import { Cormorant_Garamond, Manrope } from "next/font/google";
import styles from "./premium-barber-landing.module.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Manrope({
  variable: "--font-ui",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

const services = [
  {
    title: "Royal Fade",
    desc: "Чистый fade, работа бритвой и текстурирование под ваш стиль.",
    time: "55 минут",
    price: "4 500 RUB",
  },
  {
    title: "Executive Beard Ritual",
    desc: "Горячее полотенце, контур опасной бритвой и уход премиум-линейкой.",
    time: "40 минут",
    price: "3 800 RUB",
  },
  {
    title: "Classic Scissor Craft",
    desc: "Классическая ножничная стрижка с точной геометрией и финишем.",
    time: "60 минут",
    price: "5 200 RUB",
  },
  {
    title: "Full Signature Session",
    desc: "Стрижка + борода + уход за кожей головы + стайлинг-консультация.",
    time: "90 минут",
    price: "8 900 RUB",
  },
];

export default function Home() {
  return (
    <main className={`${styles.page} ${displayFont.variable} ${bodyFont.variable}`}>
      <div className={styles.noise} aria-hidden />
      <header className={styles.hero}>
        <div className={styles.heroBadge}>premium men barbershop</div>
        <nav className={styles.nav}>
          <a href="#services">Услуги</a>
          <a href="#masters">Мастера</a>
          <a href="#booking">Запись</a>
        </nav>

        <div className={styles.heroGrid}>
          <section className={styles.heroContent}>
            <p className={styles.kicker}>SOVEREIGN BARBER CLUB</p>
            <h1>Стрижка, в которой слышно характер.</h1>
            <p className={styles.lead}>
              Пространство для мужчин, где каждая линия выверена как костюм bespoke:
              премиум-сервис, приватная атмосфера, мастера уровня editorial.
            </p>
            <div className={styles.actions}>
              <a className={styles.ctaMain} href="#booking">
                Онлайн запись
              </a>
              <a className={styles.ctaGhost} href="#services">
                Посмотреть ритуалы
              </a>
            </div>
            <ul className={styles.inlineFacts}>
              <li>7 дней в неделю</li>
              <li>12 мастеров</li>
              <li>4.98 рейтинг гостей</li>
            </ul>
          </section>

          <aside className={styles.heroVisual} aria-label="Фирменный визуал">
            <div className={styles.poleFrame}>
              <div className={styles.pole} />
            </div>
            <div className={styles.floatingCard}>
              <p>Private Lounge</p>
              <span>single guest experience</span>
            </div>
            <div className={styles.floatingCardAlt}>
              <p>Tonight slots</p>
              <span>19:30 / 20:20 / 21:10</span>
            </div>
          </aside>
        </div>
      </header>

      <section className={styles.metrics}>
        <article>
          <p>Точность линии</p>
          <strong>1.3 mm</strong>
        </article>
        <article>
          <p>Средний визит</p>
          <strong>58 min</strong>
        </article>
        <article>
          <p>Повторные визиты</p>
          <strong>84%</strong>
        </article>
      </section>

      <section id="services" className={styles.services}>
        <div className={styles.sectionHead}>
          <p>signature menu</p>
          <h2>Ритуалы премиум-класса</h2>
        </div>
        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <article key={service.title} className={styles.serviceCard}>
              <p>{service.title}</p>
              <span>{service.desc}</span>
              <footer>
                <small>{service.time}</small>
                <strong>{service.price}</strong>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section id="masters" className={styles.masters}>
        <div className={styles.sectionHead}>
          <p>craft team</p>
          <h2>Мастера с фирменным почерком</h2>
        </div>
        <div className={styles.masterGrid}>
          <article>
            <p>Артур</p>
            <span>Skin Fade / Texture Specialist</span>
          </article>
          <article>
            <p>Никита</p>
            <span>Classic Scissor / Business Cuts</span>
          </article>
          <article>
            <p>Марат</p>
            <span>Beard Architecture / Straight Razor</span>
          </article>
        </div>
      </section>

      <section id="booking" className={styles.booking}>
        <div className={styles.bookingText}>
          <p>online booking</p>
          <h2>Запишитесь в 2 шага</h2>
          <span>
            Оставьте контакты и выберите ритуал. Администратор подтвердит время в
            течение 7 минут.
          </span>
        </div>
        <form className={styles.form} action="#" method="post">
          <label>
            Имя
            <input type="text" name="name" placeholder="Ваше имя" required />
          </label>
          <label>
            Телефон
            <input type="tel" name="phone" placeholder="+7 (___) ___-__-__" required />
          </label>
          <label>
            Услуга
            <select name="service" defaultValue="Royal Fade" required>
              {services.map((service) => (
                <option key={service.title} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </label>
          <button type="submit">Онлайн запись в парикмахерскую</button>
        </form>
      </section>
    </main>
  );
}
