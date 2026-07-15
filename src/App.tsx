import { useEffect, useState, type FormEvent } from "react";
import havivuAsset from "./assets/havivu.jpg";
import { advantages, effects, nav, services, site } from "./data";
import {
  ArrowRight,
  CloseIcon,
  iconMap,
  LogoMark,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  TelegramIcon,
  WhatsappIcon,
} from "./icons";

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label="На главную">
          <LogoMark className="brand-logo" />
          <span>
            <strong>{site.name}</strong>
            <small>{site.role}</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Навигация">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="button button-dark header-cta" href={site.telegram} target="_blank" rel="noreferrer">
          Написать <ArrowRight />
        </a>
        <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-label="Открыть меню">
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      {open && (
        <div className="mobile-menu shell">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          <a href={site.telegram} target="_blank" rel="noreferrer">Написать в Telegram</a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="shell hero-grid">
        <div className="hero-copy" data-reveal>
          <div className="eyebrow"><span>✦</span> Профессиональная Воздуханка</div>
          <h1>Помогаю <em>выдохнуть</em>, выговориться и снова почувствовать себя собой.</h1>
          <p>
            Я Ха Ви Ву. Хорошо слушаю, поддерживаю в сложные моменты, снимаю стресс и поднимаю самооценку. Иногда для душевного равновесия достаточно правильного человека и пары неправильных слов.
          </p>
          <div className="hero-actions">
            <a className="button button-gradient" href={site.telegram} target="_blank" rel="noreferrer">
              Написать мне <TelegramIcon />
            </a>
            <a className="button button-soft" href="#services">Посмотреть услуги <ArrowRight /></a>
          </div>
          <div className="micro-proof">
            <span>Без осуждения</span><span>Можно материться</span><span>Поддержка включена</span>
          </div>
        </div>
        <div className="hero-visual" data-reveal>
          <div className="photo-halo" />
          <div className="photo-card">
            <img src={havivuAsset} alt="Ха Ви Ву — профессиональная Воздуханка" />
            <div className="photo-caption">
              <span className="status-dot" />
              Сейчас на связи и морально устойчива
            </div>
          </div>
          <div className="floating-note note-one">«Это не конец света.<br />Максимум — вторник»</div>
          <div className="floating-note note-two">100% внимания<br />0% занудства</div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="shell about-grid">
        <div data-reveal>
          <div className="section-kicker">Обо мне</div>
          <h2>Человек, которому можно рассказать всё. Даже то, что началось со слов «только не осуждай».</h2>
        </div>
        <div className="about-card" data-reveal>
          <p>Я создаю комфортную атмосферу, в которой можно выговориться, отвлечься от проблем и немного перестать держать лицо.</p>
          <p>Не читаю скучных лекций, не выдаю универсальные советы из интернета и не делаю вид, что жизнь можно починить за пять минут. Зато внимательно слушаю, поддерживаю и помогаю посмотреть на ситуацию легче.</p>
          <div className="about-stats">
            <div><strong>100%</strong><span>внимания</span></div>
            <div><strong>0%</strong><span>осуждения</span></div>
            <div><strong>∞</strong><span>моральной поддержки</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="shell">
        <div className="section-head" data-reveal>
          <div className="section-kicker">Услуги</div>
          <h2>Чем могу помочь, кроме совета «поспать и не нервничать»</h2>
          <p>Поддержка для разных жизненных ситуаций: от серьёзного разговора до срочной эмоциональной перезагрузки.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <article className={`service-card tone-${service.tone}`} key={service.title} data-reveal style={{ transitionDelay: `${index * 45}ms` }}>
                <div className="service-icon"><Icon /></div>
                <div className="service-number">0{index + 1}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section id="why" className="section why-section">
      <div className="shell why-layout">
        <div className="sticky-copy" data-reveal>
          <div className="section-kicker">Почему со мной</div>
          <h2>Комфортно, смешно и без ощущения, что вы на допросе.</h2>
          <p>Мы не будем делать вид, что всё прекрасно. Сначала честно признаем, что всё странно. А потом подумаем, как с этим жить красиво.</p>
        </div>
        <div className="advantages-list">
          {advantages.map((item) => (
            <article className="advantage-card" key={item.number} data-reveal>
              <span>{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.desc}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Effects() {
  return (
    <section id="effects" className="section effects-section">
      <div className="shell">
        <div className="section-head" data-reveal>
          <div className="section-kicker">Не отзывы, а побочные эффекты</div>
          <h2>Что обычно происходит после общения</h2>
          <p>Здесь нет вымышленных клиентов и должностей «CEO собственной жизни». Только честные ощущения, ради которых люди и приходят поговорить.</p>
        </div>
        <div className="effects-grid">
          {effects.map((effect) => (
            <article className="effect-card" key={effect.title} data-reveal>
              <div className="effect-emoji">{effect.emoji}</div>
              <h3>{effect.title}</h3>
              <p>{effect.text}</p>
            </article>
          ))}
        </div>
        <div className="quote-strip" data-reveal>
          <span>Возможный результат:</span>
          <strong>«Я всё ещё в шоке, но теперь хотя бы красиво»</strong>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const contact = String(data.get("contact") || "");
    const message = String(data.get("message") || "");
    const text = encodeURIComponent(`Привет! Меня зовут ${name}. Связь: ${contact}.\n\nЧто случилось: ${message}`);
    window.open(`${site.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }
  return (
    <section id="contacts" className="section contact-section">
      <div className="shell contact-wrap" data-reveal>
        <div className="contact-copy">
          <div className="section-kicker light">Контакты</div>
          <h2>Всё накопилось?<br />Давайте это развоздушим.</h2>
          <p>Напишите мне. Выговориться — уже половина решения. Вторая половина иногда состоит из чая и одного очень точного мата.</p>
          <div className="contact-links">
            <a href={site.telegram} target="_blank" rel="noreferrer"><TelegramIcon /><span>Telegram<small>{site.telegramHandle}</small></span></a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer"><WhatsappIcon /><span>WhatsApp<small>{site.phone}</small></span></a>
            <a href={site.emailHref}><MailIcon /><span>Email<small>{site.email}</small></span></a>
            <a href={site.phoneHref}><PhoneIcon /><span>Позвонить<small>{site.phone}</small></span></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label>Как вас зовут?<input name="name" required placeholder="Например, будущая легенда" /></label>
          <label>Телефон или Telegram<input name="contact" required placeholder="Куда написать" /></label>
          <label>Что случилось?<textarea name="message" required rows={5} placeholder="Можно начать с: «Короче…»" /></label>
          <button className="button button-gradient" type="submit">Хочу выдохнуть <ArrowRight /></button>
          {sent && <p className="success-message">Сообщение готово и летит в WhatsApp 💨</p>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div className="brand"><LogoMark className="brand-logo" /><span><strong>{site.name}</strong><small>{site.role}</small></span></div>
        <p>© 2026 Ха Ви Ву. Все нервы защищены.</p>
        <div className="footer-links"><a href={site.telegram}>Telegram</a><a href={site.whatsapp}>WhatsApp</a><a href={site.emailHref}>Email</a></div>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main><Hero /><About /><Services /><Why /><Effects /><Contact /></main>
      <Footer />
    </>
  );
}
