import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article className="card service-card">
      <span className="icon-badge" aria-hidden="true">
        <Icon size={24} strokeWidth={1.8} />
      </span>
      <h3 className="card__title">
        <Link to={`/services/${service.id}`} className="card__title-link">
          {service.title}
        </Link>
      </h3>
      <p className="card__text">{service.summary}</p>
      <Link to={`/services/${service.id}`} className="text-link" aria-label={`Explore service: ${service.title}`}>
        Explore Service <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
