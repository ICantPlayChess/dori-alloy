import { useState, useEffect } from 'react';
import './GlobalNav.css';

export default function GlobalNav({ activeRoute = '/', onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navItems = [
    { label: 'Dōri', route: '/', href: '/' },
    { label: 'Alloy', route: '/alloy/', href: '/alloy/' },
    { label: 'Docs', route: '/docs/', href: '/docs/' },
  ];

  const handleLink = (e, item) => {
    setMobileOpen(false);
    if (item.route && onNavigate) {
      e.preventDefault();
      onNavigate(item.route);
    }
  };

  return (
    <div className="global-nav-wrapper theme-dark">
      <nav className="global-nav" aria-label="Global">
        <div className="global-nav-inner">
          <a
            href="/"
            className="global-nav-logo"
            aria-label="Dōri Home"
            onClick={(e) => handleLink(e, { route: '/' })}
          >
            <img src="/media/douri/logo.png" alt="" width="18" height="18" className="gn-logo-img" />
          </a>

          <ul className="global-nav-list">
            {navItems.map((item) => (
              <li key={item.label} className="global-nav-item">
                <a
                  href={item.href}
                  className={`global-nav-link ${activeRoute === item.route ? 'is-active' : ''}`}
                  onClick={(e) => handleLink(e, item)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="global-nav-actions">
            <button
              type="button"
              className="global-nav-icon-btn global-nav-hamburger"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <line x1="1" y1="2.5" x2="17" y2="2.5" strokeLinecap="round" />
                <line x1="1" y1="9.5" x2="17" y2="9.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="nav-overlay-panel" role="dialog" aria-label="Mobile navigation">
          <div className="nav-overlay-inner">
            <div className="nav-overlay-close-row">
              <button
                type="button"
                className="nav-overlay-close"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              >
                ✕
              </button>
            </div>
            <ul className="nav-mobile-list">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} onClick={(e) => handleLink(e, item)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
