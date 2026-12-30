import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const planCharacters = [9, 10, 11].map((n) => `/assets/original-${String(n).padStart(2, "0")}.webp`);
const galleryImages = Array.from({ length: 24 }, (_, i) =>
  `/assets/original-${String(i + 26).padStart(2, "0")}.webp`,
);

const MAP_URL = "https://maps.app.goo.gl/U3LPbroVd2DoL5oi8";

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

function Registration({ className = "" }) {
  const [open, setOpen] = useState(false);
  const choices = [
    ["Jobseeker", "https://docs.google.com/forms/d/e/1FAIpQLSeRbq_WbJtG3RZumz0nymk-v7KIssLR65r7WeycyxxmkQdN9A/viewform"],
    ["Employer", "https://docs.google.com/forms/d/e/1FAIpQLSevAqPwFkeiU02s1sVxe3jyqp2Hk6y8vaQ18wAgaXVGVo9MoQ/viewform"],
    ["Exhibitor", "https://docs.google.com/forms/d/e/1FAIpQLScDvAYrRoGnHCwPuOIiZ3gNKEPDHxjZjnpesDCG4YJy2XXg9g/viewform"],
  ];
  return (
    <div className={`register ${className}`}>
      <button className="register__toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        REGISTER FOR FREE <Arrow />
      </button>
      {open && <div className="register__menu" role="group" aria-label="Register as">
        <span>AS A</span>
        {choices.map(([label, href]) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{label}</a>)}
      </div>}
    </div>
  );
}

const planOptions = [
  {
    id: "job",
    first: "FOR A JOB",
    accent: "purple",
    text: "Meet employers, connect with hiring teams and explore career opportunities in person.",
    action: "REGISTER FOR FREE",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSeRbq_WbJtG3RZumz0nymk-v7KIssLR65r7WeycyxxmkQdN9A/viewform",
  },
  {
    id: "hire",
    first: "TO HIRE",
    accent: "blue",
    text: "Meet potential candidates, connect with talent and find people who fit your hiring needs.",
    action: "REQUEST A BOOTH",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSevAqPwFkeiU02s1sVxe3jyqp2Hk6y8vaQ18wAgaXVGVo9MoQ/viewform",
  },
  {
    id: "exhibit",
    first: "TO EXHIBIT",
    accent: "teal",
    text: "Put your business in the spotlight and connect with attendees at the festival.",
    action: "REQUEST A SPOT",
    href: "https://docs.google.com/forms/d/e/1FAIpQLScDvAYrRoGnHCwPuOIiZ3gNKEPDHxjZjnpesDCG4YJy2XXg9g/viewform",
  },
];

function Hero() {
  return <section className="hero" aria-label="Lagos Career Fest">
    <div className="hero__top">
      <img className="hero__partners" src="/assets/original-03.svg" alt="Mastercard Foundation in partnership with Jobberman" />
      <Registration className="hero__register" />
    </div>
    <h1 className="hero__logo"><img src="/assets/original-04.svg" alt="Lagos Career Fest" /></h1>
    <p className="hero__subtitle">Your end-of-year link-up for jobs, talent, business<br className="desktop-break" /> and career opportunities.</p>
    <div className="hero__vibes">
      <i className="hero__line hero__line--vibes" aria-hidden="true" />
      <i className="hero__line hero__line--connections" aria-hidden="true" />
      <i className="hero__line hero__line--opps" aria-hidden="true" />
      <span>Good vibes</span><span>New opportunities</span><span>Great connections</span>
    </div>
    <div className="event-bar">
      <strong>11TH DEC 2026<br />10:00 AM</strong>
      <img className="pin" src="/assets/original-05.svg" alt="" />
      <a href={MAP_URL} target="_blank" rel="noreferrer">Alpha Hall, Plot A3C Ikosi Rd,<br />Oregun, Ikeja Lagos (DCC Estates)</a>
    </div>
  </section>;
}

function Plan() {
  const [selected, setSelected] = useState(null);
  return <section className={`plan${selected ? " plan--selected" : ""}`} aria-label="What is your Fest Plan?">
    <div className="ticker" aria-hidden="true">{Array.from({ length: 3 }, (_, i) => <span key={i}>FIND YOUR DREAM JOB　 HIRE A GREAT FIT　 SHOWCASE YOUR PRODUCTS　</span>)}</div>
    <div className="plan__inner">
      <img className="plan__decor plan__decor--left" src="/assets/original-06.svg" alt="" />
      <img className="plan__decor plan__decor--right" src="/assets/original-07.svg" alt="" />
      <img className="plan__bus" src="/assets/original-25.svg" alt="" />
      <div className="plan__road" aria-hidden="true"><div className="plan__lanes" /></div>
      <div className="plan__heading"><h2>WHAT IS YOUR<br /><img src="/assets/original-08.svg" alt="Fest Plan" /><b>?</b></h2><p>CLICK/TAP YOUR WINDOW</p></div>
      <div className="plan__windows">{planOptions.map((option) => <button key={option.id} aria-expanded={selected === option.id} className={`plan__window ${selected === option.id ? "is-selected" : ""}`} onClick={() => setSelected(selected === option.id ? null : option.id)}><span className="plan__script">I am looking</span><svg className="plan__chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg><span className="plan__label">{option.first}</span></button>)}</div>
      {selected && <article className="plan__card"><img src={planCharacters[planOptions.findIndex((option) => option.id === selected)]} alt="" /><p>{planOptions.find((option) => option.id === selected).text}</p><a href={planOptions.find((option) => option.id === selected).href} target="_blank" rel="noreferrer">{planOptions.find((option) => option.id === selected).action}<Arrow /></a></article>}
    </div>
  </section>;
}

function ExperienceConvoy() {
  const flagSlices = Array.from({ length: 32 }, (_, i) => {
    const fromTow = (31 - i) / 31;
    return <span
      className="experience__slice"
      key={i}
      style={{
        "--i": i,
        "--amp": (5 * fromTow).toFixed(2),
        "--lag": (fromTow * 0.7).toFixed(3),
        "--left": `calc(-${i * 16} * var(--u))`,
        left: `calc(${i * 16} * var(--u))`,
        width: "calc(16.6 * var(--u))",
      }}
    >
      <span className="experience__banner-copy">Lagos Career Fest</span>
    </span>;
  });
  return <div className="experience__road-scene" aria-hidden="true">
    <div className="experience__road-layer">
      <div className="experience__road experience__road--back" />
      <div className="experience__road experience__road--front" />
      <img className="experience__tree experience__tree--banner" src="/assets/original-17.svg" alt="" />
      <img className="experience__tree experience__tree--left" src="/assets/original-17.svg" alt="" />
      <img className="experience__tree experience__tree--right" src="/assets/original-17.svg" alt="" />
      <div className="experience__convoy">
        <div className="experience__banner is-flag">{flagSlices}</div>
        <span className="experience__tow" />
        <img className="experience__bus" src="/assets/lcf-brt.svg" alt="" />
      </div>
    </div>
  </div>;
}

function Experience() {
  const benefits = [
    ["Free buses", "Get to the venue with ease."],
    ["On-site nursery", "A dedicated space for mothers attending with their babies."],
    ["Sign language interpreters", "Ensuring everyone is included."],
    ["Accessible venue", "A space designed to accommodate attendees with accessibility needs."],
  ];
  useEffect(() => {
    const section = document.querySelector(".experience");
    if (!section) return undefined;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        section.classList.add("is-active");
        observer.disconnect();
      }
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return <section className="experience">
    <div className="experience__inner">
      <h2><span className="experience__make">Make</span><span className="experience__most">THE MOST OF YOUR</span><img src="/assets/original-12.svg" alt="Experience" /></h2>
      <ol>{benefits.map(([title, copy], i) => <li key={title}><b aria-hidden="true">{i + 1}</b><img src={`/assets/original-${String(i + 13).padStart(2, "0")}.svg`} alt="" /><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
    </div>
    <ExperienceConvoy />
  </section>;
}

function Gallery() {
  const [tab, setTab] = useState(0);
  return <section className="vibe">
    <div className="vibe__heading"><h2>Last year was a<br /><img src="/assets/original-18.svg" alt="Whole vibe" /></h2><p>The people. The connections.<br />The opportunities.<br /><strong>The moments.</strong></p></div>
    <div className="gallery" aria-label="Photos from last year">
      <div className="gallery__stage" role="tabpanel" aria-label={tab === 0 ? "Lagos career fair" : "Remote work fest"}>
        {galleryImages.slice(tab * 12, tab * 12 + 12).map((src, i) => <div className={`gallery__photo gallery__photo--${i}`} key={`${tab}-${i}`}><img src={src} alt="" /></div>)}
      </div>
      <div className="gallery__tabs" role="tablist" aria-label="Choose an event">
        {["Lagos career fair", "Remote work fest"].map((name, i) => <button role="tab" aria-selected={tab === i} className={tab === i ? "active" : ""} key={name} onClick={() => setTab(i)}>{name}</button>)}
      </div>
    </div>
    <p className="vibe__notice"><img className="vibe__notice-tile" src="/assets/original-19.svg" alt="" /><strong>Photos and videos will be taken at this event.</strong> By attending, you consent to their use for promotional and marketing purposes.</p>
  </section>;
}

function Ready() {
  return <section className="ready">
    <h2>
      <img className="ready__word ready__word--1" src="/assets/original-20.svg" alt="Ready?" />
      <img className="ready__word ready__word--2" src="/assets/original-20.svg" alt="" />
      <img className="ready__word ready__word--3" src="/assets/original-20.svg" alt="" />
    </h2>
    <img className="ready__badge" src="/assets/original-21.svg" alt="" />
    <img className="ready__arrow" src="/assets/original-22.svg" alt="" />
    <img className="ready__marrow" src="/assets/original-23.svg" alt="" />
    <p><strong>11TH DEC 2026</strong><i className="ready__date-divider" aria-hidden="true" /><span>10:00 AM</span></p>
    <img className="ready__pin" src="/assets/original-05.svg" alt="" />
    <a className="ready__map" href={MAP_URL} target="_blank" rel="noreferrer">Alpha Hall, <strong>Plot A3C <br className="ready__br-desktop" />Ikosi Rd</strong>, <br className="ready__br-mobile" />Oregun, Ikeja <br className="ready__br-desktop" />Lagos (DCC Estates)</a>
    <Registration className="ready__register" />
    <div className="ready__ticker" aria-hidden="true"><span>{"NEW CONNECTIONS　 FRESH OPPORTUNITIES　 GREAT VIBES　".repeat(2)}</span></div>
  </section>;
}

function StickyEvent() {
  const [now, setNow] = useState(Date.now());
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const eventBar = document.querySelector(".event-bar");
      const ready = document.querySelector(".ready");
      setVisible(Boolean(eventBar && ready && eventBar.getBoundingClientRect().bottom < 0 && ready.getBoundingClientRect().top > window.innerHeight));
    };
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    updateVisibility();
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const start = Date.parse("2026-12-11T10:00:00+01:00");
  const end = Date.parse("2026-12-11T16:00:00+01:00");
  const remaining = Math.max(0, Math.floor((start - now) / 1000));
  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
  const labels = ["Days", "Hrs", "Mins", "Secs"];
  const message = now >= end ? "See you next year" : now >= start ? "Happening now" : null;

  return <aside className={`sticky-event${visible ? " is-shown" : ""}`} aria-label="Event details" role="region">
    <div className="sticky-event__bar">
      <div className={`sticky-event__count${message ? " is-message" : ""}`} aria-label="Countdown to 11 December 2026, 10 AM">
        {message ? <span className="sticky-event__message">{message}</span> : <div className="sticky-event__clock">
          {values.map((value, i) => <React.Fragment key={labels[i]}>
            {i > 0 && <span className="sticky-event__separator">:</span>}
            <span className="sticky-event__part"><span className="sticky-event__digits">{String(value).padStart(2, "0").split("").map((digit, j) => <span className="sticky-event__digit" key={j}>{digit}</span>)}</span><span className="sticky-event__label">{labels[i]}</span></span>
          </React.Fragment>)}
          <span className="sticky-event__togo">To go</span>
        </div>}
      </div>
      <img className="sticky-event__pin" src="/assets/original-05.svg" alt="" />
      <a className="sticky-event__map" href={MAP_URL} target="_blank" rel="noreferrer">Alpha Hall, <b>Plot A3C Ikosi Rd</b>,<br />Oregun, Ikeja Lagos (DCC Estates)</a>
      <Registration className="register--sticky" />
    </div>
  </aside>;
}

const footerLinks = [
  ["About", "https://www.jobberman.com/about"],
  ["Companies Hiring", "https://www.jobberman.com/companies"],
  ["Privacy Policy", "https://www.jobberman.com/privacy-policy"],
  ["Terms", "https://www.jobberman.com/terms"],
  ["AI Career Tool", "https://www.jobberman.com/account/cv-services"],
  ["Skills Assessments", "https://www.jobberman.com/employer/skills-assessments"],
  ["Product Brochure", "https://static.jobberman.com/Jobberman_Nigeria_Product_Brochure_2025.pdf"],
];
const socialLinks = [
  ["Facebook", "https://www.facebook.com/jobbermannigeria", "facebook.svg"],
  ["Instagram", "https://www.instagram.com/jobbermannigeria/", "instagram.svg"],
  ["LinkedIn", "https://www.linkedin.com/company/jobberman", "linkedin.svg"],
  ["X", "https://www.twitter.com/jobbermandotcom", "x.svg"],
  ["YouTube", "https://www.youtube.com/Jobbermandotcom", "youtube.svg"],
  ["WhatsApp", "https://api.whatsapp.com/send/?phone=2348097202945&text=Hi&type=phone_number&app_absent=0", "whatsapp.svg"],
  ["Google Play", "https://play.google.com/store/apps/details?id=com.jobberman&utm_source=jobberman&utm_campaign=google-play-badge", "google-play.svg"],
];

function Footer() {
  return <>
    <section className="partner-band"><p>Want to partner with us? Send us an <a href="mailto:marketing@jobberman.com">email <Arrow /></a> via:</p><a className="partner-band__address" href="mailto:marketing@jobberman.com">marketing@jobberman.com</a><img className="partner-band__logo" src="/assets/original-24.svg" alt="Lagos Career Fest" /><img className="partner-band__danfo" src="/assets/original-25.svg" alt="" /><p className="partner-band__safeguard"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5 4.5 5.4v5.9c0 4.7 3.2 8.9 7.5 10.2 4.3-1.3 7.5-5.5 7.5-10.2V5.4L12 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m8.6 12.2 2.4 2.4 4.5-4.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg><span>At Jobberman, your well-being and protection matter. To report any concerns about harm, abuse, exploitation or harassment involving a Jobberman representative, contact us via <a href="mailto:safeguarding@jobberman.com">safeguarding@jobberman.com</a> or call <a href="tel:02018882000">02018882000</a>.</span></p></section>
    <footer className="footer">
      <a href="https://www.jobberman.com/" className="footer__logo"><img src="/assets/jobberman-landscape.svg" alt="Jobberman" /></a>
      <nav>{footerLinks.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</nav>
      <div className="footer__social">{socialLinks.map(([label, href, icon]) => <a href={href} aria-label={label === "WhatsApp" ? "Chat with us on WhatsApp" : label === "Google Play" ? "Get it on Google Play" : `Follow us on ${label}`} key={label}><img src={`/assets/${icon}`} alt="" /></a>)}</div>
      <a className="footer__ndpa" href="https://services.ndpc.gov.ng/portal/?page=verify-c&d=ang41743642653&id=60635&sn=da35b9eb1a73f27543fcfb247660cd9e&t=audit_filing&tp=nwp_audit"><img src="/assets/ndpa.png" alt="NDPA compliance certificate" /></a>
      <p>© 2026 Jobberman</p>
    </footer>
  </>;
}

function CookieBanner() {
  const [visible, setVisible] = useState(() => !localStorage.getItem("career-fest-cookie-consent"));
  const dismiss = () => { localStorage.setItem("career-fest-cookie-consent", "dismissed"); setVisible(false); };
  if (!visible) return null;
  return <aside className="cookie" aria-label="Cookie consent"><p>This website uses cookies that are necessary to deliver an enjoyable experience and ensure its correct functionality and cannot be turned off. Optional cookies are used to improve the page with analytics, by clicking “Yes, I accept” you consent to this use of cookies. <a href="https://www.jobberman.com/terms">Learn more</a></p><div><button onClick={dismiss}>I DO NOT ACCEPT</button><button onClick={dismiss}>YES, I ACCEPT</button></div></aside>;
}

function App() {
  return <><main><Hero /><Plan /><Experience /><Gallery /><Ready /><Footer /></main><StickyEvent /><CookieBanner /></>;
}

createRoot(document.getElementById("root")).render(<App />);
