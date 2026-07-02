import RequestForm from "./components/RequestForm";
import ThemeToggle from "./components/ThemeToggle";

export default function Page() {
  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <a className="brand" href="#top" aria-label="На главную">
            <span className="brand__mark" aria-hidden="true">
              🌿
            </span>
            <span className="brand__text">
              <span className="brand__title">Покос травы</span>
              <span className="brand__sub">Могилёв и район</span>
            </span>
          </a>
          <nav className="nav" aria-label="Навигация">
            <a className="nav__link" href="#prices">
              Цены
            </a>
            <a className="nav__link" href="#request">
              Заявка
            </a>
            <a className="nav__link" href="#contacts">
              Контакты
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero__inner">
            <div className="hero__content">
              <div className="eyebrow">Могилёв • район Могилёва • выезд</div>
              <h1 className="hero__title">Покос травы и стрижка газона</h1>
              <p className="hero__text">
                Аккуратно и быстро. Примерные цены — ниже. Для точной стоимости оставьте заявку: достаточно имени и номера.
              </p>
              <div className="hero__actions">
                <a className="btn btn--primary" href="#request">
                  Оставить заявку
                </a>
                <a className="btn btn--ghost" href="#prices">
                  Посмотреть цены
                </a>
              </div>
              <div className="hero__chips">
                <span className="chip">Частные участки</span>
                <span className="chip">Выезд по району</span>
                <span className="chip">По договорённости</span>
              </div>
            </div>

            <div className="hero__card" role="img" aria-label="Блок с ключевой информацией">
              <div className="stat">
                <div className="stat__k">Оценка</div>
                <div className="stat__v">По фото или на месте</div>
              </div>
              <div className="stat">
                <div className="stat__k">Цена</div>
                <div className="stat__v">Зависит от высоты и условий</div>
              </div>
              <div className="stat">
                <div className="stat__k">Сроки</div>
                <div className="stat__v">По договорённости</div>
              </div>
              <div className="divider" />
              <div className="small">Чтобы узнать точную стоимость — оставьте заявку или позвоните.</div>
            </div>
          </div>
        </section>

        <section className="section" id="prices">
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">Примерные цены</h2>
              <p className="section__subtitle">
                Стоимость указана за 1 сотку. Итог зависит от высоты травы, густоты и условий участка.
              </p>
            </div>

            <div className="grid grid--4">
              <div className="card price">
                <div className="price__title">До 20 см</div>
                <div className="price__value">8р</div>
                <div className="price__meta">Лёгкая трава</div>
              </div>
              <div className="card price">
                <div className="price__title">20–50 см</div>
                <div className="price__value">13р</div>
                <div className="price__meta">Стандарт</div>
              </div>
              <div className="card price">
                <div className="price__title">50–100 см</div>
                <div className="price__value">20р</div>
                <div className="price__meta">Густая/высокая</div>
              </div>
              <div className="card price price--accent">
                <div className="price__title">100+ см</div>
                <div className="price__value">28р</div>
                <div className="price__meta">Очень высокая</div>
              </div>
            </div>

            <div className="note">Для точной стоимости — оставьте заявку. Можно указать город/район и высоту травы.</div>
          </div>
        </section>

        <section className="section" id="request">
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">Заявка</h2>
              <p className="section__subtitle">Имя и телефон — достаточно. Остальное по желанию.</p>
            </div>

            <div className="grid grid--2">
              <div className="card card--form">
                <RequestForm />
              </div>
              <div className="card card--soft">
                <h3 style={{ margin: "0 0 10px", fontSize: 18, letterSpacing: "-0.01em", fontWeight: 900 }}>Что влияет на цену</h3>
                <ul className="list">
                  <li>высота и густота травы</li>
                  <li>неровности, деревья, кусты</li>
                  <li>объём работ</li>
                  <li>выезд (Могилёв/район)</li>
                </ul>
                <div style={{ marginTop: 14 }} className="small">
                  Если удобно — можно сразу написать в мессенджер или позвонить.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contacts">
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">Контакты</h2>
              <p className="section__subtitle">Работаю по Могилёву и району Могилёва.</p>
            </div>

            <div className="grid grid--3">
              <div className="card">
                <div className="small" style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  Телефон
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.02em", marginTop: 6 }}>
                  <a href="tel:+375445387464">+375 44 538-74-64</a>
                </div>
                <div className="small" style={{ marginTop: 8 }}>
                  Звонок / Telegram / Viber / WhatsApp
                </div>
              </div>

              <div className="card">
                <div className="small" style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  География
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.02em", marginTop: 6 }}>Могилёв и район</div>
                <div className="small" style={{ marginTop: 8 }}>
                  Выезд по договорённости
                </div>
              </div>

              <div className="card">
                <div className="small" style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  Время
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.02em", marginTop: 6 }}>По договорённости</div>
                <div className="small" style={{ marginTop: 8 }}>
                  Можно оставить заявку в любое время
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <a className="fab-call" href="tel:+375445387464" aria-label="Позвонить">
        Позвонить
      </a>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="small">© {new Date().getFullYear()} Покос травы • Могилёв и район</div>
          <div className="footer__right">
            <a className="small footer__link" href="#request">
              Заявка
            </a>
            <ThemeToggle />
          </div>
        </div>
      </footer>
    </>
  );
}
