import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function GoalCard({ goal }) {
  const Icon = goal.icon;
  return (
    <article className="card goal-card">
      <span className="icon-badge icon-badge--green" aria-hidden="true">
        <Icon size={24} strokeWidth={1.8} />
      </span>
      <h3 className="card__title">{goal.title}</h3>
      <p className="card__text">{goal.description}</p>
      <Link
        to={`/contact?topic=${encodeURIComponent(goal.title)}`}
        className="text-link"
        aria-label={`Enquire about ${goal.title}`}
      >
        Enquire Now <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
