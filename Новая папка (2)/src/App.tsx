import { useEffect, useState } from "react";
import { Bauble, Branch, Garland } from "./components/Garland";
import { Snow } from "./components/Snow";
import { SmartImg } from "./components/SmartImg";
import {
  ArrowIcon,
  BikeIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  ExternalIcon,
  MenuIcon,
  PhoneIcon,
  PinIcon,
  SparkIcon,
  StarIcon,
  TreeIcon,
} from "./components/Icons";
import { useReveal, useStatus } from "./hooks";

import heroImg from "./assets/hero.jpg";
import fireworksImg from "./assets/fireworks.jpg";
import bikesImg from "./assets/bikes.jpg";
import treesImg from "./assets/trees.jpg";
import shopImg from "./assets/shop.jpg";
import streetImg from "./assets/winter-street.jpg";
import sparklersImg from "./assets/sparklers.jpg";
import facadeImg from "./assets/facade.jpg";
import ornamentsImg from "./assets/ornaments.jpg";

const PHONE_HALL = { label: "+7 (988) 106-45-69", href: "tel:+79881064569" };
const PHONE_DIR = { label: "+7 (918) 761-51-48", href: "tel:+79187615148" };
const GIS_URL = "https://2gis.ru/mikhaylovsk/firm/70000001024885692";
const ADDRESS = "356245, Ставропольский край, г. Михайловск, ул. Гоголя, 155";

const NAV = [
  { href: "#catalog", label: "Ассортимент" },
  { href: "#holiday", label: "Праздник" },
  { href: "#gallery", label: "Галерея" },
  { href: "#contacts", label: "Контакты" },
];

const DAYS = [
  { d: "Понедельник", t: "10:00–20:00" },
  { d: "Вторник", t: "10:00–20:00" },
  { d: "Среда", t: "10:00–20:00" },
  { d: "Четверг", t: "10:00–20:00" },
  { d: "Пятница", t: "10:00–20:00" },
  { d: "Суббота", t: "09:00–20:00" },
  { d: "Воскресенье", t: "09:00–20:00" },
];

export default function App() {
  const [menu, setMenu] = useState(false);
  const status = useStatus();
  useReveal();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const onResize = () => window.innerWidth >= 960 && setMenu(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const close = () => setMenu(false);

  return (
    <div className="site">
      <a href="#main" className="skip">
        Перейти к содержимому
      </a>

      {/* ───────── ШАПКА ───────── */}
      <header className="header">
        <div className="header-bar wrap">
          <a href="#top" className="brand" onClick={close} aria-label="Трек — на главную">
            Трек
          </a>

          <nav className="nav-desktop" aria-label="Основная навигация">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href={PHONE_HALL.href} className="btn btn-gold btn-call" aria-label="Позвонить в торговый зал">
              <PhoneIcon width={20} height={20} />
              <span className="call-text">Позвонить</span>
            </a>
            <button
              type="button"
              className="burger"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? "Закрыть меню" : "Открыть меню"}
              onClick={() => setMenu((v) => !v)}
            >
              <span className={`burger-ico ${menu ? "off" : "on"}`}>
                <MenuIcon width={26} height={26} />
              </span>
              <span className={`burger-ico ${menu ? "on" : "off"}`}>
                <CloseIcon width={26} height={26} />
              </span>
            </button>
          </div>
        </div>

        <div id="mobile-menu" className={`mobile-menu ${menu ? "open" : ""}`} aria-hidden={!menu}>
          <div className="mobile-menu-inner">
            <nav className="wrap mobile-nav" aria-label="Мобильная навигация">
              {NAV.map((n, i) => (
                <a key={n.href} href={n.href} onClick={close} tabIndex={menu ? 0 : -1} style={{ transitionDelay: menu ? `${80 + i * 50}ms` : "0ms" }}>
                  <span>{n.label}</span>
                  <ArrowIcon width={20} height={20} />
                </a>
              ))}
              <div className="mobile-phones">
                <a href={PHONE_HALL.href} className="btn btn-gold btn-block" tabIndex={menu ? 0 : -1}>
                  <PhoneIcon width={20} height={20} />
                  <span>Торговый зал: {PHONE_HALL.label}</span>
                </a>
                <a href={PHONE_DIR.href} className="btn btn-ghost btn-block" tabIndex={menu ? 0 : -1}>
                  <PhoneIcon width={20} height={20} />
                  <span>Директор: {PHONE_DIR.label}</span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main id="main">
        {/* ───────── ГЛАВНЫЙ ЭКРАН ───────── */}
        <section id="top" className="hero">
          <div className="hero-bg" aria-hidden="true" style={{ backgroundImage: `url(${fireworksImg})` }} />
          <div className="hero-vignette" aria-hidden="true" />
          <Snow />
          <i className="bokeh b1" aria-hidden="true" />
          <i className="bokeh b2" aria-hidden="true" />
          <i className="bokeh b3" aria-hidden="true" />
          <Garland className="hero-garland" seed={11} sag={30} swag={300} scale={1} />
          <Garland className="hero-garland hero-garland-2" seed={42} sag={16} swag={190} scale={0.72} />

          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow" data-reveal>
                <StarIcon width={14} height={14} />
                <span>Михайловск · ул. Гоголя, 155</span>
              </p>
              <h1 className="hero-title" data-reveal style={{ ["--d" as string]: "80ms" }}>
                Новый год —
                <br />
                <em>на полном ходу</em>
              </h1>
              <p className="hero-lead" data-reveal style={{ ["--d" as string]: "160ms" }}>
                Магазин «Трек»: салюты, петарды и римские свечи для праздничной ночи, велосипеды и самокаты для
                движения, новогодние ёлки для дома.
              </p>

              <div className="hero-cta" data-reveal style={{ ["--d" as string]: "240ms" }}>
                <a href="#catalog" className="btn btn-red btn-lg">
                  <span>Смотреть ассортимент</span>
                  <ArrowIcon width={20} height={20} />
                </a>
                <a href="#contacts" className="btn btn-outline btn-lg">
                  <PinIcon width={20} height={20} />
                  <span>Как добраться</span>
                </a>
              </div>

              <ul className="hero-facts" data-reveal style={{ ["--d" as string]: "320ms" }}>
                <li>
                  <ClockIcon width={20} height={20} />
                  <span>Ежедневно, до 20:00</span>
                </li>
                <li>
                  <PhoneIcon width={20} height={20} />
                  <a href={PHONE_HALL.href}>{PHONE_HALL.label}</a>
                </li>
              </ul>
            </div>

            <div className="hero-visual" data-reveal style={{ ["--d" as string]: "200ms" }}>
              <figure className="arch">
                <div className="arch-frame">
                  <SmartImg src={heroImg} alt="Иллюстрация: новогодняя ёлка с гирляндами, салют над зимним городом, велосипед и самокат на снегу" eager className="arch-img" />
                </div>
                <figcaption className="illus-tag">Иллюстрация</figcaption>
              </figure>
              <div className="hero-badge">
                <span className={`dot ${status.open ? "ok" : ""}`} aria-hidden="true" />
                <span>{status.text}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── АССОРТИМЕНТ ───────── */}
        <section id="catalog" className="section catalog">
          <div className="wrap">
            <header className="section-head" data-reveal>
              <p className="eyebrow eyebrow-red">
                <StarIcon width={14} height={14} />
                <span>Ассортимент</span>
              </p>
              <h2 className="h2">
                Три направления — <em>один адрес</em>
              </h2>
              <p className="section-lead">
                Заходите в торговый зал на Гоголя, 155. Наличие конкретных товаров лучше уточнять по телефону.
              </p>
            </header>

            <div className="catalog-grid">
              {/* Пиротехника */}
              <article className="card card-pyro" data-reveal>
                <div className="card-media">
                  <SmartImg src={fireworksImg} alt="Иллюстрация: праздничный салют в ночном небе" className="card-img" />
                  <span className="illus-tag illus-tag-corner">Иллюстрация</span>
                </div>
                <div className="card-body">
                  <div className="card-top">
                    <span className="card-num">01</span>
                    <span className="card-ico">
                      <SparkIcon width={26} height={26} />
                    </span>
                  </div>
                  <h3 className="card-title">Пиротехника</h3>
                  <p className="card-text">Салюты, петарды, римские свечи и другие товары для праздничного вечера.</p>
                  <ul className="chips">
                    <li>Салюты</li>
                    <li>Петарды</li>
                    <li>Римские свечи</li>
                    <li>Другая пиротехника</li>
                  </ul>
                  <p className="card-note">Перед использованием внимательно читайте инструкцию на упаковке.</p>
                  <a href={PHONE_HALL.href} className="card-link">
                    <PhoneIcon width={18} height={18} />
                    <span>Уточнить наличие по телефону</span>
                  </a>
                </div>
              </article>

              {/* Велосипеды */}
              <article className="card card-bike" data-reveal style={{ ["--d" as string]: "120ms" }}>
                <div className="card-media">
                  <SmartImg src={bikesImg} alt="Иллюстрация: велосипеды и самокаты на снегу, украшенные гирляндой" className="card-img" />
                  <span className="illus-tag illus-tag-corner">Иллюстрация</span>
                </div>
                <div className="card-body">
                  <div className="card-top">
                    <span className="card-num">02</span>
                    <span className="card-ico">
                      <BikeIcon width={28} height={28} />
                    </span>
                  </div>
                  <h3 className="card-title">Велосипеды и самокаты</h3>
                  <p className="card-text">Велосипеды, самокаты и другие средства передвижения для прогулок и поездок.</p>
                  <ul className="chips">
                    <li>Велосипеды</li>
                    <li>Самокаты</li>
                    <li>Другие средства передвижения</li>
                  </ul>
                  <a href={PHONE_HALL.href} className="card-link">
                    <PhoneIcon width={18} height={18} />
                    <span>Уточнить наличие по телефону</span>
                  </a>
                </div>
              </article>

              {/* Ёлки */}
              <article className="card card-tree" data-reveal style={{ ["--d" as string]: "200ms" }}>
                <div className="card-media">
                  <SmartImg src={treesImg} alt="Иллюстрация: ряд новогодних ёлок в снегу с тёплыми огоньками" className="card-img" />
                  <span className="illus-tag illus-tag-corner">Иллюстрация</span>
                </div>
                <div className="card-body">
                  <div className="card-top">
                    <span className="card-num">03</span>
                    <span className="card-ico">
                      <TreeIcon width={26} height={26} />
                    </span>
                  </div>
                  <h3 className="card-title">Новогодние ёлки</h3>
                  <p className="card-text">Главная героиня праздника. Приходите выбрать ту, что станет центром вашего Нового года.</p>
                  <ul className="chips">
                    <li>Новогодние ёлки</li>
                  </ul>
                  <a href={PHONE_HALL.href} className="card-link">
                    <PhoneIcon width={18} height={18} />
                    <span>Уточнить наличие по телефону</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ───────── ПРАЗДНИЧНЫЙ БЛОК ───────── */}
        <section id="holiday" className="section holiday">
          <div className="holiday-bg" aria-hidden="true" />
          <Branch className="branch branch-tl" seed={5} />
          <Branch className="branch branch-br" seed={9} />
          <Garland className="holiday-garland" seed={73} sag={24} swag={260} scale={0.9} />
          <div className="baubles" aria-hidden="true">
            <Bauble tone="red" size={52} cord={64} delay={0} className="bb1" />
            <Bauble tone="gold" size={44} cord={110} delay={-1.4} className="bb2" />
            <Bauble tone="blue" size={40} cord={48} delay={-2.6} className="bb3" />
          </div>

          <div className="wrap holiday-grid">
            <div className="holiday-copy" data-reveal>
              <p className="eyebrow">
                <StarIcon width={14} height={14} />
                <span>Праздничный сезон</span>
              </p>
              <h2 className="h2 h2-light">
                Всё для праздника <em>и для движения</em>
              </h2>
              <p className="holiday-lead">
                В «Треке» можно найти товары и для новогодней ночи, и для активных дней: салюты и петарды, новогодние
                ёлки, велосипеды и самокаты. Приходите в торговый зал и выбирайте на месте.
              </p>

              <ol className="steps">
                <li>
                  <span className="step-n">Небо</span>
                  <span className="step-t">Салюты, петарды и римские свечи</span>
                </li>
                <li>
                  <span className="step-n">Дом</span>
                  <span className="step-t">Новогодние ёлки</span>
                </li>
                <li>
                  <span className="step-n">Дорога</span>
                  <span className="step-t">Велосипеды, самокаты и другие средства передвижения</span>
                </li>
              </ol>

              <a href="#contacts" className="btn btn-gold btn-lg">
                <PinIcon width={20} height={20} />
                <span>Как добраться</span>
              </a>
            </div>

            <div className="collage" data-reveal style={{ ["--d" as string]: "150ms" }}>
              <figure className="polaroid p1">
                <SmartImg src={streetImg} alt="Иллюстрация: заснеженная улица с новогодней иллюминацией" className="pol-img" />
                <figcaption>Иллюстрация</figcaption>
              </figure>
              <figure className="polaroid p2">
                <SmartImg src={sparklersImg} alt="Иллюстрация: бенгальские огни зимним вечером на фоне ёлки" className="pol-img" />
                <figcaption>Иллюстрация</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ───────── ГАЛЕРЕЯ ───────── */}
        <section id="gallery" className="section gallery">
          <div className="wrap">
            <header className="section-head section-head-light" data-reveal>
              <p className="eyebrow">
                <StarIcon width={14} height={14} />
                <span>Галерея</span>
              </p>
              <h2 className="h2 h2-light">
                Атмосфера <em>праздничной витрины</em>
              </h2>
              <p className="section-lead section-lead-light">
                Изображения в галерее иллюстративные: это не фотографии магазина и не снимки его товаров.
              </p>
            </header>

            <div className="gallery-grid">
              <figure className="g-item g-a" data-reveal>
                <SmartImg src={shopImg} alt="Иллюстрация: торговый зал, украшенный к Новому году, с велосипедами, самокатами и ёлочками" className="g-img" />
                <figcaption>
                  <span>Торговый зал к Новому году</span>
                  <b className="illus-tag">Иллюстрация</b>
                </figcaption>
              </figure>
              <figure className="g-item g-b" data-reveal style={{ ["--d" as string]: "100ms" }}>
                <SmartImg src={ornamentsImg} alt="Иллюстрация: еловые ветви с красными и золотыми шарами и огоньками" className="g-img" />
                <figcaption>
                  <span>Ёлочные украшения</span>
                  <b className="illus-tag">Иллюстрация</b>
                </figcaption>
              </figure>
              <figure className="g-item g-c" data-reveal style={{ ["--d" as string]: "200ms" }}>
                <SmartImg src={facadeImg} alt="Иллюстрация: вечерний фасад магазина с праздничной подсветкой" className="g-img" />
                <figcaption>
                  <span>Вечерний фасад</span>
                  <b className="illus-tag">Иллюстрация</b>
                </figcaption>
              </figure>
              <div className="g-item g-d g-note" data-reveal style={{ ["--d" as string]: "300ms" }}>
                <h3>Настоящие фотографии магазина</h3>
                <p>Снимки торгового зала и товаров публикуются в карточке магазина «Трек» в 2ГИС.</p>
                <a href={GIS_URL} target="_blank" rel="noopener noreferrer" className="text-link">
                  <span>Открыть карточку в 2ГИС</span>
                  <ExternalIcon width={18} height={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── КОНТАКТЫ ───────── */}
        <section id="contacts" className="section contacts">
          <div className="wrap">
            <header className="section-head" data-reveal>
              <p className="eyebrow eyebrow-red">
                <StarIcon width={14} height={14} />
                <span>Контакты</span>
              </p>
              <h2 className="h2">
                Ждём вас <em>на Гоголя, 155</em>
              </h2>
            </header>

            <div className="contacts-grid">
              <div className="contact-card contact-main" data-reveal>
                <div className="c-row">
                  <span className="c-ico">
                    <PinIcon width={24} height={24} />
                  </span>
                  <div className="c-body">
                    <h3 className="c-label">Адрес</h3>
                    <address className="c-address">{ADDRESS}</address>
                  </div>
                </div>

                <div className="c-row">
                  <span className="c-ico">
                    <PhoneIcon width={24} height={24} />
                  </span>
                  <div className="c-body">
                    <h3 className="c-label">Телефоны</h3>
                    <div className="phones">
                      <a href={PHONE_HALL.href} className="phone-btn">
                        <small>Торговый зал</small>
                        <strong>{PHONE_HALL.label}</strong>
                      </a>
                      <a href={PHONE_DIR.href} className="phone-btn">
                        <small>Директор</small>
                        <strong>{PHONE_DIR.label}</strong>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="c-actions">
                  <a href={GIS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-red btn-lg">
                    <PinIcon width={20} height={20} />
                    <span>Открыть на карте</span>
                  </a>
                  <a href={GIS_URL} target="_blank" rel="noopener noreferrer" className="text-link text-link-dark">
                    <span>Карточка магазина «Трек» в 2ГИС</span>
                    <ExternalIcon width={18} height={18} />
                  </a>
                </div>
              </div>

              <div className="contact-side">
                <div className="contact-card schedule" data-reveal style={{ ["--d" as string]: "120ms" }}>
                  <div className="c-row">
                    <span className="c-ico">
                      <ClockIcon width={24} height={24} />
                    </span>
                    <div className="c-body">
                      <h3 className="c-label">График работы</h3>
                      <p className={`open-pill ${status.open ? "ok" : ""}`}>
                        <span className="dot" aria-hidden="true" />
                        <span>{status.text}</span>
                      </p>
                    </div>
                  </div>
                  <dl className="hours">
                    <div className="hours-group">
                      <dt>Понедельник — пятница</dt>
                      <dd>10:00–20:00</dd>
                    </div>
                    <div className="hours-group">
                      <dt>Суббота и воскресенье</dt>
                      <dd>09:00–20:00</dd>
                    </div>
                  </dl>
                  <ul className="week" aria-label="Расписание по дням недели">
                    {DAYS.map((x, i) => (
                      <li key={x.d} className={i === status.today ? "today" : ""}>
                        {i === status.today && <CheckIcon width={16} height={16} />}
                        <span>{x.d}</span>
                        <b>{x.t}</b>
                      </li>
                    ))}
                  </ul>
                </div>

                <figure className="contact-photo" data-reveal style={{ ["--d" as string]: "220ms" }}>
                  <SmartImg src={facadeImg} alt="Иллюстрация: вечерний фасад магазина с праздничной подсветкой" className="cp-img" />
                  <figcaption className="illus-tag illus-tag-corner">Иллюстрация</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ───────── ПОДВАЛ ───────── */}
      <footer className="footer">
        <Garland className="footer-garland" seed={101} sag={14} swag={200} scale={0.7} />
        <div className="wrap footer-grid">
          <div className="f-col f-brand">
            <p className="f-name">Трек</p>
            <p className="f-sub">Пиротехника, велосипеды, самокаты и новогодние ёлки в Михайловске.</p>
          </div>
          <div className="f-col">
            <h3>Адрес</h3>
            <address>{ADDRESS}</address>
            <a href={GIS_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              <span>Открыть на карте</span>
              <ExternalIcon width={16} height={16} />
            </a>
          </div>
          <div className="f-col">
            <h3>Телефоны</h3>
            <p>
              Торговый зал
              <br />
              <a href={PHONE_HALL.href}>{PHONE_HALL.label}</a>
            </p>
            <p>
              Директор
              <br />
              <a href={PHONE_DIR.href}>{PHONE_DIR.label}</a>
            </p>
          </div>
          <div className="f-col">
            <h3>График работы</h3>
            <p>Понедельник — пятница: 10:00–20:00</p>
            <p>Суббота и воскресенье: 09:00–20:00</p>
          </div>
        </div>
        <div className="wrap f-bottom">
          <p>Изображения на сайте иллюстративные и не являются фотографиями магазина или его товаров.</p>
          <a href="#top" className="to-top">
            Наверх
          </a>
        </div>
      </footer>
    </div>
  );
}
