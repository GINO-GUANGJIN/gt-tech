import Reveal from './Reveal.jsx';
import { services } from '../data/services.js';

// Track the pointer so each card can render a soft spotlight under the cursor
const trackPointer = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
};

export default function Services() {
  return (
    <section id="services" className="section section--alt services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head section-head--center">
          <Reveal as="p" className="eyebrow">
            Our Services
          </Reveal>
          <Reveal as="h2" id="services-title" className="section-title" delay={0.05}>
            Digital Solutions Built Around <span className="text-gradient">Your Business.</span>
          </Reveal>
          <Reveal as="p" className="section-lead" delay={0.1}>
            From first launch to ongoing care, we design and build websites that work as hard as
            you do.
          </Reveal>
        </header>

        <ul className="services__grid">
          {services.map(({ icon: Icon, title, description }, index) => (
            <Reveal as="li" key={title} className="services__item" delay={index * 0.06}>
              <article className="service-card card" onPointerMove={trackPointer}>
                <div className="service-card__top">
                  <span className="icon-badge">
                    <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="service-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="service-card__title">{title}</h3>
                <p className="service-card__text">{description}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
