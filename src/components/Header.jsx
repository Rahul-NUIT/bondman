import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ExternalLink as ExternalIcon, LogIn, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { clientLogins, navLinks } from '../config/site';

function ClientLoginDropdown() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close when focus leaves the dropdown (keyboard users tabbing away).
  const onBlur = (e) => {
    if (!wrapperRef.current?.contains(e.relatedTarget)) setOpen(false);
  };

  const onButtonKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => wrapperRef.current?.querySelector('.dropdown__item')?.focus());
    }
  };

  return (
    <div className="dropdown" ref={wrapperRef} onBlur={onBlur}>
      <button
        ref={buttonRef}
        type="button"
        className="btn btn--outline-light btn--sm dropdown__toggle"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKeyDown}
      >
        <LogIn size={16} aria-hidden="true" />
        Client Login
        <ChevronDown size={16} aria-hidden="true" className={`dropdown__chevron${open ? ' is-open' : ''}`} />
      </button>
      <ul id={menuId} className={`dropdown__menu${open ? ' is-open' : ''}`} hidden={!open}>
        {clientLogins.map((item) => (
          <li key={item.id}>
            <a
              className="dropdown__item"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <span className="dropdown__label">
                {item.label}
                <ExternalIcon size={14} aria-hidden="true" />
              </span>
              <span className="dropdown__desc">{item.description}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const toggleRef = useRef(null);
  const panelId = useId();

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    document.body.classList.add('no-scroll');
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="Bondman home">
          <Logo height={30} />
        </Link>

        <nav className="site-nav" aria-label="Main">
          <ul className="site-nav__list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className="site-nav__link">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <ClientLoginDropdown />
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls={panelId}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      <div id={panelId} className={`mobile-nav${mobileOpen ? ' is-open' : ''}`} hidden={!mobileOpen}>
        <nav className="container" aria-label="Mobile">
          <ul className="mobile-nav__list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className="mobile-nav__link">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="mobile-nav__heading">Client Login</p>
          <ul className="mobile-nav__logins">
            {clientLogins.map((item) => (
              <li key={item.id}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="mobile-nav__login">
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.description}</small>
                  </span>
                  <ExternalIcon size={18} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
