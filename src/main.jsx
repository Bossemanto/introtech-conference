import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Danfo, Brt } from "./vehicles.jsx";
import { initCareerFest, watchRegistrationClose } from "./lcf.js";
import "./style.css";

const speakers = [
  { photo: "/assets/speaker-1.webp", name: ["Olubukola", "Oluwamese"], role: ["Country HR Manager,", "BrandCo Nigeria Limited"] },
  { photo: "/assets/speaker-2.webp", name: ["Blessing", "Emmanuel", "Macaulay"], role: ["Strategic Communications Consultant", "and Founder, PR Fusions Africa"] },
  { photo: "/assets/speaker-3.webp", name: ["Kemi Kayode", "-Akinbolade"], role: ["Project Management Executive |", "Business Leader | Entrepreneur"] },
  { photo: "/assets/speaker-4.webp", name: ["Edalyn D", "Hadjula"], role: ["Cluster Human Resources Director", "Nigeria and Rest of Sub Sahara Africa,", "Frieslandcampina WAMCO"] },
  { photo: "/assets/speaker-5.webp", name: ["Peter", "Awotola"], role: ["Senior Frontend", "Engineer at Lumilearn"] },
  { photo: "/assets/speaker-6.webp", name: ["Virtuous", "Fanny"], role: ["Technical Talent", "Manager at Tunga"] },
];

// Placeholder colours show while each photo loads
const gallerySets = [
  { id: "lagos", first: 26, colours: ["coral", "teal", "purple", "yellow", "sky", "pink", "mint", "blue", "peach", "lilac", "sun", "aqua"] },
  { id: "remote", first: 38, colours: ["pink", "mint", "blue", "peach", "lilac", "sun", "aqua", "coral", "teal", "purple", "yellow", "sky"] },
];

function withBreaks(lines, className, after = "") {
  return lines.map((line, i) => <React.Fragment key={line}>{i > 0 && <><br className={className} />{after}</>}{line}</React.Fragment>);
}

function Arrow() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7" /></svg>;
}

// "Register for free" until 11 Dec 2026, 9:00 AM Lagos time, then "Watch it on"
// (the .lcf-reg-closed class on <html> decides which one shows).
function Register({ id, modifier }) {
  const className = ["lcf-register", modifier].filter(Boolean).join(" ");
  return (
    <>
      <div className={`${className} lcf-register--live`} data-lcf-register="">
        <button className="lcf-register__toggle" type="button" aria-expanded="false" aria-controls={`lcf-live-${id}`}>
          <span>Watch it on</span>
          <Arrow />
        </button>
        <div className="lcf-register__panel" id={`lcf-live-${id}`}>
          <a className="lcf-register__option lcf-register__option--yt" href="https://bit.ly/lagoscareerfestyt" target="_blank" rel="noopener"><svg viewBox="0 0 28 20" aria-hidden="true"><rect className="lcf-ico-bg" width="28" height="20" rx="5.5" /><path className="lcf-ico-fg" d="m11.2 5.8 7.4 4.2-7.4 4.2V5.8Z" /></svg><span>YouTube</span></a>
          <a className="lcf-register__option lcf-register__option--zoom" href="https://bit.ly/lagoscareerfestzm" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect className="lcf-ico-bg" width="24" height="24" rx="6" /><path className="lcf-ico-fg" d="M5 8.6c0-.6.5-1.1 1.1-1.1h7.2c1.2 0 2.2 1 2.2 2.2v5.2c0 .6-.5 1.1-1.1 1.1H7.2C6 16 5 15 5 13.8V8.6Z" /><path className="lcf-ico-fg" d="m16.6 10.6 2.4-1.8c.4-.3.9 0 .9.4v5.6c0 .5-.5.7-.9.4l-2.4-1.8v-2.8Z" /></svg><span>Zoom</span></a>
        </div>
      </div>
      <div className={className} data-lcf-register="">
        <button className="lcf-register__toggle" type="button" aria-expanded="false" aria-controls={`lcf-register-${id}`}>
          <span>Register for free</span>
          <Arrow />
        </button>
        <div className="lcf-register__panel" id={`lcf-register-${id}`}>
          <p className="lcf-register__label">As a</p>
          <button className="lcf-register__option lcf-register__option--jobseeker" type="button" data-lcf-popup="jobseeker">Jobseeker</button>
          <button className="lcf-register__option lcf-register__option--employer" type="button" data-lcf-popup="employer">Employer</button>
          <span className="lcf-register__option lcf-register__option--exhibitor" aria-disabled="true">Exhibitor</span>
        </div>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="lcf lcf-hero" aria-label="Lagos Career Fest">
      <div className="lcf-hero__stage">
        <div className="lcf-hero__partners">
          <img src="/assets/original-03.svg" alt="Mastercard Foundation in partnership with Jobberman" width="323" height="86" />
        </div>

        {/* Join us live: replaces Register from 11 Dec 2026, 9:00 AM (see lcf-reg-closed script) */}
        <Register id="hero" modifier="" />

        <h1 className="lcf-hero__logo">
          <img src="/assets/original-04.svg" alt="Lagos Career Fest" width="940" height="313" />
        </h1>

        <p className="lcf-hero__tagline">Your end-of-year link-up for jobs, talent, business <br />and career opportunities.</p>

        <span className="lcf-hero__line lcf-hero__line--vibes" aria-hidden="true"></span>
        <span className="lcf-hero__line lcf-hero__line--connections" aria-hidden="true"></span>
        <span className="lcf-hero__line lcf-hero__line--opps" aria-hidden="true"></span>

        <span className="lcf-hero__tag lcf-hero__tag--vibes">Good vibes</span>
        <span className="lcf-hero__tag lcf-hero__tag--opps">New opportunities</span>
        <span className="lcf-hero__tag lcf-hero__tag--connections">Great connections</span>

        <span className="lcf-hero__ground" aria-hidden="true"></span>

        <div className="lcf-hero__bar">
          <p className="lcf-hero__date">
            <span>11th Dec 2026</span>
            <span className="lcf-hero__date-divider" aria-hidden="true"></span>
            <span>10<span className="lcf-hero__date-min">:00</span> AM</span>
          </p>
          <img className="lcf-hero__pin" src="/assets/original-05.svg" alt="" width="56" height="83" />
            <a className="lcf-hero__venue" href="https://maps.app.goo.gl/U3LPbroVd2DoL5oi8" target="_blank" rel="noopener">Alpha Hall, <b>Plot A3C Ikosi Rd</b>, <br />Oregun, Ikeja Lagos (DCC Estates)</a>
        </div>
      </div>
    </section>
  );
}

function Plan() {
  return (
    <section className="lcf lcf-plan" aria-label="What is your Fest Plan?">
      <div className="lcf-plan__stage">
        <img className="lcf-plan__decor lcf-plan__decor--left" src="/assets/original-06.svg" alt="" aria-hidden="true" />
        <img className="lcf-plan__decor lcf-plan__decor--right" src="/assets/original-07.svg" alt="" aria-hidden="true" />

        <div className="lcf-plan__road" aria-hidden="true">
          <div className="lcf-plan__lanes"></div>
          <div className="lcf-plan__strip">
            <div className="lcf-plan__strip-track"><span>Find your dream job</span><i></i><span>Hire a great fit</span><i></i><span>Showcase your products</span><i></i><span>Find your dream job</span><i></i><span>Hire a great fit</span><i></i><span>Showcase your products</span><i></i><span>Find your dream job</span><i></i><span>Hire a great fit</span><i></i><span>Showcase your products</span><i></i></div>
          </div>
        </div>

        <div className="lcf-plan__bus">
          <Danfo />

          <button className="lcf-plan__window lcf-plan__window--job" type="button" aria-expanded="false" aria-controls="lcf-card-job" data-lcf-window="job">
            <span className="lcf-plan__script">I am looking</span>
            <svg className="lcf-plan__chevron" viewBox="0 0 20 12" aria-hidden="true"><path d="M2 2l8 8 8-8" fill="none" stroke="currentColor" strokeWidth="3" /></svg>
            <span className="lcf-plan__label">For a job</span>
          </button>
          <button className="lcf-plan__window lcf-plan__window--hire" type="button" aria-expanded="false" aria-controls="lcf-card-hire" data-lcf-window="hire">
            <span className="lcf-plan__script">I am looking</span>
            <svg className="lcf-plan__chevron" viewBox="0 0 20 12" aria-hidden="true"><path d="M2 2l8 8 8-8" fill="none" stroke="currentColor" strokeWidth="3" /></svg>
            <span className="lcf-plan__label">To hire</span>
          </button>
          <button className="lcf-plan__window lcf-plan__window--exhibit" type="button" aria-expanded="false" aria-controls="lcf-card-exhibit" data-lcf-window="exhibit">
            <span className="lcf-plan__script">I am looking</span>
            <svg className="lcf-plan__chevron" viewBox="0 0 20 12" aria-hidden="true"><path d="M2 2l8 8 8-8" fill="none" stroke="currentColor" strokeWidth="3" /></svg>
            <span className="lcf-plan__label">To exhibit</span>
          </button>

          <div className="lcf-plan__sign">
            <h2 className="lcf-plan__sign-title"><span className="lcf-plan__sign-top">What is your</span> <span className="lcf-plan__sign-big"><img src="/assets/original-08.svg" alt="Fest Plan" width="735" height="110" /></span></h2>
            <span className="lcf-plan__sign-q" aria-hidden="true">?</span>
            <p className="lcf-plan__sign-hint"><span className="lcf-plan__sign-click">Click/</span>tap your window</p>
          </div>
        </div>

        {/* Cards: each window drops its own card (see js/lcf.js) */}
        <div className="lcf-plan__cards">
          <div className="lcf-plan__card lcf-plan__card--job" id="lcf-card-job" hidden>
            <img className="lcf-plan__char" src="/assets/original-09.webp" alt="" width="493" height="461" />
            <p className="lcf-plan__card-text">Meet employers, connect with<br />hiring teams and explore<br />career opportunities in person.</p>
            {/* CTA: wired in the links pass */}
            <button className="lcf-plan__card-cta" type="button" data-lcf-popup="jobseeker">Register for free</button>
            <a className="lcf-plan__card-cta lcf-plan__card-cta--live" href="https://bit.ly/lagoscareerfestyt" target="_blank" rel="noopener">Watch it on YouTube</a>
          </div>
          <div className="lcf-plan__card lcf-plan__card--hire" id="lcf-card-hire" hidden>
            <img className="lcf-plan__char" src="/assets/original-10.webp" alt="" width="493" height="459" />
            <p className="lcf-plan__card-text">Meet potential candidates,<br />connect with talent and find<br />people who fit your hiring needs.</p>
            {/* CTA: wired in the links pass */}
            <button className="lcf-plan__card-cta" type="button" data-lcf-popup="employer">Request a booth</button>
            <a className="lcf-plan__card-cta lcf-plan__card-cta--live" href="https://bit.ly/lagoscareerfestyt" target="_blank" rel="noopener">Watch it on YouTube</a>
          </div>
          <div className="lcf-plan__card lcf-plan__card--exhibit" id="lcf-card-exhibit" hidden>
            <img className="lcf-plan__char" src="/assets/original-11.webp" alt="" width="493" height="467" />
            {/* Exhibitor spots are full: no button, just the notice */}
            <p className="lcf-plan__card-text">Oops! It looks like we’ve<br />reached maximum capacity.<br />Kindly try again next year.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="lcf lcf-exp" aria-labelledby="lcf-exp-title">
      <div className="lcf-exp__stage">
        <h2 className="lcf-exp__heading" id="lcf-exp-title">
          <span className="lcf-exp__make">Make</span>
          <span className="lcf-exp__most"><span className="lcf-exp__most-make">Make </span>the <br className="lcf-exp__most-br" />most of your</span>
          <img className="lcf-exp__experience" src="/assets/original-12.svg" alt="Experience" width="876" height="110" />
        </h2>

        <span className="lcf-exp__road lcf-exp__road--back" aria-hidden="true"></span>
        <span className="lcf-exp__road lcf-exp__road--front" aria-hidden="true"></span>

        <ol className="lcf-exp__card">
          <li className="lcf-exp__item lcf-exp__item--1">
            <img className="lcf-exp__icon lcf-exp__icon--bus" src="/assets/original-13.svg" alt="" />
            <span className="lcf-exp__num" aria-hidden="true">1</span>
            <h3 className="lcf-exp__title">Free buses</h3>
            <p className="lcf-exp__desc">Get to the venue with ease.</p>
          </li>
          <li className="lcf-exp__item lcf-exp__item--2">
            <img className="lcf-exp__icon lcf-exp__icon--nursery" src="/assets/original-14.svg" alt="" />
            <span className="lcf-exp__num" aria-hidden="true">2</span>
            <h3 className="lcf-exp__title">On-site nursery</h3>
            <p className="lcf-exp__desc">A dedicated space for mothers <br />attending with their babies.</p>
          </li>
          <li className="lcf-exp__item lcf-exp__item--3">
            <img className="lcf-exp__icon lcf-exp__icon--sign" src="/assets/original-15.svg" alt="" />
            <span className="lcf-exp__num" aria-hidden="true">3</span>
            <h3 className="lcf-exp__title">Sign language interpreters</h3>
            <p className="lcf-exp__desc">Ensuring everyone is included.</p>
          </li>
          <li className="lcf-exp__item lcf-exp__item--4">
            <img className="lcf-exp__icon lcf-exp__icon--venue" src="/assets/original-16.svg" alt="" />
            <span className="lcf-exp__num" aria-hidden="true">4</span>
            <h3 className="lcf-exp__title">Accessible venue</h3>
            <p className="lcf-exp__desc">A space designed to accommodate <br />attendees with accessibility needs.</p>
          </li>
        </ol>

        <img className="lcf-exp__tree lcf-exp__tree--banner" src="/assets/original-17.svg" alt="" width="63" height="89" />
        {/* The BRT tows the banner: they move together (see js/lcf.js) */}
        <div className="lcf-exp__convoy">
          <div className="lcf-exp__banner" aria-hidden="true">Lagos Career Fest</div>
          <span className="lcf-exp__tow" aria-hidden="true"></span>
          <Brt />
        </div>
        <img className="lcf-exp__tree lcf-exp__tree--left" src="/assets/original-17.svg" alt="" width="63" height="89" />
        <img className="lcf-exp__tree lcf-exp__tree--right" src="/assets/original-17.svg" alt="" width="63" height="89" />
      </div>
    </section>
  );
}

function Speakers() {
  return (
    <section className="lcf lcf-spk" aria-labelledby="lcf-spk-title">
      <div className="lcf-spk__stage">
        <h2 className="lcf-spk__heading" id="lcf-spk-title">
          <span className="lcf-spk__meet">Meet the</span>
          <img className="lcf-spk__voices" src="/assets/speakers-voices.svg" alt="Voices" width="494" height="112" />
        </h2>

        <ul className="lcf-spk__cards">
          {speakers.map(({ photo, name, role }, i) => (
              <li className={`lcf-spk__card lcf-spk__card--${i + 1}`} key={photo}>
                <img className="lcf-spk__photo" src={photo} alt="" width="895" height="806" />
                <div className="lcf-spk__panel"><div className="lcf-spk__text">
                  <h3 className="lcf-spk__name">{withBreaks(name)}</h3>
                  <p className="lcf-spk__role">{withBreaks(role, "lcf-spk__br", " ")}</p>
                </div></div>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="lcf lcf-vibe" aria-labelledby="lcf-vibe-title">
      <div className="lcf-vibe__stage">
        <h2 className="lcf-vibe__heading" id="lcf-vibe-title">
          <span className="lcf-vibe__last">Last year was a</span>
          <img className="lcf-vibe__whole" src="/assets/original-18.svg" alt="Whole vibe" width="868" height="109" />
        </h2>
        <p className="lcf-vibe__sub">The people. The connections. <br className="lcf-vibe__sub-br" />The opportunities. <strong>The moments.</strong></p>

        {/* Polaroid carousel (js/lcf.js). Each set holds 12 polaroids. Photos are square-cropped WebP (852px, plus a 480px copy for phones); the placeholder colour shows while each one loads. */}
        <div className="lcf-vibe__sets" aria-roledescription="carousel">
            {gallerySets.map(({ id, colours, first }, s) => (
              <div className={`lcf-vibe__set${s ? " is-off" : ""}`} id={`lcf-vibe-${id}`} role="tabpanel" aria-labelledby={`lcf-vibe-tab-${id}`} aria-hidden={s ? "true" : undefined} key={id}>
                {colours.map((colour, i) => (
                  <figure className="lcf-pol" style={{ "--ph": `var(--lcf-ph-${colour})` }} data-index={i} key={i}>
                    <div className="lcf-pol__photo"><img src={`/assets/original-${first + i}.webp`} width="852" height="846" alt="" loading="lazy" decoding="async" /></div>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        <div className="lcf-vibe__tabs" role="tablist" aria-label="Choose an event">
          <button className="lcf-vibe__tab" id="lcf-vibe-tab-lagos" type="button" role="tab" aria-selected="true" aria-controls="lcf-vibe-lagos">Lagos career fair</button>
          <button className="lcf-vibe__tab" id="lcf-vibe-tab-remote" type="button" role="tab" aria-selected="false" aria-controls="lcf-vibe-remote" tabIndex="-1">Remote work fest</button>
        </div>

        {/* Photo consent notice */}
        <p className="lcf-vibe__consent">
          <span className="lcf-vibe__consent-tile"><img src="/assets/original-19.svg" alt="" width="75" height="75" /></span>
          <strong className="lcf-vibe__consent-head">Photos and videos will be taken at this event.</strong>
          <span className="lcf-vibe__consent-body">By attending, you consent to their use for promotional and marketing purposes.</span>
        </p>
      </div>
    </section>
  );
}

function Ready() {
  return (
    <section className="lcf lcf-ready" aria-labelledby="lcf-ready-title">
      <div className="lcf-ready__stage">
        <h2 className="lcf-ready__title" id="lcf-ready-title">
          <img className="lcf-ready__word lcf-ready__word--1" src="/assets/original-20.svg" alt="Ready?" width="619" height="129" />
          <img className="lcf-ready__word lcf-ready__word--2" src="/assets/original-20.svg" alt="" width="619" height="129" />
          <img className="lcf-ready__word lcf-ready__word--3" src="/assets/original-20.svg" alt="" width="619" height="129" />
        </h2>
        <img className="lcf-ready__badge" src="/assets/original-21.svg" alt="" width="275" height="275" />
        <img className="lcf-ready__arrow" src="/assets/original-22.svg" alt="" width="261" height="176" />
        <img className="lcf-ready__marrow" src="/assets/original-23.svg" alt="" width="97" height="299" />

        <p className="lcf-ready__date">11th Dec 2026<br />10:00 AM</p>
        {/* Phones: the date on one row, as in the hero */}
        <p className="lcf-ready__mdate">
          <span>11th Dec 2026</span>
          <span className="lcf-ready__mdate-divider" aria-hidden="true"></span>
          <span>10 AM</span>
        </p>
        <img className="lcf-ready__pin" src="/assets/original-05.svg" alt="" width="56" height="83" />
        <a className="lcf-ready__venue" href="https://maps.app.goo.gl/U3LPbroVd2DoL5oi8" target="_blank" rel="noopener">Alpha Hall, <b>Plot A3C <br className="lcf-ready__br-d" />Ikosi Rd</b>, <br className="lcf-ready__br-m" />Oregun, Ikeja <br className="lcf-ready__br-d" />Lagos (DCC Estates)</a>

        {/* Join us live: replaces Register from 11 Dec 2026, 9:00 AM (see lcf-reg-closed script) */}
        <Register id="ready" modifier="lcf-register--lg" />

        {/* On phones this runs as a ticker; the extra copy (hidden on desktop) makes the loop seamless */}
        <p className="lcf-ready__tagline">
          <span className="lcf-ready__tagline-track"><span>New connections</span><i aria-hidden="true"></i><span>Fresh opportunities</span><i aria-hidden="true"></i><span>Great vibes</span><i className="lcf-ready__dup" aria-hidden="true"></i><span className="lcf-ready__dup" aria-hidden="true">New connections</span><i className="lcf-ready__dup" aria-hidden="true"></i><span className="lcf-ready__dup" aria-hidden="true">Fresh opportunities</span><i className="lcf-ready__dup" aria-hidden="true"></i><span className="lcf-ready__dup" aria-hidden="true">Great vibes</span><i className="lcf-ready__dup" aria-hidden="true"></i></span>
        </p>

        {/* Partners */}
        <div className="lcf-ready__partners">
          <h3 className="lcf-ready__partners-head">Our partners</h3>
          <ul className="lcf-ready__logos">
            <li><img className="lcf-ready__logo lcf-ready__logo--peak" src="/assets/partner-peak.webp" alt="Peak" width="380" height="326" /></li>
            <li><img className="lcf-ready__logo lcf-ready__logo--simpli" src="/assets/partner-simpli.webp" alt="Simpli" width="429" height="264" /></li>
            <li><img className="lcf-ready__logo lcf-ready__logo--ride" src="/assets/partner-ride-share.webp" alt="Ride Share" width="401" height="182" /></li>
            <li><img className="lcf-ready__logo lcf-ready__logo--lebara" src="/assets/partner-lebara.svg" alt="Lebara" width="326" height="72" /></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function PartnerBand() {
  return (
    <section className="lcf lcf-band" aria-label="Partner with Lagos Career Fest">
      <div className="lcf-band__stage">
        <div className="lcf-band__partner">
          <p className="lcf-band__ask">Want to partner with us? Send us an <span className="lcf-band__pill">email<svg viewBox="0 0 23.149 18.005" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M20.577 14.147C20.577 14.854 19.998 15.433 19.291 15.433L3.858 15.433C3.151 15.433 2.572 14.854 2.572 14.147L2.572 3.858 10.803 10.031C11.06 10.224 11.317 10.289 11.574 10.289 11.832 10.289 12.089 10.224 12.346 10.031L20.577 3.858ZM21.863 1.029 21.799 0.965C21.091 0.322 20.191 0 19.291 0L3.858 0C2.958 0 2.057 0.322 1.286 1.029 0.45 1.736 0 2.765 0 3.858L0 14.147C0 16.269 1.736 18.005 3.858 18.005L19.291 18.005C21.413 18.005 23.149 16.269 23.149 14.147L23.149 3.858C23.149 2.765 22.699 1.736 21.863 1.029" /></svg></span> via:</p>
          <span className="lcf-band__email">marketing@jobberman.com</span>
        </div>
        {/* Logo with the small danfo, drawn at the old band's size and scaled into place */}
        <div className="lcf-band__art">
          <span className="lcf-band__square" aria-hidden="true"></span>
          <span className="lcf-band__dot" aria-hidden="true"></span>
          <img className="lcf-band__logo" src="/assets/original-24.svg" alt="Lagos Career Fest" width="607" height="202" />
          <img className="lcf-band__danfo" src="/assets/original-25.svg" alt="" width="151" height="76" />
          <span className="lcf-band__line" aria-hidden="true"></span>
        </div>
        {/* Safeguarding notice, as on jobberman.com/roundtable */}
        <p className="lcf-band__safeguard"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5 4.5 5.4v5.9c0 4.7 3.2 8.9 7.5 10.2 4.3-1.3 7.5-5.5 7.5-10.2V5.4L12 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m8.6 12.2 2.4 2.4 4.5-4.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg><span>At Jobberman, your well-being and protection matter. To report any concerns about harm, abuse, exploitation or harassment involving a Jobberman representative, contact us via <a href="mailto:safeguarding@jobberman.com">safeguarding@jobberman.com</a> or call <a href="tel:+2342018880200">02018880200</a>.</span></p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <section className="lcf lcf-footer">
    <footer className="jbf">
      <div className="jbf-top">
        <a className="jbf-logo" href="https://www.jobberman.com" target="_blank" rel="noopener">
          <img src="/assets/jobberman-landscape.svg" alt="Jobberman" width="180" height="47" />
        </a>
        <ul className="jbf-nav">
          <li><a href="https://www.jobberman.com/about" target="_blank" rel="noopener">About</a></li>
          <li><a href="https://www.jobberman.com/companies" target="_blank" rel="noopener">Companies Hiring</a></li>
          <li><a href="https://www.jobberman.com/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a></li>
          <li><a href="https://www.jobberman.com/terms" target="_blank" rel="noopener">Terms</a></li>
          <li><a href="https://www.jobberman.com/account/cv-services" target="_blank" rel="nofollow noopener">AI Career Tool</a></li>
          <li><a href="https://www.jobberman.com/employer/skills-assessments" target="_blank" rel="noopener">Skills Assessments</a></li>
          <li><a href="https://static.jobberman.com/Jobberman_Nigeria_Product_Brochure_2025.pdf" target="_blank" rel="noopener noreferrer" download="">Product Brochure</a></li>
        </ul>
      </div>

      <div className="jbf-mid">
        <ul className="jbf-social">
          <li><a href="https://www.facebook.com/jobbermannigeria" target="_blank" rel="noopener"><img src="/assets/facebook.svg" alt="Follow us on Facebook" width="48" height="48" /></a></li>
          <li><a href="https://www.instagram.com/jobbermannigeria/" target="_blank" rel="noopener"><img src="/assets/instagram.svg" alt="Follow us on Instagram" width="48" height="48" /></a></li>
          <li><a href="https://www.linkedin.com/company/jobberman" target="_blank" rel="noopener"><img src="/assets/linkedin.svg" alt="Follow us on LinkedIn" width="48" height="48" /></a></li>
          <li><a href="https://www.twitter.com/jobbermandotcom" target="_blank" rel="noopener"><img src="/assets/x.svg" alt="Follow us on X" width="48" height="48" /></a></li>
          <li><a href="https://www.youtube.com/Jobbermandotcom" target="_blank" rel="noopener"><img src="/assets/youtube.svg" alt="Follow us on YouTube" width="48" height="48" /></a></li>
          <li><a href="https://api.whatsapp.com/send/?phone=2348097202945&text=Hi&type=phone_number&app_absent=0" target="_blank" rel="noopener"><img src="/assets/whatsapp.svg" alt="Chat with us on WhatsApp" width="48" height="48" /></a></li>
          <li><a href="https://play.google.com/store/apps/details?id=com.jobberman&utm_source=jobberman.com&utm_campaign=google-play-badge&pcampaignid=MKT-Other-global-all-co-prtnr-py-2artBadge-Mar2515-1" target="_blank" rel="noopener noreferrer"><img src="/assets/google-play.svg" alt="Get it on Google Play" width="48" height="48" /></a></li>
        </ul>

        <a className="jbf-ndpa" href="https://services.ndpc.gov.ng/portal/?page=verify-c&d=ang41743642653&id=60635&sn=da35b9eb1a73f27543fcfb247660cd9e&t=audit_filing&tp=nwp_audit" target="_blank" rel="noopener">
          <img src="/assets/ndpa.png" alt="NDPA compliance certificate" />
        </a>
      </div>

      <p className="jbf-copy">© 2026 Jobberman</p>
    </footer>
    </section>
  );
}

function StickyEvent() {
  return (
    <div className="lcf-sticky" aria-label="Event details" role="region">
      <div className="lcf lcf-sticky__frame">
        <div className="lcf-sticky__bar">
          {/* Countdown to 11 Dec 2026, 10:00 Lagos time (js/lcf.js) */}
          <div className="lcf-count" data-lcf-countdown="">
            <p className="lcf-sr-only">11 December 2026, 10 AM</p>
            <div className="lcf-count__clock" aria-hidden="true">
              {["days", "hrs", "mins", "secs"].map((unit, i) => (
                <React.Fragment key={unit}>
                  {i > 0 && <span className="lcf-count__sep">:</span>}
                  <span className="lcf-count__part"><span className="lcf-count__num" data-unit={unit}><span className="lcf-count__d">0</span><span className="lcf-count__d">0</span></span><span className="lcf-count__label">{unit[0].toUpperCase() + unit.slice(1)}</span></span>
                </React.Fragment>
              ))}
              <span className="lcf-count__togo">To go</span>
            </div>
            <p className="lcf-count__msg" aria-live="polite"></p>
          </div>
          <img className="lcf-sticky__pin" src="/assets/original-05.svg" alt="" width="37" height="55" />
          <a className="lcf-sticky__venue" href="https://maps.app.goo.gl/U3LPbroVd2DoL5oi8" target="_blank" rel="noopener">Alpha Hall, <b>Plot A3C Ikosi Rd</b>, <br />Oregun, Ikeja Lagos (DCC Estates)</a>

          {/* Join us live: replaces Register from 11 Dec 2026, 9:00 AM (see lcf-reg-closed script) */}
          <Register id="sticky" modifier="lcf-register--sticky" />
        </div>
      </div>
    </div>
  );
}

const COOKIE_KEY = "career-fest-cookie-consent";

function CookieBanner() {
  const [visible, setVisible] = useState(() => {
    try { return !localStorage.getItem(COOKIE_KEY); } catch { return true; }
  });
  const dismiss = () => {
    try { localStorage.setItem(COOKIE_KEY, "dismissed"); } catch { /* storage blocked */ }
    setVisible(false);
  };
  if (!visible) return null;
  return (
    <div className="snackbar" role="region" aria-label="Cookie consent">
      <p className="snackbar-content">This website uses cookies that are necessary to deliver an enjoyable experience and ensure its correct functionality and cannot be turned off. Optional cookies are used to improve the page with analytics, by clicking “Yes, I accept” you consent to this use of cookies. <a target="_blank" rel="noopener" className="snackbar-link" href="https://www.jobberman.com/terms">Learn more</a></p>
      <div className="snackbar-btn-group">
        <button className="snackbar-btn snackbar-btn-default" onClick={dismiss}>I do not accept</button>
        <button className="snackbar-btn snackbar-btn-cta" onClick={dismiss}>Yes, I accept</button>
      </div>
      <div style={{ clear: "both" }} />
    </div>
  );
}

function App() {
  // The sections never re-render, so the page script can drive their DOM directly
  useEffect(initCareerFest, []);
  return (
    <>
      <main>
        <Hero />
        <Plan />
        <Experience />
        <Speakers />
        <Gallery />
        <Ready />
        <PartnerBand />
        <Footer />
      </main>
      <StickyEvent />
      <CookieBanner />
    </>
  );
}

watchRegistrationClose();
createRoot(document.getElementById("root")).render(<App />);
