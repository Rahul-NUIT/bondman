import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Handshake, Lightbulb, UserRound } from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTA from '../components/CTA';
import usePageMeta from '../hooks/usePageMeta';
import { founder, values } from '../config/site';
import founderPhoto from '../assets/images/founder-savio.jpg';

const valueIcons = [Eye, Handshake, UserRound, Lightbulb];

export default function About() {
  usePageMeta(
    'About Us',
    'Learn about Bondman’s client-focused approach to financial guidance, our founder Savio Varghese Thokalath, and the values that guide us.',
  );

  return (
    <>
      <Hero
        titleId="about-page-title"
        eyebrow="About Us"
        title="Guidance That Puts You First"
        subtitle="Bondman was founded to make financial decisions clearer and more personal, with guidance that is built around your goals rather than products."
      />

      <section className="section" aria-labelledby="intro-title">
        <div className="container split split--top">
          <div className="split__text">
            <SectionHeading id="intro-title" align="left" eyebrow="Who We Are" title="A Client-Focused Approach" />
          </div>
          <div className="prose">
            <p className="lead">
              Bondman helps individuals and families plan, invest and protect what matters to them. We work across
              mutual funds, equity and ETFs, the National Pension System, portfolio management services, loans
              against mutual funds and insurance.
            </p>
            <p>
              Our approach is simple: understand your situation first, explain your options clearly, and recommend
              only what suits your goals and risk profile. We then stay with you, reviewing your progress and
              adapting your plan as your life changes.
            </p>
            <p>
              We believe financial guidance should be personal, transparent and built for the long term, so every
              client relationship begins with a conversation, not a sales pitch.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--light" aria-labelledby="founder-title">
        <div className="container">
          <div className="founder">
            <div className="founder__photo">
              <img
                src={founderPhoto}
                alt={`Portrait of ${founder.name}`}
                width="360"
                height="360"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="founder__content">
              <p className="eyebrow">Meet the Founder</p>
              <h2 id="founder-title">{founder.name}</h2>
              <p className="founder__role">
                {founder.role}
                {founder.designation && <span> &middot; {founder.designation}</span>}
              </p>
              <p>
                Savio founded Bondman with a straightforward belief: that people deserve financial guidance which
                starts with their goals and is delivered with honesty and care.
              </p>
              <p>
                Savio works closely with every client to understand their needs, explain the options available and
                support them through each stage of their investment journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading
            id="values-title"
            eyebrow="Mission & Values"
            title="What Guides Our Work"
            intro="Our mission is to help clients make informed financial decisions and work towards their life goals with confidence."
          />
          <div className="grid grid--4">
            {values.map((value, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <article key={value.title} className="card value-card">
                  <span className="icon-badge" aria-hidden="true">
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                  <h3 className="card__title">{value.title}</h3>
                  <p className="card__text">{value.description}</p>
                </article>
              );
            })}
          </div>
          <p className="center-link">
            <Link to="/services" className="text-link text-link--lg">
              See how we can help <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CTA
        id="about-cta-title"
        title="Let’s Talk About Your Goals"
        text="Reach out to start a conversation about your financial needs. We are happy to answer your questions."
      />
    </>
  );
}
