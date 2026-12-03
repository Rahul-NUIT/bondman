/**
 * Page hero. `variant="home"` renders the large homepage hero with a visual;
 * `variant="compact"` renders the shorter inner-page hero.
 */
export default function Hero({
  eyebrow,
  title,
  subtitle,
  actions,
  visual,
  breadcrumb,
  variant = 'compact',
  titleId = 'page-title',
}) {
  return (
    <section className={`hero hero--${variant}`} aria-labelledby={titleId}>
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          {breadcrumb}
          {eyebrow && <p className="eyebrow eyebrow--light">{eyebrow}</p>}
          <h1 id={titleId} className="hero__title">
            {title}
          </h1>
          {subtitle && <p className="hero__subtitle">{subtitle}</p>}
          {actions && <div className="hero__actions">{actions}</div>}
        </div>
        {visual && <div className="hero__visual">{visual}</div>}
      </div>
    </section>
  );
}
