import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Handshake, Search } from 'lucide-react';
import Hero from '../components/Hero';
import HeroVisual from '../components/HeroVisual';
import SectionHeading from '../components/SectionHeading';
import GoalCard from '../components/GoalCard';
import ServiceCard from '../components/ServiceCard';
import ProcessSteps from '../components/ProcessSteps';
import CTA from '../components/CTA';
import usePageMeta from '../hooks/usePageMeta';
import { goals, services } from '../config/site';

const approach = [
  {
    icon: Search,
    title: 'Understanding your needs',
    text: 'We take time to learn about your goals, responsibilities and comfort with risk before suggesting anything.',
  },
  {
    icon: Compass,
    title: 'Identifying suitable products',
    text: 'We help you compare options across asset classes and choose those that fit your plan.',
  },
  {
    icon: Handshake,
    title: 'Supporting your journey',
    text: 'We stay involved after you invest, with reviews and help whenever your needs change.',
  },
];

export default function Home() {
  usePageMeta(
    null,
    'Personalised financial guidance and investment solutions from Bondman — mutual funds, equity & ETFs, NPS, PMS, loans against mutual funds and insurance.',
  );

  return (
    <>
      <Hero
        variant="home"
        titleId="home-title"
        eyebrow="Personalised Financial Guidance"
        title={
          <>
            Your Financial Future, <span className="accent-text">Built with Confidence</span>
          </>
        }
        subtitle="Personalised financial guidance and investment solutions to help you work towards your life goals."
        actions={
          <>
            <Link to="/services" className="btn btn--primary">
              Explore Services <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn--outline-light">
              Get in Touch
            </Link>
          </>
        }
        visual={<HeroVisual />}
      />

      {/* Financial goals */}
      <section id="goals" className="section section--light" aria-labelledby="goals-title">
        <div className="container">
          <SectionHeading
            id="goals-title"
            eyebrow="Plan with Purpose"
            title="What Are Your Financial Goals?"
            intro="Every financial plan begins with a goal. Tell us what matters to you and we will help you plan the way forward."
          />
          <div className="grid grid--4">
            {goals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section" aria-labelledby="about-title">
        <div className="container split">
          <div className="split__text">
            <SectionHeading
              id="about-title"
              align="left"
              eyebrow="About Bondman"
              title="Financial Guidance Built Around You"
            />
            <p className="lead">
              At Bondman, we believe good financial decisions start with understanding the person behind them.
              We listen first, then help you choose financial products that suit your goals, time horizon and
              risk appetite.
            </p>
            <p>
              Whether you are starting your first SIP, planning for retirement or reviewing an existing
              portfolio, we support you at every stage of your investment journey with clear explanations and
              regular reviews.
            </p>
            <Link to="/about" className="text-link text-link--lg">
              Know More About Us <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <ul className="approach-list">
            {approach.map(({ icon: Icon, title, text }) => (
              <li key={title} className="approach-list__item">
                <span className="icon-badge icon-badge--sm" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section section--light" aria-labelledby="services-title">
        <div className="container">
          <SectionHeading
            id="services-title"
            eyebrow="Our Services"
            title="Solutions for Every Stage of Life"
            intro="A focused range of investment, retirement, liquidity and protection solutions, chosen to fit your plan."
          />
          <div className="grid grid--3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section id="how-we-work" className="section" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading
            id="process-title"
            eyebrow="How We Work"
            title="A Simple, Structured Approach"
            intro="Three clear steps that keep your plan focused on your goals."
          />
          <ProcessSteps />
        </div>
      </section>

      <CTA />
    </>
  );
}
