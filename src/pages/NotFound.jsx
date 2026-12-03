import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page Not Found', 'The page you are looking for could not be found.');
  return (
    <section className="not-found" aria-labelledby="nf-title">
      <div className="container not-found__inner">
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <h1 id="nf-title">Page not found</h1>
        <p>The page you are looking for may have moved or no longer exists.</p>
        <div className="hero__actions hero__actions--center">
          <Link to="/" className="btn btn--primary">
            Back to Home <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/contact" className="btn btn--outline-light">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
