import { m } from 'framer-motion';
import Reveal from './Reveal.jsx';
import { approachSteps } from '../data/services.js';

export default function Approach() {
  return (
    <section id="approach" className="section approach" aria-labelledby="approach-title">
      <div className="container">
        <header className="section-head section-head--center">
          <Reveal as="p" className="eyebrow">
            Our Development Approach
          </Reveal>
          <Reveal as="h2" id="approach-title" className="section-title" delay={0.05}>
            From Ideas to <span className="text-gradient">Digital Experiences.</span>
          </Reveal>
          <Reveal as="p" className="section-lead" delay={0.1}>
            A clear, collaborative process that keeps every project focused, transparent and on
            track.
          </Reveal>
        </header>

        <div className="timeline">
          <div className="timeline__track" aria-hidden="true">
            <m.span
              className="timeline__progress"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <ol className="timeline__list">
            {approachSteps.map(({ number, icon: Icon, title, description }, index) => (
              <Reveal as="li" key={number} className="timeline__step" delay={0.15 + index * 0.12}>
                <div className="timeline__node">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="timeline__body">
                  <span className="timeline__number">
                    <span className="visually-hidden">Step </span>
                    {number}
                  </span>
                  <h3 className="timeline__title">{title}</h3>
                  <p className="timeline__text">{description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
