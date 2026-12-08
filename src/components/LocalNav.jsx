import { useState } from 'react';
import './LocalNav.css';

export default function LocalNav({ isIndia = false }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <nav className={`local-nav ${expanded ? 'is-expanded' : ''}`} aria-label="Local">
      <div className="local-nav-inner">
        <a href={isIndia ? '/in/logic-pro/' : '/logic-pro/'} className="local-nav-title">
          Logic Pro
        </a>

        <div className="local-nav-actions">
          <a href="#creator-studio" className="local-nav-link-desktop">
            Explore Apple Creator Studio
          </a>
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
          <a href="#creator-studio" className="local-nav-cta">
            Try it free<sup>1</sup>
          </a>
        </div>
      </div>

      {expanded && (
        <div className="local-nav-mobile-tray" role="menu" aria-label="Local Nav Menu">
          <a href="#creator-studio" role="menuitem" onClick={() => setExpanded(false)}>
            Explore Apple Creator Studio
          </a>
        </div>
      )}
    </nav>
  );
}
