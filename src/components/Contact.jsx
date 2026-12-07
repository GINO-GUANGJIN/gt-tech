import { ArrowRight, Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { company, contactLinks, isConfigured } from '../data/company.js';

const details = [
  { key: 'email', label: 'Email', icon: Mail, href: contactLinks.email },
  { key: 'phone', label: 'Phone', icon: Phone, href: contactLinks.phone },
  { key: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, href: contactLinks.whatsapp },
  { key: 'location', label: 'Location', icon: MapPin, href: null },
];

const externalProps = (href) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

/** Renders a real link when the channel is configured, otherwise an inactive button. */
function CtaLink({ href, className, children }) {
  if (!href) {
    return (
      <button type="button" className={className} disabled aria-describedby="contact-note">
        {children}
      </button>
    );
  }
  return (
    <a href={href} className={className} {...externalProps(href)}>
      {children}
      {href.startsWith('http') && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}

export default function Contact() {
  const discussHref = contactLinks.email ?? contactLinks.whatsapp;
  const contactHref = contactLinks.whatsapp ?? contactLinks.phone ?? contactLinks.email;
  const hasMissing = !discussHref || !contactHref;

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact__panel">
          <div className="contact__lights" aria-hidden="true" />

          <div className="contact__intro">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="section-title">
              Ready to Build Your <span className="text-gradient">Digital Presence?</span>
            </h2>
            <p className="section-lead">
              Let&rsquo;s turn your ideas into a modern digital experience. Tell us about your
              business and let&rsquo;s build something meaningful together.
            </p>

            <div className="contact__actions">
              <CtaLink href={discussHref} className="btn btn--primary btn--lg">
                Let&rsquo;s Discuss Your Project
                <ArrowRight size={18} className="btn__arrow" aria-hidden="true" />
              </CtaLink>
              <CtaLink href={contactHref} className="btn btn--ghost btn--lg">
                Contact Us
              </CtaLink>
            </div>

            {hasMissing && (
              <p id="contact-note" className="contact__note">
                {import.meta.env.DEV
                  ? 'Contact buttons activate once an email address or WhatsApp number is set in src/data/company.js.'
                  : 'Our contact channels are being set up. Please check back soon.'}
              </p>
            )}
          </div>

          <ul className="contact__details" aria-label="Contact details">
            {details.map(({ key, label, icon: Icon, href }) => {
              const value = company.contact[key];
              const configured = isConfigured(value);
              const content = (
                <>
                  <span className="contact__detail-icon">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="contact__detail-text">
                    <span className="contact__detail-label">{label}</span>
                    <span className={`contact__detail-value${configured ? '' : ' is-placeholder'}`}>
                      {value}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={key}>
                  {configured && href ? (
                    <a className="contact__detail" href={href} {...externalProps(href)}>
                      {content}
                    </a>
                  ) : (
                    <div className="contact__detail">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
