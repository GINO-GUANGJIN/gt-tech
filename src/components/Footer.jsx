import Logo from './Logo.jsx';
import { company, contactLinks, isConfigured, navLinks } from '../data/company.js';
import { handleAnchorClick } from '../utils/scroll.js';

const contactRows = [
  { key: 'email', label: 'Email', href: contactLinks.email },
  { key: 'phone', label: 'Phone', href: contactLinks.phone },
  { key: 'whatsapp', label: 'WhatsApp', href: contactLinks.whatsapp },
  { key: 'location', label: 'Location', href: null },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo size={48} />
            <p className="footer__name">{company.fullName}.</p>
            <p className="footer__tagline">{company.tagline}</p>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2 className="footer__heading">Navigate</h2>
            <ul className="footer__list">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="footer__link" onClick={handleAnchorClick(id)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__heading">Contact</h2>
            <ul className="footer__list">
              {contactRows.map(({ key, label, href }) => {
                const value = company.contact[key];
                const configured = isConfigured(value);
                return (
                  <li key={key} className="footer__contact">
                    <span className="footer__contact-label">{label}</span>
                    {configured && href ? (
                      <a
                        href={href}
                        className="footer__link"
                        {...(href.startsWith('http')
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      <span className={configured ? undefined : 'is-placeholder'}>{value}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {year} {company.name}. All rights reserved.
          </p>
          <p className="footer__motto">{company.motto.join(' ')}</p>
        </div>
      </div>
    </footer>
  );
}
