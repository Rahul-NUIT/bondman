import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CircleAlert, Info, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import Hero from '../components/Hero';
import usePageMeta from '../hooks/usePageMeta';
import { contact, site } from '../config/site';
import { buildMailtoLink, hasFormBackend, submitEnquiry } from '../services/enquiry';

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', inputMode: 'email' },
  { name: 'mobile', label: 'Mobile Number', type: 'tel', autoComplete: 'tel', inputMode: 'tel' },
  { name: 'city', label: 'City', type: 'text', autoComplete: 'address-level2' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  else if (values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address, e.g. name@example.com.';

  const digits = values.mobile.replace(/\D/g, '');
  if (!values.mobile.trim()) errors.mobile = 'Please enter your mobile number.';
  else if (!/^[+\d\s-]+$/.test(values.mobile.trim()) || digits.length < 10 || digits.length > 13)
    errors.mobile = 'Please enter a valid mobile number (10 digits, optionally with country code).';

  if (!values.city.trim()) errors.city = 'Please enter your city.';

  if (!values.message.trim()) errors.message = 'Please enter a message.';
  else if (values.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';
  return errors;
}

export default function Contact() {
  usePageMeta(
    'Contact',
    'Get in touch with Bondman by phone, WhatsApp or email, or send us an enquiry about your financial needs.',
  );

  const [params] = useSearchParams();
  const topic = params.get('topic');
  const [values, setValues] = useState({
    name: '',
    email: '',
    mobile: '',
    city: '',
    message: topic ? `I would like to know more about ${topic}.` : '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const formRef = useRef(null);
  const backendReady = hasFormBackend();

  const onChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };

  const onBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, mobile: true, city: true, message: true });
    if (Object.keys(found).length) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields and try again.' });
      const first = formRef.current?.querySelector('[aria-invalid="true"]');
      first?.focus();
      return;
    }

    const data = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));

    if (!backendReady) {
      // Fallback: hand off to the visitor's email app. We do not claim the enquiry was sent.
      window.location.href = buildMailtoLink(data);
      setStatus({
        type: 'info',
        message: `Your email app should open with your enquiry pre-filled. Please press send in your email app to reach us. If nothing opened, email us directly at ${contact.email}.`,
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your enquiry…' });
    try {
      await submitEnquiry(data);
      setStatus({
        type: 'success',
        message: 'Thank you. Your enquiry has been sent and we will get back to you soon.',
      });
      setValues({ name: '', email: '', mobile: '', city: '', message: '' });
      setTouched({});
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        message: `Sorry, we could not send your enquiry. Please try again, or email us at ${contact.email}.`,
      });
    }
  };

  const fieldError = (name) => (touched[name] ? errors[name] : undefined);

  return (
    <>
      <Hero
        titleId="contact-page-title"
        eyebrow="Contact"
        title="Let’s Talk About Your Financial Goals"
        subtitle="Call, message us on WhatsApp, email us or fill in the form below. We will get back to you to understand your needs."
      />

      <section className="section" aria-label="Contact details and enquiry form">
        <div className="container contact-layout">
          <aside className="contact-info" aria-labelledby="contact-info-title">
            <h2 id="contact-info-title">Get in Touch</h2>
            <p>Prefer a quick conversation? Reach us directly using any of the options below.</p>

            <ul className="contact-methods">
              <li>
                <a href={contact.phoneHref} className="contact-method">
                  <span className="icon-badge icon-badge--sm" aria-hidden="true">
                    <Phone size={20} />
                  </span>
                  <span>
                    <small>Call us</small>
                    <strong>{contact.phoneDisplay}</strong>
                  </span>
                </a>
              </li>
              <li>
                <a href={contact.emailEnquiryHref} className="contact-method">
                  <span className="icon-badge icon-badge--sm" aria-hidden="true">
                    <Mail size={20} />
                  </span>
                  <span>
                    <small>Email us</small>
                    <strong>{contact.email}</strong>
                  </span>
                </a>
              </li>
              <li>
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="contact-method">
                  <span className="icon-badge icon-badge--sm icon-badge--green" aria-hidden="true">
                    <MessageCircle size={20} />
                  </span>
                  <span>
                    <small>WhatsApp</small>
                    <strong>Chat with us</strong>
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="contact-method contact-method--address">
                  <span className="icon-badge icon-badge--sm" aria-hidden="true">
                    <MapPin size={20} />
                  </span>
                  <span>
                    <small>{contact.addressLabel}</small>
                    <address>
                      {contact.addressLines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </address>
                  </span>
                  <span className="sr-only"> (opens map in a new tab)</span>
                </a>
              </li>
            </ul>

            <div className="contact-info__actions">
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
                <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={contact.emailEnquiryHref} className="btn btn--outline">
                <Mail size={18} aria-hidden="true" /> Send an Email
              </a>
            </div>

            <p className="contact-info__note">{site.disclaimer}</p>
          </aside>

          <div className="contact-form-card">
            <h2 id="form-title">Send an Enquiry</h2>
            <p className="contact-form-card__intro">
              All fields are required.
              {!backendReady && ' Submitting will open your email app with your message ready to send.'}
            </p>

            <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby="form-title" className="form">
              <div className="form__grid">
                {FIELDS.map((f) => {
                  const err = fieldError(f.name);
                  const errId = `${f.name}-error`;
                  return (
                    <div key={f.name} className={`form__field${err ? ' has-error' : ''}`}>
                      <label htmlFor={f.name}>
                        {f.label} <span aria-hidden="true" className="form__req">*</span>
                      </label>
                      <input
                        id={f.name}
                        name={f.name}
                        type={f.type}
                        autoComplete={f.autoComplete}
                        inputMode={f.inputMode}
                        value={values[f.name]}
                        onChange={onChange}
                        onBlur={onBlur}
                        required
                        aria-required="true"
                        aria-invalid={err ? 'true' : 'false'}
                        aria-describedby={err ? errId : undefined}
                      />
                      {err && (
                        <p id={errId} className="form__error">
                          <CircleAlert size={14} aria-hidden="true" /> {err}
                        </p>
                      )}
                    </div>
                  );
                })}

                <div className={`form__field form__field--full${fieldError('message') ? ' has-error' : ''}`}>
                  <label htmlFor="message">
                    Message <span aria-hidden="true" className="form__req">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={onChange}
                    onBlur={onBlur}
                    required
                    aria-required="true"
                    aria-invalid={fieldError('message') ? 'true' : 'false'}
                    aria-describedby={fieldError('message') ? 'message-error' : undefined}
                  />
                  {fieldError('message') && (
                    <p id="message-error" className="form__error">
                      <CircleAlert size={14} aria-hidden="true" /> {fieldError('message')}
                    </p>
                  )}
                </div>
              </div>

              <div className="form__footer">
                <button type="submit" className="btn btn--primary" disabled={status.type === 'loading'}>
                  <Send size={18} aria-hidden="true" />
                  {status.type === 'loading' ? 'Sending…' : backendReady ? 'Send Enquiry' : 'Continue in Email App'}
                </button>
              </div>

              <div role="status" aria-live="polite" className="form__status-region">
                {status.type !== 'idle' && status.type !== 'loading' && (
                  <p className={`form__status form__status--${status.type}`}>
                    {status.type === 'error' ? (
                      <CircleAlert size={18} aria-hidden="true" />
                    ) : (
                      <Info size={18} aria-hidden="true" />
                    )}
                    <span>{status.message}</span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
