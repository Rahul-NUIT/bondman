import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { contact } from '../config/site';

/** Closing call-to-action band with Contact and WhatsApp buttons. */
export default function CTA({
  title = 'Let’s Start Planning Your Financial Future',
  text = 'Tell us about your goals and we will help you understand the options that suit your needs. It starts with a simple, no-obligation conversation.',
  id = 'cta-title',
}) {
  return (
    <section className="section cta-section" aria-labelledby={id}>
      <div className="container">
        <div className="cta">
          <div className="cta__glow" aria-hidden="true" />
          <div className="cta__content">
            <h2 id={id}>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta__actions">
            <Link to="/contact" className="btn btn--primary">
              Contact Us <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
