import { m } from 'framer-motion';
import { ArrowRight, MonitorSmartphone, Gauge } from 'lucide-react';
import NetworkCanvas from './NetworkCanvas.jsx';
import { handleAnchorClick } from '../utils/scroll.js';

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay },
});

/** Decorative browser + phone mock-up illustrating responsive website work. */
function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-visual__glow" />

      <div className="browser glass">
        <div className="browser__bar">
          <span className="browser__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser__url">yourbusiness.com</span>
          <span className="browser__spacer" />
        </div>
        <div className="browser__body">
          <div className="mock-nav">
            <span className="mock-logo" />
            <span className="mock-links">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="mock-btn" />
          </div>
          <div className="mock-hero">
            <div className="mock-hero__copy">
              <span className="mock-line mock-line--xl" />
              <span className="mock-line mock-line--lg" />
              <span className="mock-line mock-line--md" />
              <span className="mock-cta">
                <i />
                <i />
              </span>
            </div>
            <div className="mock-hero__media" />
          </div>
          <div className="mock-cards">
            {[0, 1, 2].map((i) => (
              <div className="mock-card" key={i}>
                <span className="mock-card__icon" />
                <span className="mock-line mock-line--sm" />
                <span className="mock-line mock-line--xs" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="phone">
        <div className="phone__screen">
          <span className="phone__notch" />
          <span className="mock-line mock-line--sm" />
          <div className="phone__media" />
          <span className="mock-line mock-line--md" />
          <span className="mock-line mock-line--xs" />
          <span className="phone__cta" />
        </div>
      </div>

      <div className="hero-chip hero-chip--a glass">
        <MonitorSmartphone size={16} />
        Responsive by design
      </div>
      <div className="hero-chip hero-chip--b glass">
        <Gauge size={16} />
        Built for performance
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__light hero__light--a" />
        <div className="hero__light hero__light--b" />
      </div>
      <NetworkCanvas className="hero__network" />

      <div className="hero__content container">
        <m.p className="hero__badge glass" {...fadeUp(0.05)}>
          <span className="hero__badge-dot" />
          Website Development Company
        </m.p>

        <m.h1 id="hero-title" className="hero__title" {...fadeUp(0.15)}>
          Growth Through <span className="text-gradient">Technology.</span>
        </m.h1>

        <m.p className="hero__subtitle" {...fadeUp(0.25)}>
          Building Modern Digital Experiences for Growing Businesses.
        </m.p>

        <m.p className="hero__description" {...fadeUp(0.35)}>
          We transform ideas into modern, responsive and user-friendly websites that help
          businesses connect with their customers, showcase their services and grow in the
          digital world.
        </m.p>

        <m.div className="hero__actions" {...fadeUp(0.45)}>
          <a href="#services" className="btn btn--primary btn--lg" onClick={handleAnchorClick('services')}>
            Explore Our Services
            <ArrowRight size={18} className="btn__arrow" aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn--ghost btn--lg" onClick={handleAnchorClick('contact')}>
            Let&rsquo;s Talk
          </a>
        </m.div>
      </div>

      <m.div
        className="hero__visual-wrap container"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
      >
        <HeroVisual />
      </m.div>
    </section>
  );
}
