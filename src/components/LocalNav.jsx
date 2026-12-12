import { useState, useEffect } from 'react';
import './LocalNav.css';
import { withBase } from '../utils/paths';

export default function LocalNav({
  title = 'Dōri',
  links = [
    { label: 'Overview', href: '#overview' },
    { label: 'Features', href: '#features' },
    { label: 'Docs', href: '/docs/', route: '/docs/' },
  ],
  ctaLabel = 'GitHub',
  ctaHref = 'https://github.com/triadwoozie/douri',
  onNavigate,
}) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const handleLink = (e, item) => {
    setExpanded(false);
    if (item.route && onNavigate) {
      e.preventDefault();
      onNavigate(item.route);
    } else if (item.href && item.href.startsWith('#')) {
      const target = document.querySelector(item.href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`local-nav ${expanded ? 'is-expanded' : ''}`} aria-label="Local">
      <div className="local-nav-inner">
        <a href="#overview" className="local-nav-title">
          {title}
        </a>

        <div className="local-nav-actions">
          <div className="local-nav-links-desktop">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.route ? withBase(item.href) : item.href}
                className="local-nav-link-desktop"
                onClick={(e) => handleLink(e, item)}
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className={`local-nav-chevron-btn ${expanded ? 'is-open' : ''}`}
            aria-label="Local Nav Menu"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <polyline points={expanded ? '2,9 7,4 12,9' : '2,5 7,10 12,5'} />
            </svg>
          </button>
          <a
            href={ctaHref}
            target="_blank"
            rel="noreferrer"
            className="local-nav-cta"
          >
            {ctaLabel}
          </a>
        </div>
      </div>

      {expanded && (
        <div className="local-nav-mobile-tray" role="menu" aria-label="Local Nav Menu">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.route ? withBase(item.href) : item.href}
              role="menuitem"
              onClick={(e) => handleLink(e, item)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
