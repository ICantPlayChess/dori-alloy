import { useState, useEffect } from 'react';
import './GlobalNav.css';

const MEGA_MENUS = {
  Store: {
    columns: [
      {
        title: 'Shop',
        large: true,
        items: [
          { label: 'Shop Gifts', href: '/us/shop/goto/store' },
          { label: 'Mac', href: '/us/shop/goto/buy_mac' },
          { label: 'iPad', href: '/us/shop/goto/buy_ipad' },
          { label: 'iPhone', href: '/us/shop/goto/store' },
          { label: 'Apple Watch', href: '/us/shop/goto/store' },
          { label: 'Apple Vision Pro', href: '/us/shop/goto/store' },
          { label: 'AirPods', href: '/us/shop/goto/store' },
          { label: 'Home', href: '/us/shop/goto/store' },
          { label: 'Accessories', href: '/us/shop/goto/store' },
        ],
      },
      {
        title: 'Quick Links',
        items: [
          { label: 'Find a Store', href: '/us/shop/goto/store' },
          { label: 'Order Status', href: '/us/shop/goto/store' },
          { label: 'Apple Upgrade', href: '/us/shop/goto/store' },
          { label: 'Apple Trade In', href: '/us/shop/goto/store' },
          { label: 'Financing', href: '/us/shop/goto/store' },
          { label: 'Personal Setup', href: '/us/shop/goto/store' },
        ],
      },
      {
        title: 'Shop Special Stores',
        items: [
          { label: 'Certified Refurbished', href: '/us/shop/goto/store' },
          { label: 'Education', href: '/us/shop/goto/store' },
          { label: 'Business', href: '/us/shop/goto/store' },
          { label: 'Veterans and Military', href: '/us/shop/goto/store' },
          { label: 'Government', href: '/us/shop/goto/store' },
        ],
      },
    ],
  },
  Mac: {
    columns: [
      {
        title: 'Explore Mac',
        large: true,
        items: [
          { label: 'Explore All Mac', href: '/us/shop/goto/buy_mac' },
          { label: 'MacBook Neo', href: '/us/shop/goto/buy_mac' },
          { label: 'MacBook Air', href: '/us/shop/goto/buy_mac' },
          { label: 'MacBook Pro', href: '/us/shop/goto/buy_mac' },
          { label: 'iMac', href: '/us/shop/goto/buy_mac' },
          { label: 'Mac mini', href: '/us/shop/goto/buy_mac' },
          { label: 'Mac Studio', href: '/us/shop/goto/buy_mac' },
          { label: 'Displays', href: '/us/shop/goto/buy_mac' },
        ],
        footerItems: [
          { label: 'Compare Mac', href: '/us/shop/goto/buy_mac' },
          { label: 'Switch from PC to Mac', href: '/us/shop/goto/buy_mac' },
        ],
      },
      {
        title: 'Shop Mac',
        items: [
          { label: 'Shop Mac', href: '/us/shop/goto/buy_mac' },
          { label: 'Help Me Choose', href: '/us/shop/goto/buy_mac' },
          { label: 'Mac Accessories', href: '/us/shop/goto/buy_mac' },
          { label: 'Apple Upgrade', href: '/us/shop/goto/buy_mac' },
          { label: 'Apple Trade In', href: '/us/shop/goto/buy_mac' },
          { label: 'Financing', href: '/us/shop/goto/buy_mac' },
          { label: 'Personal Setup', href: '/us/shop/goto/buy_mac' },
        ],
      },
      {
        title: 'More from Mac',
        items: [
          { label: 'Mac Support', href: '/us/shop/goto/buy_mac' },
          { label: 'AppleCare', href: '/us/shop/goto/buy_mac' },
          { label: 'macOS 27', href: '/us/shop/goto/buy_mac' },
          { label: 'Apple Intelligence and Siri', href: '/us/shop/goto/buy_mac' },
          { label: 'Apps by Apple', href: '/logic-pro/' },
          { label: 'Apple Creator Studio', href: '/logic-pro/' },
          { label: 'Better with iPhone', href: '/us/shop/goto/buy_mac' },
          { label: 'iCloud+', href: '/us/shop/goto/buy_mac' },
          { label: 'Mac for Business', href: '/us/shop/goto/buy_mac' },
          { label: 'Education', href: '/us/shop/goto/buy_mac' },
          { label: 'Apple at Work', href: '/us/shop/goto/buy_mac' },
        ],
      },
    ],
  },
  iPad: {
    columns: [
      {
        title: 'Explore iPad',
        large: true,
        items: [
          { label: 'Explore All iPad', href: '/us/shop/goto/buy_ipad' },
          { label: 'iPad Pro', href: '/us/shop/goto/buy_ipad' },
          { label: 'iPad Air', href: '/us/shop/goto/buy_ipad' },
          { label: 'iPad', href: '/us/shop/goto/buy_ipad' },
          { label: 'iPad mini', href: '/us/shop/goto/buy_ipad' },
          { label: 'Apple Pencil', href: '/us/shop/goto/buy_ipad' },
          { label: 'Keyboards', href: '/us/shop/goto/buy_ipad' },
        ],
        footerItems: [{ label: 'Compare iPad', href: '/us/shop/goto/buy_ipad' }],
      },
      {
        title: 'Shop iPad',
        items: [
          { label: 'Shop iPad', href: '/us/shop/goto/buy_ipad' },
          { label: 'iPad Accessories', href: '/us/shop/goto/buy_ipad' },
          { label: 'Apple Upgrade', href: '/us/shop/goto/buy_ipad' },
          { label: 'Apple Trade In', href: '/us/shop/goto/buy_ipad' },
          { label: 'Financing', href: '/us/shop/goto/buy_ipad' },
          { label: 'Personal Setup', href: '/us/shop/goto/buy_ipad' },
        ],
      },
      {
        title: 'More from iPad',
        items: [
          { label: 'iPad Support', href: '/us/shop/goto/buy_ipad' },
          { label: 'AppleCare', href: '/us/shop/goto/buy_ipad' },
          { label: 'iPadOS 27', href: '/us/shop/goto/buy_ipad' },
          { label: 'Apple Intelligence and Siri', href: '/us/shop/goto/buy_ipad' },
          { label: 'Apps by Apple', href: '/logic-pro/' },
          { label: 'Apple Creator Studio', href: '/logic-pro/' },
          { label: 'iCloud+', href: '/us/shop/goto/buy_ipad' },
          { label: 'Education', href: '/us/shop/goto/buy_ipad' },
          { label: 'Apple at Work', href: '/us/shop/goto/buy_ipad' },
        ],
      },
    ],
  },
};

const NAV_ITEMS = [
  { label: 'Store', ariaLabel: 'Store menu', href: '/us/shop/goto/store' },
  { label: 'Mac', ariaLabel: 'Mac menu', href: '/us/shop/goto/buy_mac' },
  { label: 'iPad', ariaLabel: 'iPad menu', href: '/us/shop/goto/buy_ipad' },
  { label: 'iPhone', href: '/us/shop/goto/store' },
  { label: 'Watch', href: '/us/shop/goto/store' },
  { label: 'Vision', href: '/us/shop/goto/store' },
  { label: 'AirPods', href: '/us/shop/goto/store' },
  { label: 'Home', href: '/us/shop/goto/store' },
  { label: 'Entertainment', href: '/logic-pro/' },
  { label: 'Accessories', href: '/us/shop/goto/store' },
  { label: 'Support', href: '/logic-pro/' },
];

export default function GlobalNav({ theme = 'dark', onNavigate }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setSearchOpen(false);
        setBagOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLinkClick = (e, href) => {
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault();
      setActiveMenu(null);
      setSearchOpen(false);
      setBagOpen(false);
      setMobileMenuOpen(false);
      onNavigate(href);
    }
  };

  const activeFlyout = activeMenu ? MEGA_MENUS[activeMenu] : null;

  return (
    <div className={`global-nav-wrapper theme-${theme}`}>
      <nav className="global-nav" aria-label="Global">
        <div className="global-nav-inner">
          <a
            href="/logic-pro/"
            className="global-nav-logo"
            aria-label="Apple"
            onClick={(e) => handleLinkClick(e, '/logic-pro/')}
          >
            <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" aria-hidden="true">
              <path d="M11.6 9.5c0-2 1.6-3 1.7-3.1-0.9-1.4-2.4-1.6-2.9-1.6-1.2-0.1-2.4 0.7-3 0.7s-1.6-0.7-2.6-0.7c-1.3 0-2.6 0.8-3.3 2-1.4 2.5-0.4 6.1 1 8.1 0.7 1 1.5 2.1 2.5 2 1 0 1.4-0.6 2.6-0.6 1.2 0 1.6 0.6 2.6 0.6 1.1 0 1.8-1 2.5-2 0.8-1.1 1.1-2.2 1.1-2.3-0.1 0-2.2-0.8-2.2-3.1zM9.6 3.5c0.6-0.7 1-1.7 0.9-2.7-0.8 0-1.9 0.6-2.5 1.3-0.5 0.6-1 1.6-0.9 2.6 0.9 0.1 1.9-0.5 2.5-1.2z" />
            </svg>
          </a>

          <ul className="global-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="global-nav-item">
                {MEGA_MENUS[item.label] ? (
                  <button
                    type="button"
                    aria-label={item.ariaLabel}
                    className={`global-nav-link global-nav-btn-link ${
                      activeMenu === item.label ? 'is-active' : ''
                    }`}
                    aria-expanded={activeMenu === item.label}
                    onClick={() =>
                      setActiveMenu((prev) => (prev === item.label ? null : item.label))
                    }
                  >
                    {item.label}
                    <span className="sr-only"> menu</span>
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="global-nav-link"
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="global-nav-actions">
            <button
              type="button"
              className="global-nav-icon-btn"
              aria-label="Search apple.com"
              aria-expanded={searchOpen}
              onClick={() => {
                setBagOpen(false);
                setMobileMenuOpen(false);
                setActiveMenu(null);
                setSearchOpen((v) => !v);
              }}
            >
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <circle cx="6.5" cy="6.5" r="4.8" />
                <line x1="10.2" y1="10.2" x2="13.8" y2="13.8" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              className="global-nav-icon-btn"
              aria-label="0 +"
              aria-expanded={bagOpen}
              onClick={() => {
                setSearchOpen(false);
                setMobileMenuOpen(false);
                setActiveMenu(null);
                setBagOpen((v) => !v);
              }}
            >
              <svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
                <path d="M4.2 5V3.8C4.2 2.25 5.45 1 7 1s2.8 1.25 2.8 2.8V5" />
                <rect x="1.5" y="5" width="11" height="9.5" rx="2" />
              </svg>
            </button>

            <button
              type="button"
              className="global-nav-icon-btn global-nav-hamburger"
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => {
                setSearchOpen(false);
                setBagOpen(false);
                setMobileMenuOpen((v) => !v);
              }}
            >
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <line x1="1" y1="2.5" x2="17" y2="2.5" strokeLinecap="round" />
                <line x1="1" y1="9.5" x2="17" y2="9.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Desktop Mega Menu Flyout */}
      {activeFlyout && (
        <>
          <div className="mega-menu-backdrop" onClick={() => setActiveMenu(null)} />
          <div className="mega-menu-panel" role="dialog" aria-label={`${activeMenu} menu`}>
            <div className="mega-menu-inner">
              {activeFlyout.columns.map((col) => (
                <div key={col.title} className="mega-menu-col">
                  <div className="mega-menu-col-title">{col.title}</div>
                  <ul className={col.large ? 'mega-menu-list-large' : 'mega-menu-list-sm'}>
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={(e) => handleLinkClick(e, item.href)}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  {col.footerItems && (
                    <ul className="mega-menu-list-footer">
                      {col.footerItems.map((fi) => (
                        <li key={fi.label}>
                          <a href={fi.href} onClick={(e) => handleLinkClick(e, fi.href)}>
                            {fi.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Search Overlay (Desktop & Mobile) */}
      {searchOpen && (
        <div className="nav-overlay-panel" role="dialog" aria-label="Search apple.com">
          <div className="nav-overlay-inner">
            <div className="nav-overlay-close-row">
              <button
                type="button"
                className="nav-overlay-close"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                ✕
              </button>
            </div>
            <form
              className="nav-search-form"
              action="/us/search"
              method="get"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="nav-search-input-wrap">
                <span className="nav-search-icon" aria-hidden="true">⌕</span>
                <input
                  type="text"
                  className="nav-search-input"
                  placeholder="Search"
                  aria-label="Search apple.com"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="nav-search-clear"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                  >
                    ✕
                  </button>
                )}
              </div>
              <input type="hidden" name="src" value="globalnav" />
            </form>
            <div className="nav-overlay-quicklinks">
              <div className="nav-overlay-subtitle">Quick Links</div>
              <ul>
                <li><a href="/us/shop/goto/store" onClick={(e) => handleLinkClick(e, '/us/shop/goto/store')}>→ Shop Gifts</a></li>
                <li><a href="/us/shop/goto/store" onClick={(e) => handleLinkClick(e, '/us/shop/goto/store')}>→ Find a Store</a></li>
                <li><a href="/us/shop/goto/store" onClick={(e) => handleLinkClick(e, '/us/shop/goto/store')}>→ Apple Gift Card</a></li>
                <li><a href="/logic-pro/" onClick={(e) => handleLinkClick(e, '/logic-pro/')}>→ Apple Intelligence</a></li>
                <li><a href="/us/shop/goto/store" onClick={(e) => handleLinkClick(e, '/us/shop/goto/store')}>→ Apple Trade In</a></li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Bag Overlay */}
      {bagOpen && (
        <div className="nav-overlay-panel" role="dialog" aria-label="Shopping Bag">
          <div className="nav-overlay-inner">
            <div className="nav-overlay-close-row">
              <button
                type="button"
                className="nav-overlay-close"
                aria-label="Close bag"
                onClick={() => setBagOpen(false)}
              >
                ✕
              </button>
            </div>
            <h2 className="nav-bag-title">Your Bag is empty.</h2>
            <p className="nav-bag-sub">
              <a href="/us/shop/goto/store" className="link-blue" onClick={(e) => handleLinkClick(e, '/us/shop/goto/store')}>
                Sign in
              </a>{' '}
              to see if you have any saved items
            </p>
            <div className="nav-overlay-quicklinks">
              <div className="nav-overlay-subtitle">My Profile</div>
              <ul className="nav-bag-profile-list">
                <li><a href="/us/shop/goto/store" onClick={(e) => handleLinkClick(e, '/us/shop/goto/store')}>⬡ Orders</a></li>
                <li><a href="/us/shop/goto/store" onClick={(e) => handleLinkClick(e, '/us/shop/goto/store')}>⚑ Your Saves</a></li>
                <li><a href="/us/shop/goto/store" onClick={(e) => handleLinkClick(e, '/us/shop/goto/store')}>⚙ Account</a></li>
                <li><a href="/us/shop/goto/store" onClick={(e) => handleLinkClick(e, '/us/shop/goto/store')}>◉ Sign in</a></li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="nav-overlay-panel" role="dialog" aria-label="Mobile navigation">
          <div className="nav-overlay-inner">
            <div className="nav-overlay-close-row">
              <button
                type="button"
                className="nav-overlay-close"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
              >
                ✕
              </button>
            </div>
            <ul className="nav-mobile-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} onClick={(e) => handleLinkClick(e, item.href)}>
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
