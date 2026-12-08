import { useRef } from 'react';
import GlobalNav from '../components/GlobalNav';
import Footer from '../components/Footer';
import './ShopPage.css';

const SHOP_FOOTNOTES = [
  '◊ Monthly pricing is available when you select Apple Card Monthly Installments (ACMI) or Apple Upgrade Lease as payment type at checkout, and is subject to credit approval and credit limit. Financing terms vary by product. Taxes and shipping are not included in ACMI and are subject to your card’s variable APR. See the Apple Card Customer Agreement for more information.',
  '1. Apple Upgrade Lease: This offer is for a consumer lease, not a purchase or loan. Lease provided by Klarna Inc. 12-, 24-, or 36-month terms. 12- and 36-month terms not available for all device models. Your first monthly payment is due approximately 30 days after device is shipped and available for pickup. Lease approval is subject to eligibility and credit approval. Monthly payments are based on the selected device and lease term.',
  '2. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit. You must be at least the age of majority to be eligible to trade in for credit or for an Apple Gift Card. Trade-in value may be applied toward qualifying new device purchase, or added to an Apple Gift Card.',
  '3. Special pricing available to qualified customers. To learn more about how to start qualifying toward special pricing, talk to an Apple Specialist in a store or give us a call at 1-800-MY-APPLE.',
  '† New subscribers only. Plan automatically renews after trial until cancelled. Terms apply. Some features may not be available in all regions or languages. Opens in a new window.',
  '‡ Available only on supported models. Device availability and terms may vary per carrier and plan.',
];

const SHOP_CONFIG = {
  store: {
    title: 'Store',
    subtitle: 'Find gifts they’ll love this holiday.',
    breadcrumbs: ['Apple Store Online'],
    categories: [
      { label: 'Mac', href: '/us/shop/goto/buy_mac', color: '#e8e8ed' },
      { label: 'iPhone', href: '/us/shop/goto/store', color: '#f3e8ff' },
      { label: 'iPad', href: '/us/shop/goto/buy_ipad', color: '#e0f2fe' },
      { label: 'Apple Watch', href: '/us/shop/goto/store', color: '#dcfce7' },
      { label: 'Apple Vision Pro', href: '/us/shop/goto/store', color: '#f1f5f9' },
      { label: 'AirPods', href: '/us/shop/goto/store', color: '#fef9c3' },
      { label: 'Accessories', href: '/us/shop/goto/store', color: '#ffe4e6' },
    ],
    quickLinks: ['Order Status', 'Shopping Help', 'Your Saves', 'Returns'],
    sections: [
      {
        heading: 'The latest.',
        subheading: 'Wonderful and colorful choices.',
        cards: [
          { kicker: 'NEW', title: 'iPhone 18 Pro - New', desc: 'From $1099 or $45.79/mo. for 24 mo.*', bg: '#f5eef0' },
          { kicker: 'NEW', title: 'Apple Watch Series 12', desc: 'From $399 or $33.25/mo. for 12 mo.*', bg: '#e5f0fa' },
          { kicker: 'NEW 14” WITH M6', title: 'MacBook Pro', desc: 'From $1599 or $133.25/mo. for 12 mo.*', bg: '#ebe5f5' },
          { kicker: 'NEW', title: 'MacBook Neo', desc: 'From $699 or $58.25/mo. for 12 mo.*', bg: '#e8e8ed' },
          { kicker: 'NEW', title: 'iPad Air', desc: 'From $749 or $62.41/mo. for 12 mo.*', bg: '#e8e8ed' },
        ],
      },
      {
        heading: 'Personalization.',
        subheading: 'Leave a lasting impression.',
        cards: [
          { kicker: 'FREE ENGRAVING', title: 'It’s your thought that counts.', desc: 'Add a mix of emoji, names, and numbers for free.', bg: '#b64400', dark: true },
          { kicker: 'Free Engraving', title: 'AirPods Pro 3 - Free engraving', desc: '$249.00', bg: '#ffffff' },
          { kicker: 'NEW', title: 'iPad', desc: 'Buy from $449 or $37.41/mo. for 12 mo.*', bg: '#ffffff' },
          { kicker: 'Free Engraving', title: 'AirTag 4 pack - Free engraving', desc: '$99.00', bg: '#ffffff' },
        ],
      },
      {
        heading: 'Holiday picks.',
        subheading: 'Get them all decked out.',
        cards: [
          { kicker: 'HOLIDAY ACCESSORIES', title: 'Everything’s better together.', desc: 'Pair your favorite devices with colorful cases and bands.', bg: '#0f4c5c', dark: true },
          { kicker: 'New', title: '46mm Magenta Sport Loop - New', desc: '$49.00', bg: '#ffffff' },
          { kicker: 'Only at Apple', title: 'Belkin BoostCharge Pro Power Bank 10K with Apple Watch Charger', desc: '$99.95', bg: '#ffffff' },
          { kicker: 'Only at Apple', title: 'Herschel Ripstop Sleeve for 13” MacBook - Only at Apple', desc: '$59.95', bg: '#ffffff' },
          { kicker: 'Only at Apple', title: 'Belkin UltraCharge Pro 20K Power Bank with Integrated Cable - Only at Apple', desc: '$99.95', bg: '#ffffff' },
        ],
      },
      {
        heading: 'Home essentials.',
        subheading: 'More room to amaze.',
        cards: [
          { kicker: 'APPLE HOME APP', title: 'See how one app can control your entire home.', desc: '', bg: '#1d1d1f', dark: true },
          { kicker: 'NEW', title: 'Apple HomePod', desc: '$299.00', bg: '#ffffff' },
          { kicker: 'NEW', title: 'HomePod mini', desc: '$99.00', bg: '#ffffff' },
        ],
      },
      {
        heading: 'Colorful finds.',
        subheading: 'Delight up the holiday season.',
        cards: [
          { kicker: 'SEASONAL FAVORITES', title: 'Lots of bright ideas.', desc: 'Explore vibrant accessories for Watch, iPhone, and Mac.', bg: '#ff6b4a', dark: true },
          { kicker: 'NEW', title: 'iPhone TechWoven Case', desc: '$59.00', bg: '#ffffff' },
          { kicker: 'NEW', title: 'MagSafe Wallet', desc: '$59.00', bg: '#ffffff' },
        ],
      },
      {
        heading: 'Only at Apple.',
        subheading: 'The total package.',
        cards: [
          { kicker: 'APPLE STORE APP', title: 'Put your bow on it.', desc: 'Make the gift unmistakably theirs with a personalized message.', bg: '#fff4d6' },
          { kicker: 'APPLE TRADE IN', title: 'Trade in your current device. Get credit toward a new one.', desc: '', bg: '#333336', dark: true },
          { kicker: 'NEW', title: 'Apple Upgrade', desc: 'Lease a new Apple product with low monthly payments.', bg: '#ffffff' },
        ],
      },
      {
        heading: 'Savings and offers.',
        subheading: 'Exclusive deals, special stores, and more.',
        cards: [
          { kicker: 'CARRIER DEALS AT APPLE', title: 'Get up to $1200 in credit on a new iPhone after trade-in.', desc: 'Includes carrier credits.', bg: '#ffffff' },
          { kicker: 'EDUCATION', title: 'Save on a new Mac, iPad, and Apple Watch with education pricing.', desc: '', bg: '#000000', dark: true },
          { kicker: 'EDUCATION', title: 'Save with education pricing all year.', desc: 'Quick overview in this video.', bg: '#ffffff' },
        ],
      },
    ],
  },
  buy_mac: {
    title: 'Shop Mac',
    subtitle: 'Connect with a Specialist ›',
    breadcrumbs: ['Apple Store Online', 'Shop Mac'],
    subnav: ['All Models', 'Mac Picks', 'Ways to Save', 'Only at Apple', 'Setup and Support', 'The Mac Experience', 'Special Stores'],
    sections: [
      {
        heading: 'All models.',
        subheading: 'Take your pick.',
        cards: [
          { kicker: '', title: 'MacBook Neo', desc: 'Buy from $699 or $58.25/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: '', title: 'MacBook Air', desc: 'Buy from $1299 or $108.25/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: 'NEW 14” WITH M6', title: 'MacBook Pro - NEW 14” WITH M6', desc: 'Buy from $1999 or $166.58/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: 'NEW', title: 'MacBook Pro PROLED XDR Display - NEW', desc: 'Buy from $2499 or $208.25/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: 'NEW', title: 'iMac - NEW', desc: 'Buy from $1299 or $108.25/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: 'NEW', title: 'Mac mini - NEW', desc: 'Buy from $599 or $49.91/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: 'NEW', title: 'Mac Studio - NEW', desc: 'Buy from $1999 or $166.58/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: '', title: 'Studio Display', desc: 'Buy from $1599 or $133.25/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: '', title: 'Studio Display XDR', desc: 'Buy from $4999 or $416.58/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: 'COMPARE ALL MODELS', title: 'Which Mac is right for you?', desc: 'Take a closer look at all three Mac families.', bg: '#e8e8ed' },
        ],
      },
      {
        heading: 'Mac picks.',
        subheading: 'More power to them.',
        cards: [
          { kicker: 'HOLIDAY ACCESSORIES', title: 'Everything’s better together.', desc: 'Cases, sleeves, and power banks for Mac.', bg: '#164e63', dark: true },
          { kicker: 'Only at Apple', title: 'Rains 14” Utility Sleeve for MacBook and iPad - Only at Apple', desc: '$85.00', bg: '#ffffff' },
          { kicker: 'Only at Apple', title: 'Belkin UltraCharge Pro 20K Power Bank with Integrated Cable - Only at Apple', desc: '$99.95', bg: '#ffffff' },
          { kicker: 'Only at Apple', title: 'Herschel Ripstop Sleeve for 13” MacBook - Only at Apple', desc: '$59.95', bg: '#ffffff' },
          { kicker: 'Only at Apple', title: 'Herschel Ripstop Tech Organizer - Only at Apple', desc: '$49.95', bg: '#ffffff' },
          { kicker: '', title: 'USB-C to MagSafe 3 Cable (2 m) - Sky Blue', desc: '$49.00', bg: '#ffffff' },
          { kicker: 'New', title: 'Beats 360 Over-Ear Headphones – Sky with Sky Performance Knit Cushions - New', desc: '$399.95', bg: '#ffffff' },
          { kicker: 'New', title: 'AirPods Pro 3 with Wrist Strap (RED) - New', desc: '$249.00', bg: '#ffffff' },
          { kicker: 'New', title: 'AirPods Max 2 - Silver (RED) - New', desc: '$549.00', bg: '#ffffff' },
          { kicker: '', title: 'Magic Mouse (USB‑C) - White Multi-Touch Surface', desc: '$79.00', bg: '#ffffff' },
          { kicker: '', title: 'Magic Trackpad (USB‑C) - Black Multi-Touch Surface', desc: '$149.00', bg: '#ffffff' },
        ],
      },
      {
        heading: 'Ways to save.',
        subheading: 'Find what works for you.',
        cards: [
          { kicker: 'APPLE UPGRADE', title: 'Love it. Lease it. Upgrade it.', desc: 'Lease a new Mac with low monthly payments for 24 or 36 months.', bg: '#ffffff' },
          { kicker: 'WATCH AND LEARN', title: 'Get pocket-friendly upgrades for Mac.', desc: 'Watch a quick overview of Apple Upgrade in this video.', bg: '#ffffff' },
          { kicker: 'APPLE TRADE IN', title: 'Save on a new Mac when you trade in an eligible device.', desc: '', bg: '#ffffff' },
          { kicker: 'LOW MONTHLY PAYMENTS', title: 'Pay in full, pay monthly, or lease and upgrade.', desc: '', bg: '#ffffff' },
          { kicker: 'APPLE CARD', title: 'Pay over time, interest-free with Apple Card.', desc: '', bg: '#ffffff' },
          { kicker: 'CERTIFIED REFURBISHED', title: 'Save on refurbished Mac products tested by Apple.', desc: '', bg: '#ffffff' },
        ],
      },
      {
        heading: 'Only at Apple.',
        subheading: 'The total package.',
        cards: [
          { kicker: 'APPLE STORE APP', title: 'Get gifts in time for the holidays with two-hour delivery.', desc: 'Free delivery, or easy pickup.', bg: '#bae6fd' },
          { kicker: 'APPLE SPECIALIST', title: 'Trade in your current device. Get credit toward a new one.', desc: '', bg: '#4c1d95', dark: true },
          { kicker: '', title: 'Customize their Mac.', desc: 'Choose the chip, memory, storage, and even color.', bg: '#333336', dark: true },
        ],
      },
      {
        heading: 'Setup and support.',
        subheading: 'Our Specialists are here to help.',
        cards: [
          { kicker: 'APPLECARE', title: 'Handled with AppleCare.', desc: 'Protect your Mac with AppleCare+.', bg: '#ffffff' },
          { kicker: 'WATCH AND LEARN', title: 'How AppleCare protects your Mac.', desc: 'Get a quick overview of AppleCare+.', bg: '#ffffff' },
          { kicker: 'PERSONAL SETUP', title: 'Set up your new Mac with help from a Specialist.', desc: '', bg: '#ffffff' },
          { kicker: 'EASY DATA TRANSFER', title: 'Migration Assistant transfers your files effortlessly.', desc: '', bg: '#ffffff' },
          { kicker: 'Today at Apple', title: 'Join free sessions at your local Apple Store.', desc: '', bg: '#ffffff' },
        ],
      },
      {
        heading: 'The Mac experience.',
        subheading: 'Designed to connect with everything Apple.',
        cards: [
          { kicker: 'ICLOUD+', title: 'Apple Intelligence and Siri AI. More personal. More powerful.', desc: '', bg: '#000000', dark: true },
          { kicker: 'WHY MAC', title: 'If you love iPhone, you’ll love Mac.', desc: 'Seamless Continuity across your devices.', bg: '#ffffff' },
          { kicker: 'LOGIC PRO', title: 'Create music on Mac.', desc: 'Explore Logic Pro for Mac and iPad.', bg: '#1d1d1f', dark: true, href: '/logic-pro/' },
        ],
      },
      {
        heading: 'Savings and offers.',
        subheading: 'Exclusive deals, special stores, and more.',
        cards: [
          { kicker: 'EDUCATION', title: 'Save on a new Mac with special education pricing.', desc: '', bg: '#ffffff' },
          { kicker: 'WATCH AND LEARN', title: 'Save on Mac with education pricing.', desc: 'Get a quick overview in this video.', bg: '#ffffff' },
          { kicker: 'SMALL BUSINESS', title: 'Simple solutions for all the ways you work.', desc: '', bg: '#000000', dark: true },
        ],
      },
    ],
  },
  buy_ipad: {
    title: 'Shop iPad',
    subtitle: 'Connect with a Specialist ›',
    breadcrumbs: ['Apple Store Online', 'Shop iPad'],
    subnav: ['All Models', 'iPad Picks', 'Ways to Save', 'Only at Apple', 'Setup and Support', 'The iPad Experience', 'Special Stores'],
    sections: [
      {
        heading: 'All models.',
        subheading: 'Take your pick.',
        cards: [
          { kicker: '', title: 'iPad Pro', desc: 'Buy from $1199 or $99.91/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: '', title: 'iPad Air', desc: 'Buy from $749 or $62.41/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: '', title: 'iPad', desc: 'Buy from $449 or $37.41/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: 'NEW', title: 'iPad mini - NEW', desc: 'Buy from $499 or $41.58/mo. for 12 mo.*', priceCta: true, bg: '#ffffff' },
          { kicker: 'COMPARE ALL MODELS', title: 'Which iPad is right for you?', desc: 'Compare features and specs across all iPad models.', bg: '#e8e8ed' },
        ],
      },
      {
        heading: 'iPad picks.',
        subheading: 'All-around greats.',
        cards: [
          { kicker: 'HOLIDAY ACCESSORIES', title: 'Everything’s better together.', desc: 'Cases, keyboards, and Apple Pencil.', bg: '#635b61', dark: true },
          { kicker: 'Free engraving', title: 'Apple Pencil Pro - Free engraving', desc: '$129.00', bg: '#ffffff' },
          { kicker: '', title: 'Magic Keyboard for iPad Air 13‑inch (M4) - US English - Black', desc: '$319.00', bg: '#ffffff' },
          { kicker: 'Only at Apple', title: 'Tech21 FlexFolio Case for 11” iPad Air - Only at Apple', desc: '$54.95', bg: '#ffffff' },
          { kicker: 'Only at Apple', title: 'mophie Knit Pro Folio Case for 11‑inch iPad Pro - Only at Apple', desc: '$79.95', bg: '#ffffff' },
          { kicker: 'New', title: 'AirPods Pro 3 with Wrist Strap (RED) - New', desc: '$249.00', bg: '#ffffff' },
          { kicker: 'Only at Apple', title: 'Herschel Ripstop Zip Case for AirPods - Only at Apple', desc: '$39.95', bg: '#ffffff' },
          { kicker: 'New', title: 'AirPods 5 - New', desc: '$179.00', bg: '#ffffff' },
          { kicker: '', title: 'Magic Keyboard for iPad Pro 13‑inch (M5) - US English - Black', desc: '$349.00', bg: '#ffffff' },
          { kicker: '', title: 'Apple Pencil (USB-C)', desc: '$79.00', bg: '#ffffff' },
          { kicker: 'New', title: 'Beats 360 Over-Ear Headphones – Black with Black Performance Knit Cushions - New', desc: '$399.95', bg: '#ffffff' },
          { kicker: '', title: 'Magic Keyboard Folio for iPad (A16) - US English', desc: '$249.00', bg: '#ffffff' },
          { kicker: '', title: '40W Dynamic Power Adapter with 60W Max', desc: '$39.00', bg: '#ffffff' },
        ],
      },
      {
        heading: 'Ways to save.',
        subheading: 'Find what works for you.',
        cards: [
          { kicker: 'APPLE UPGRADE', title: 'Love it. Lease it. Upgrade it.', desc: 'Lease a new iPad with low monthly payments for 24 or 36 months.', bg: '#ffffff' },
          { kicker: 'WATCH AND LEARN', title: 'Get pocket-friendly upgrades for iPad.', desc: 'Get a quick overview in this video.', bg: '#ffffff' },
          { kicker: 'APPLE TRADE IN', title: 'Trade in your device, get credit toward a new one.', desc: '', bg: '#ffffff' },
          { kicker: 'LOW MONTHLY PAYMENTS', title: 'Pay in full, pay monthly, or lease and upgrade.', desc: '', bg: '#ffffff' },
          { kicker: 'APPLE CARD', title: 'Pay over time, interest-free with Apple Card.', desc: '', bg: '#ffffff' },
          { kicker: 'CERTIFIED REFURBISHED', title: 'Save on refurbished iPad products tested by Apple.', desc: '', bg: '#ffffff' },
        ],
      },
      {
        heading: 'Only at Apple.',
        subheading: 'The total package.',
        cards: [
          { kicker: 'APPLE STORE APP', title: 'Get gifts in time for the holidays with two-hour delivery.', desc: 'Free delivery, or easy pickup.', bg: '#bae6fd' },
          { kicker: '', title: 'Make it theirs. Engrave a mix of emoji, names, and numbers for free.', desc: '', bg: '#4c1d95', dark: true },
          { kicker: 'APPLE SPECIALIST', title: 'Find gifts with an Apple Specialist in a store or online.', desc: '', bg: '#fae8ff' },
        ],
      },
      {
        heading: 'Setup and support.',
        subheading: 'Our Specialists are here to help.',
        cards: [
          { kicker: 'APPLECARE', title: 'Handled with AppleCare.', desc: 'Protect your iPad with AppleCare+ with Theft and Loss.', bg: '#ffffff' },
          { kicker: 'WATCH AND LEARN', title: 'How AppleCare protects your iPad.', desc: 'Get a quick overview of AppleCare+.', bg: '#ffffff' },
          { kicker: 'PERSONAL SETUP', title: 'Set up your new iPad with help from a Specialist.', desc: '', bg: '#ffffff' },
          { kicker: 'QUICK START SETUP', title: 'Transfer your data automatically to your new iPad.', desc: '', bg: '#ffffff' },
          { kicker: 'Today at Apple', title: 'Join free sessions at your local Apple Store.', desc: '', bg: '#ffffff' },
        ],
      },
      {
        heading: 'The iPad experience.',
        subheading: 'Designed to connect with everything Apple.',
        cards: [
          { kicker: 'ICLOUD+', title: 'Apple Intelligence and Siri AI. Truly helpful. Truly yours.', desc: '', bg: '#333336', dark: true },
          { kicker: 'IPADOS', title: 'Powerfully redesigned. Game-changing capabilities.', desc: '', bg: '#ffffff' },
          { kicker: 'CONTINUITY', title: 'Use Sidecar and Universal Control with Mac.', desc: '', bg: '#ffffff' },
          { kicker: 'LOGIC PRO', title: 'Studio in your hands.', desc: 'Produce music anywhere with Logic Pro for iPad.', bg: '#1d1d1f', dark: true, href: '/logic-pro/' },
        ],
      },
      {
        heading: 'Savings and offers.',
        subheading: 'Exclusive deals, special stores, and more.',
        cards: [
          { kicker: 'EDUCATION', title: 'We offer special iPad pricing for students and educators.', desc: '', bg: '#ffffff' },
          { kicker: 'WATCH AND LEARN', title: 'Save on iPad with education pricing.', desc: 'Get a quick overview in this video.', bg: '#ffffff' },
          { kicker: 'SMALL BUSINESS', title: 'From enterprise to small business, we’ll work with you.', desc: '', bg: '#000000', dark: true },
        ],
      },
    ],
  },
};

function ShopShelf({ section, onNavigate }) {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <section className="shop-shelf-section">
      <div className="shop-container">
        <div className="shop-shelf-heading-row">
          <h2 className="shop-shelf-heading">{section.heading}</h2>
          <span className="shop-shelf-sub">{section.subheading}</span>
        </div>
      </div>
      <div className="shop-shelf-track-wrap">
        <div className="shop-shelf-track" ref={trackRef}>
          {section.cards.map((card, i) => (
            <article
              key={i}
              className={`shop-card ${card.dark ? 'is-dark' : ''}`}
              style={{ backgroundColor: card.bg || '#ffffff' }}
            >
              <div className="shop-card-top">
                {card.kicker && <h3 className="shop-card-kicker">{card.kicker}</h3>}
                <h3 className="shop-card-title">{card.title}</h3>
                {card.desc && <p className="shop-card-desc">{card.desc}</p>}
              </div>
              <div className="shop-card-visual" aria-hidden="true">
                <img
                  className="shop-card-img"
                  alt=""
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='140' viewBox='0 0 160 140'%3E%3Crect width='160' height='140' rx='20' fill='%230071e3' fill-opacity='0.14'/%3E%3C/svg%3E"
                />
              </div>
              {card.priceCta && (
                <div className="shop-card-footer">
                  <button
                    type="button"
                    className="btn-pill btn-pill-blue"
                    onClick={() => onNavigate('/us/shop/goto/store')}
                  >
                    Buy
                  </button>
                </div>
              )}
              {card.href && (
                <div className="shop-card-footer">
                  <a
                    href={card.href}
                    className="link-blue"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(card.href);
                    }}
                  >
                    Explore Logic Pro ›
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
        <div className="shop-shelf-controls">
          <button type="button" className="shop-circle-btn" aria-label="Previous" onClick={() => scroll(-1)}>‹</button>
          <button type="button" className="shop-circle-btn" aria-label="Next" onClick={() => scroll(1)}>›</button>
        </div>
      </div>
    </section>
  );
}

export default function ShopPage({ pageKey = 'store', onNavigate }) {
  const cfg = SHOP_CONFIG[pageKey] || SHOP_CONFIG.store;

  return (
    <div className="shop-page">
      <GlobalNav theme="light" onNavigate={onNavigate} />

      <div className="shop-ribbon">
        Lease a new Mac or iPad with low monthly payments for 24 or 36 months and upgrade at the end of your term with Apple Upgrade.{' '}
        <a href="#learn" className="shop-ribbon-link">Learn more ›</a>
      </div>

      <main>
        <header className="shop-header shop-container">
          <div className="shop-header-left">
            <h1 className="shop-title">{cfg.title}</h1>
          </div>
          <div className="shop-header-right">
            <p className="shop-header-help">{cfg.subtitle}</p>
            <a href="/us/shop/goto/store" className="shop-header-link" onClick={(e) => { e.preventDefault(); onNavigate('/us/shop/goto/store'); }}>
              Find an Apple Store ›
            </a>
          </div>
        </header>

        {cfg.categories && (
          <div className="shop-container shop-category-row">
            {cfg.categories.map((cat) => (
              <a
                key={cat.label}
                href={cat.href}
                className="shop-category-item"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(cat.href);
                }}
              >
                <div className="shop-category-thumb" style={{ backgroundColor: cat.color }} />
                <span>{cat.label}</span>
              </a>
            ))}
          </div>
        )}

        {cfg.subnav && (
          <nav className="shop-subnav-nav" aria-label="Shop sections">
            <div className="shop-container shop-subnav">
              {cfg.subnav.map((item, idx) => (
                <a key={item} href={`#sec-${idx}`} className={idx === 0 ? 'is-active' : ''}>
                  {item}
                </a>
              ))}
            </div>
          </nav>
        )}

        {cfg.sections.map((sec, idx) => (
          <ShopShelf key={idx} section={sec} onNavigate={onNavigate} />
        ))}

        {cfg.quickLinks && (
          <section className="shop-container shop-quicklinks">
            <h2>Quick Links</h2>
            <div className="shop-quicklinks-row">
              {cfg.quickLinks.map((ql) => (
                <a key={ql} href="#quicklink" className="shop-quicklink-pill">
                  {ql} ↗
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer
        theme="light"
        breadcrumbs={cfg.breadcrumbs}
        footnotes={SHOP_FOOTNOTES}
        regionLabel="United States"
        onNavigate={onNavigate}
      />
    </div>
  );
}
