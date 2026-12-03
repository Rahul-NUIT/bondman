import logo from '../assets/images/bondman-logo.png';

/** Bondman logo. Source image is 720×140; width/height preserve proportions and prevent layout shift. */
export default function Logo({ className = '', height = 32 }) {
  const width = Math.round((720 / 140) * height);
  return (
    <img
      src={logo}
      alt="Bondman"
      width={width}
      height={height}
      className={`logo ${className}`}
      style={{ height, width: 'auto' }}
      decoding="async"
    />
  );
}
