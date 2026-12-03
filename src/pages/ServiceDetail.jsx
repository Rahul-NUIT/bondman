import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, ChevronRight, MessageCircle, UserCheck } from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import ProcessSteps from '../components/ProcessSteps';
import CTA from '../components/CTA';
import usePageMeta from '../hooks/usePageMeta';
import { contact, services, site } from '../config/site';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const index = services.findIndex((s) => s.id === serviceId);
  const service = services[index];

  if (!service) return <NotFound />;
  return <ServiceDetailContent service={service} index={index} />;
}

function ServiceDetailContent({ service, index }) {
  usePageMeta(service.title, `${service.title}: ${service.summary} Personalised guidance from Bondman.`);

  const Icon = service.icon;
  const enquireHref = `/contact?topic=${encodeURIComponent(service.title)}`;
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];
  const related = services.filter((s) => s.id !== service.id).slice(0, 3);
  const isMutualFundRelated = ['mutual-funds', 'loan-against-mf'].includes(service.id);

  return (
    <>
      <Hero
        titleId="service-title"
        eyebrow="Our Services"
        breadcrumb={
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <ChevronRight size={14} aria-hidden="true" />
                <Link to="/services">Services</Link>
              </li>
              <li aria-current="page">
                <ChevronRight size={14} aria-hidden="true" />
                {service.shortTitle}
              </li>
            </ol>
          </nav>
        }
        title={service.title}
        subtitle={service.summary}
        actions={
          <>
            <Link to={enquireHref} className="btn btn--primary">
              Enquire Now <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </>
        }
      />

      {/* Overview */}
      <section className="section" aria-labelledby="overview-title">
        <div className="container service-page">
          <div className="service-page__main prose">
            <span className="icon-badge icon-badge--lg" aria-hidden="true">
              <Icon size={30} strokeWidth={1.6} />
            </span>
            <h2 id="overview-title" className="service-page__heading">
              Overview
            </h2>
            <p className="lead">{service.description}</p>

            <h3 className="service-page__subheading">How we can help</h3>
            <ul className="check-list">
              {service.points.map((point) => (
                <li key={point}>
                  <Check size={18} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <aside className="service-aside" aria-labelledby="suits-title">
            <span className="icon-badge icon-badge--green icon-badge--sm" aria-hidden="true">
              <UserCheck size={20} strokeWidth={1.8} />
            </span>
            <h2 id="suits-title" className="service-aside__title">
              Who it may suit
            </h2>
            <ul className="check-list">
              {service.suitableFor.map((item) => (
                <li key={item}>
                  <Check size={18} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to={enquireHref} className="btn btn--primary service-aside__btn">
              Talk to Us <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={contact.phoneHref} className="service-aside__phone">
              or call {contact.phoneDisplay}
            </a>
          </aside>
        </div>
      </section>

      {/* Considerations */}
      <section className="section section--light" aria-labelledby="consider-title">
        <div className="container">
          <SectionHeading
            id="consider-title"
            eyebrow="Before You Decide"
            title="Things to Consider"
            intro="Every financial product has trade-offs. We walk you through them so you can make an informed choice."
          />
          <ul className="grid grid--3">
            {service.considerations.map((item) => (
              <li key={item} className="card consider-card">
                <span className="icon-badge icon-badge--sm" aria-hidden="true">
                  <AlertTriangle size={20} strokeWidth={1.8} />
                </span>
                <p className="card__text">{item}</p>
              </li>
            ))}
          </ul>
          {isMutualFundRelated && <p className="service-disclaimer">{site.disclaimer}</p>}
        </div>
      </section>

      {/* FAQs */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHeading id="faq-title" eyebrow="FAQs" title="Common Questions" />
          <div className="faq">
            {service.faqs.map((faq) => (
              <details key={faq.q} className="faq__item">
                <summary className="faq__question">
                  {faq.q}
                  <ChevronRight size={20} aria-hidden="true" className="faq__icon" />
                </summary>
                <p className="faq__answer">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section--light" aria-labelledby="detail-process-title">
        <div className="container">
          <SectionHeading
            id="detail-process-title"
            eyebrow="How We Work"
            title="Assessment, Execution and Tracking"
            intro="The same structured process applies to every solution we offer."
          />
          <ProcessSteps detailed />
        </div>
      </section>

      {/* Related */}
      <section className="section" aria-labelledby="related-title">
        <div className="container">
          <SectionHeading id="related-title" eyebrow="Explore More" title="Other Services" />
          <div className="grid grid--3">
            {related.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
          <nav className="service-pager" aria-label="Previous and next service">
            <Link to={`/services/${prev.id}`} className="service-pager__link">
              <ArrowLeft size={18} aria-hidden="true" />
              <span>
                <small>Previous</small>
                {prev.shortTitle}
              </span>
            </Link>
            <Link to="/services" className="text-link">
              All Services
            </Link>
            <Link to={`/services/${next.id}`} className="service-pager__link service-pager__link--next">
              <span>
                <small>Next</small>
                {next.shortTitle}
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>

      <CTA
        id="service-cta-title"
        title={`Interested in ${service.shortTitle}?`}
        text="Share your goals with us and we will help you understand whether this solution fits your plan."
      />
    </>
  );
}
