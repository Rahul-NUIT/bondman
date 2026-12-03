import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Logo from './Logo';
import ExternalLink from './ExternalLink';
import { clientLogins, contact, navLinks, services, site } from '../config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link to="/" aria-label="Bondman home">
            <Logo height={28} />
          </Link>
          <p>{site.shortAbout}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="site-footer__title">Explore</h2>
          <ul className="site-footer__list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="site-footer__title">Services</h2>
          <ul className="site-footer__list">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services/${s.id}`}>{s.shortTitle}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="site-footer__title">Client Login</h2>
          <ul className="site-footer__list">
            {clientLogins.map((item) => (
              <li key={item.id}>
                <ExternalLink href={item.href}>{item.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="site-footer__title">Contact</h2>
          <ul className="site-footer__list site-footer__contact">
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={contact.emailHref}>{contact.email}</a>
            </li>
            <li>
              <MessageCircle size={16} aria-hidden="true" />
              <ExternalLink href={contact.whatsappHref}>Chat on WhatsApp</ExternalLink>
            </li>
            <li className="site-footer__address">
              <MapPin size={16} aria-hidden="true" />
              <address>
                <strong>{contact.addressLabel}</strong>
                {contact.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p className="site-footer__disclaimer">{site.disclaimer}</p>
        <p>
          &copy; {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
