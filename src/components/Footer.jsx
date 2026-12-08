import { useState } from 'react';
import './Footer.css';

const FOOTER_COLUMNS = [
  {
    groups: [
      {
        title: 'Shop and Learn',
        links: [
          { label: 'Store', href: '/us/shop/goto/store' },
          { label: 'Mac', href: '/us/shop/goto/buy_mac' },
          { label: 'iPad', href: '/us/shop/goto/buy_ipad' },
          { label: 'iPhone', href: '/us/shop/goto/store' },
          { label: 'Watch', href: '/us/shop/goto/store' },
          { label: 'Vision', href: '/us/shop/goto/store' },
          { label: 'AirPods', href: '/us/shop/goto/store' },
          { label: 'TV & Home', href: '/us/shop/goto/store' },
          { label: 'AirTag', href: '/us/shop/goto/store' },
          { label: 'Accessories', href: '/us/shop/goto/store' },
          { label: 'Gift Cards', href: '/us/shop/goto/store' },
        ],
      },
      {
        title: 'Apple Wallet',
        links: [
          { label: 'Wallet', href: '/us/shop/goto/store' },
          { label: 'Apple Card', href: '/us/shop/goto/store' },
          { label: 'Apple Pay', href: '/us/shop/goto/store' },
          { label: 'Apple Cash', href: '/us/shop/goto/store' },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: 'Account',
        links: [
          { label: 'Manage Your Apple Account', href: '/us/shop/goto/store' },
          { label: 'Apple Store Account', href: '/us/shop/goto/store' },
          { label: 'iCloud.com', href: '/us/shop/goto/store' },
        ],
      },
      {
        title: 'Entertainment',
        links: [
          { label: 'Apple One', href: '/logic-pro/' },
          { label: 'Apple TV', href: '/logic-pro/' },
          { label: 'Apple Music', href: '/logic-pro/' },
          { label: 'Apple Arcade', href: '/logic-pro/' },
          { label: 'Apple Fitness+', href: '/logic-pro/' },
          { label: 'Apple News+', href: '/logic-pro/' },
          { label: 'Apple Podcasts', href: '/logic-pro/' },
          { label: 'Apple Books', href: '/logic-pro/' },
          { label: 'App Store', href: '/logic-pro/' },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: 'Apple Store',
        links: [
          { label: 'Find a Store', href: '/us/shop/goto/store' },
          { label: 'Genius Bar', href: '/us/shop/goto/store' },
          { label: 'Today at Apple', href: '/us/shop/goto/store' },
          { label: 'Group Reservations', href: '/us/shop/goto/store' },
          { label: 'Apple Camp', href: '/us/shop/goto/store' },
          { label: 'Apple Store App', href: '/us/shop/goto/store' },
          { label: 'Certified Refurbished', href: '/us/shop/goto/store' },
          { label: 'Apple Upgrade', href: '/us/shop/goto/store' },
          { label: 'Apple Trade In', href: '/us/shop/goto/store' },
          { label: 'Financing', href: '/us/shop/goto/store' },
          { label: 'Carrier Deals at Apple', href: '/us/shop/goto/store' },
          { label: 'Order Status', href: '/us/shop/goto/store' },
          { label: 'Shopping Help', href: '/us/shop/goto/store' },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: 'For Business',
        links: [
          { label: 'Apple and Business', href: '/us/shop/goto/store' },
          { label: 'Shop for Business', href: '/us/shop/goto/store' },
        ],
      },
      {
        title: 'For Education',
        links: [
          { label: 'Apple and Education', href: '/us/shop/goto/store' },
          { label: 'Shop for K-12', href: '/us/shop/goto/store' },
          { label: 'Shop for College', href: '/us/shop/goto/store' },
        ],
      },
      {
        title: 'For Healthcare',
        links: [
          { label: 'Apple in Healthcare', href: '/us/shop/goto/store' },
          { label: 'Health on Apple Watch', href: '/us/shop/goto/store' },
          { label: 'Health Records on iPhone', href: '/us/shop/goto/store' },
        ],
      },
      {
        title: 'For Government',
        links: [
          { label: 'Shop for Government', href: '/us/shop/goto/store' },
          { label: 'Shop for Veterans and Military', href: '/us/shop/goto/store' },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: 'Apple Values',
        links: [
          { label: 'Accessibility', href: '/logic-pro/' },
          { label: 'Education', href: '/logic-pro/' },
          { label: 'Environment', href: '/logic-pro/' },
          { label: 'Inclusion and Diversity', href: '/logic-pro/' },
          { label: 'Privacy', href: '/logic-pro/' },
          { label: 'Racial Equity and Justice', href: '/logic-pro/' },
          { label: 'Supply Chain Innovation', href: '/logic-pro/' },
        ],
      },
      {
        title: 'About Apple',
        links: [
          { label: 'Newsroom', href: '/logic-pro/' },
          { label: 'Apple Leadership', href: '/logic-pro/' },
          { label: 'Career Opportunities', href: '/logic-pro/' },
          { label: 'Investors', href: '/logic-pro/' },
          { label: 'Ethics & Compliance', href: '/logic-pro/' },
          { label: 'Events', href: '/logic-pro/' },
          { label: 'Contact Apple', href: '/logic-pro/' },
        ],
      },
    ],
  },
];

export default function Footer({
  theme = 'dark',
  breadcrumbs = ['Logic Pro'],
  footnotes = [],
  regionLabel = 'United States',
  onNavigate,
}) {
  const [openGroups, setOpenGroups] = useState({});

  const toggleGroup = (title) => {
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleLink = (e, href) => {
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className={`apple-footer theme-${theme}`} aria-label="Apple Footer">
      <div className="apple-footer-inner">
        <h2 className="sr-only">Apple Footer</h2>
        {footnotes.length > 0 && (
          <section className="apple-footer-footnotes" aria-label="Footnotes">
            {footnotes.map((note, idx) => (
              <p key={idx}>{note}</p>
            ))}
          </section>
        )}

        <nav className="apple-footer-breadcrumbs" aria-label="Breadcrumbs">
          <div className="apple-footer-breadcrumbs-inner">
            <a href="/logic-pro/" className="apple-footer-home" onClick={(e) => handleLink(e, '/logic-pro/')}>
              
            </a>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="apple-footer-crumb">
                <span className="apple-footer-sep" aria-hidden="true">›</span>
                <span>{crumb}</span>
              </span>
            ))}
          </div>
        </nav>

        <div className="apple-footer-directory">
          {FOOTER_COLUMNS.map((col, colIdx) => (
            <div key={colIdx} className="apple-footer-col">
              {col.groups.map((grp) => {
                const isOpen = !!openGroups[grp.title];
                return (
                  <div key={grp.title} className={`apple-footer-group ${isOpen ? 'is-open' : ''}`}>
                    <h3 className="apple-footer-group-title">
                      <button
                        type="button"
                        className="apple-footer-group-btn"
                        aria-expanded={isOpen}
                        onClick={() => toggleGroup(grp.title)}
                      >
                        <span>{grp.title}</span>
                        <span className="apple-footer-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                      </button>
                    </h3>
                    <ul className="apple-footer-group-list">
                      {grp.links.map((link) => (
                        <li key={link.label}>
                          <a href={link.href} onClick={(e) => handleLink(e, link.href)}>
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="apple-footer-bottom">
          <p className="apple-footer-shop-info">
            More ways to shop:{' '}
            <a href="/us/shop/goto/store" onClick={(e) => handleLink(e, '/us/shop/goto/store')}>
              Find an Apple Store
            </a>{' '}
            or other retailer near you. Or call 1-800-MY-APPLE (1-800-692-7753).
          </p>
          <div className="apple-footer-legal-row">
            <div className="apple-footer-copyright">
              Copyright © 2026 Apple Inc. All rights reserved.
            </div>
            <ul className="apple-footer-legal-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Use</a></li>
              <li><a href="#sales">Sales and Refunds</a></li>
              <li><a href="#legal">Legal</a></li>
              <li><a href="#sitemap">Site Map</a></li>
            </ul>
            <div className="apple-footer-locale">
              <a
                href={regionLabel === 'India' ? '/logic-pro/' : '/in/logic-pro/'}
                onClick={(e) =>
                  handleLink(e, regionLabel === 'India' ? '/logic-pro/' : '/in/logic-pro/')
                }
              >
                {regionLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
