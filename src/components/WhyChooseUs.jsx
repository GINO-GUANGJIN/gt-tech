import Reveal from './Reveal.jsx';
import { strengths } from '../data/services.js';

export default function WhyChooseUs() {
  return (
    <section className="section section--alt why" aria-labelledby="why-title">
      <div className="container">
        <header className="section-head">
          <Reveal as="p" className="eyebrow">
            Why Choose GT Tech
          </Reveal>
          <Reveal as="h2" id="why-title" className="section-title" delay={0.05}>
            Designed for Today. <span className="text-gradient">Built for Growth.</span>
          </Reveal>
        </header>

        <ul className="why__grid">
          {strengths.map(({ icon: Icon, title, description }, index) => (
            <Reveal as="li" key={title} className="why-card" delay={index * 0.08}>
              <span className="icon-badge">
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="why-card__title">{title}</h3>
              <p className="why-card__text">{description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
