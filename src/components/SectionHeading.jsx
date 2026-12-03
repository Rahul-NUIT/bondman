export default function SectionHeading({ eyebrow, title, intro, align = 'center', id, light = false }) {
  return (
    <header className={`section-heading section-heading--${align}${light ? ' section-heading--light' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </header>
  );
}
