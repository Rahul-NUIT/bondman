import { Link } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink as ExternalIcon, LayoutDashboard, MonitorSmartphone } from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ProcessSteps from '../components/ProcessSteps';
import CTA from '../components/CTA';
import usePageMeta from '../hooks/usePageMeta';
import { clientLogins, services } from '../config/site';

const platformDetails = {
  ewa: {
    icon: MonitorSmartphone,
    text: 'The NJ E-Wealth Account is an online investment account that lets you invest and transact in mutual funds and other products from one place, at your convenience.',
    points: ['Invest and transact online', 'Single account for multiple products', 'Secure login managed by NJ'],
  },
  'client-desk': {
    icon: LayoutDashboard,
    text: 'NJ Client Desk gives you an online view of your investments, so you can check holdings, download statements and keep track of your portfolio at any time.',
    points: ['Consolidated portfolio view', 'Statements and reports', 'Track your investments anytime'],
  },
};

export default function Services() {
  usePageMeta(
    'Services',
    'Explore Bondman’s financial services: mutual funds, equity & ETFs, NPS, PMS, loans against mutual funds and insurance.',
  );

  return (
    <>
      <Hero
        titleId="services-page-title"
        eyebrow="Our Services"
        title="Financial Solutions Shaped Around Your Goals"
        subtitle="From long-term investing and retirement savings to liquidity and protection, we help you understand your options and choose what fits your plan."
        actions={
          <Link to="/contact" className="btn btn--primary">
            Discuss Your Needs <ArrowRight size={18} aria-hidden="true" />
          </Link>
        }
      />

      {/* Quick index */}
      <nav className="service-index" aria-label="Services on this page">
        <div className="container">
          <ul className="service-index__list">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`#${s.id}`} className="service-index__link">
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="section" aria-labelledby="offerings-title">
        <div className="container">
          <SectionHeading
            id="offerings-title"
            eyebrow="What We Offer"
            title="Our Financial Offerings"
            intro="Each solution serves a different purpose. We help you understand how they work, what they cost and the risks involved, so you can decide with confidence."
          />

          <div className="service-detail-list">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className={`service-detail${index % 2 ? ' service-detail--alt' : ''}`}
                  aria-labelledby={`${service.id}-title`}
                >
                  <div className="service-detail__intro">
                    <span className="icon-badge icon-badge--lg" aria-hidden="true">
                      <Icon size={30} strokeWidth={1.6} />
                    </span>
                    <span className="service-detail__number" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 id={`${service.id}-title`}>
                      <Link to={`/services/${service.id}`} className="card__title-link">
                        {service.title}
                      </Link>
                    </h3>
                    <p className="service-detail__summary">{service.summary}</p>
                  </div>
                  <div className="service-detail__body">
                    <p>{service.description}</p>
                    <ul className="check-list">
                      {service.points.map((point) => (
                        <li key={point}>
                          <Check size={18} aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="service-detail__links">
                      <Link
                        to={`/services/${service.id}`}
                        className="btn btn--outline btn--sm"
                        aria-label={`Learn more about ${service.title}`}
                      >
                        Learn More <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/contact?topic=${encodeURIComponent(service.title)}`}
                        className="text-link"
                        aria-label={`Enquire about ${service.title}`}
                      >
                        Enquire about this service <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online platforms */}
      <section id="client-platforms" className="section section--dark" aria-labelledby="platforms-title">
        <div className="container">
          <SectionHeading
            id="platforms-title"
            light
            eyebrow="Online Access"
            title="Manage Your Investments Online"
            intro="Existing clients can access their accounts through NJ’s secure online platforms. Logins are handled directly by NJ on their own websites."
          />
          <div className="grid grid--2">
            {clientLogins.map((item) => {
              const detail = platformDetails[item.id];
              const Icon = detail.icon;
              return (
                <article key={item.id} className="platform-card">
                  <span className="icon-badge icon-badge--dark" aria-hidden="true">
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                  <h3>{item.label}</h3>
                  <p>{detail.text}</p>
                  <ul className="check-list check-list--light">
                    {detail.points.map((p) => (
                      <li key={p}>
                        <Check size={18} aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light">
                    Login to {item.label} <ExternalIcon size={16} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-we-work" className="section section--light" aria-labelledby="services-process-title">
        <div className="container">
          <SectionHeading
            id="services-process-title"
            eyebrow="How We Work"
            title="Assessment, Execution and Tracking"
            intro="A structured process that keeps every recommendation tied to your goals."
          />
          <ProcessSteps detailed />
        </div>
      </section>

      <CTA
        id="services-cta-title"
        title="Discuss Your Financial Needs"
        text="Not sure which solution is right for you? Share your goals with us and we will help you weigh the options."
      />
    </>
  );
}
