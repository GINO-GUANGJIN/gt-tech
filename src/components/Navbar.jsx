import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo.jsx';
import { navLinks } from '../data/company.js';
import { handleAnchorClick } from '../utils/scroll.js';

const DESKTOP_QUERY = '(min-width: 961px)';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  // Transparent → solid background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in view
  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape / resize to desktop, keep focus inside
  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('is-locked');
    menuRef.current?.querySelector('a')?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === 'Tab' && menuRef.current) {
        const items = [toggleRef.current, ...menuRef.current.querySelectorAll('a')];
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => e.matches && setOpen(false);

    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`navbar${scrolled || open ? ' navbar--solid' : ''}${open ? ' navbar--open' : ''}`}>
      <nav className="navbar__inner container" aria-label="Primary">
        <a
          href="#home"
          className="navbar__brand"
          onClick={handleAnchorClick('home', close)}
          aria-label="GT Tech – back to top"
        >
          <Logo size={40} eager />
        </a>

        <ul className="navbar__links">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`navbar__link${active === id ? ' is-active' : ''}`}
                aria-current={active === id ? 'location' : undefined}
                onClick={handleAnchorClick(id)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn btn--primary btn--sm navbar__cta" onClick={handleAnchorClick('contact')}>
          Let&rsquo;s Talk
          <ArrowRight size={16} className="btn__arrow" aria-hidden="true" />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        ref={menuRef}
        className="mobile-menu"
        hidden={!open}
      >
        <ul className="mobile-menu__links container">
          {navLinks.map(({ id, label }, i) => (
            <li key={id} style={{ '--i': i }}>
              <a
                href={`#${id}`}
                className={`mobile-menu__link${active === id ? ' is-active' : ''}`}
                aria-current={active === id ? 'location' : undefined}
                onClick={handleAnchorClick(id, close)}
              >
                {label}
              </a>
            </li>
          ))}
          <li style={{ '--i': navLinks.length }}>
            <a
              href="#contact"
              className="btn btn--primary btn--lg mobile-menu__cta"
              onClick={handleAnchorClick('contact', close)}
            >
              Let&rsquo;s Talk
              <ArrowRight size={18} className="btn__arrow" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
