import logoLarge from '../assets/logo/gt-logo-large.png';
import Reveal from './Reveal.jsx';
import { company } from '../data/company.js';

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__copy">
          <Reveal as="p" className="eyebrow">
            About GT Tech
          </Reveal>
          <Reveal as="h2" id="about-title" className="section-title" delay={0.05}>
            Technology That Moves Your Business <span className="text-gradient">Forward.</span>
          </Reveal>
          <Reveal as="p" className="section-lead" delay={0.1}>
            GT Tech is a website development company dedicated to helping businesses establish
            and strengthen their online presence.
          </Reveal>
          <Reveal as="p" className="about__body" delay={0.15}>
            We believe a great website is more than just an online presence. It is an essential
            business tool that helps companies communicate their value, connect with customers
            and create opportunities for growth.
          </Reveal>

          <Reveal as="ul" className="about__motto" delay={0.2} aria-label="Our principles">
            {company.motto.map((word) => (
              <li key={word}>{word}</li>
            ))}
          </Reveal>
        </div>

        <Reveal className="about__visual" delay={0.1} aria-hidden="true">
          <div className="orbit">
            <span className="orbit__ring orbit__ring--1">
              <i />
            </span>
            <span className="orbit__ring orbit__ring--2">
              <i />
            </span>
            <span className="orbit__ring orbit__ring--3">
              <i />
            </span>
            <div className="orbit__core glass">
              <img src={logoLarge} alt="" width="260" height="260" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="about__tag about__tag--top glass">
            <span className="about__tag-label">GT Tech</span>
            <span className="about__tag-value">{company.fullName}</span>
          </div>
          <div className="about__tag about__tag--bottom glass">
            <span className="about__tag-label">Our promise</span>
            <span className="about__tag-value">{company.tagline}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
