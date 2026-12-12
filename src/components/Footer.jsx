import { useState } from 'react';
import './Footer.css';
import { withBase } from '../utils/paths';

const FOOTER_COLUMNS = [
  {
    groups: [
      {
        title: 'Dōri DAW',
        links: [
          { label: 'Overview', href: '#overview', route: '/', hash: '#overview' },
          { label: 'Tracks & Mixer', href: '#features', route: '/', hash: '#features' },
          { label: 'Audio Engine', href: '#engine', route: '/', hash: '#engine' },
          { label: 'DSP & Spatial', href: '#sounds', route: '/', hash: '#sounds' },
          { label: 'Mixing & Bounce', href: '#mixing', route: '/', hash: '#mixing' },
        ],
      },
      {
        title: 'Formats & Import',
        links: [
          { label: '.douri Projects', href: '#sounds', route: '/', hash: '#sounds' },
          { label: '.logicx / .band Import', href: '#sounds', route: '/', hash: '#sounds' },
          { label: '.exs / .sfz / .sf2', href: '#sounds', route: '/', hash: '#sounds' },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: 'Alloy (Blender++)',
        links: [
          { label: 'Overview', href: '/alloy/', route: '/alloy/' },
          { label: 'Hybrid NPR Rendering', href: '/alloy/#features', route: '/alloy/', hash: '#features' },
          { label: 'UDIM PBR Layer Stack', href: '/alloy/#features', route: '/alloy/', hash: '#features' },
          { label: 'VSE FCPXML & Dōri Bridge', href: '/alloy/#architecture', route: '/alloy/', hash: '#architecture' },
          { label: 'Optional FSR 4.1.1', href: '/docs/', route: '/docs/', docId: 'alloy-fsr4' },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: 'Documentation',
        links: [
          { label: 'Prerequisites', href: '/docs/', route: '/docs/', docId: 'prerequisites' },
          { label: 'Building Dōri', href: '/docs/', route: '/docs/', docId: 'douri-install' },
          { label: 'Building Alloy', href: '/docs/', route: '/docs/', docId: 'alloy-install' },
          { label: 'Sound Libraries', href: '/docs/', route: '/docs/', docId: 'douri-config' },
          { label: 'Troubleshooting', href: '/docs/', route: '/docs/', docId: 'troubleshooting' },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: 'Repositories',
        links: [
          { label: 'triadwoozie/douri', href: 'https://github.com/triadwoozie/douri', external: true },
          { label: 'Dōri Releases', href: 'https://github.com/triadwoozie/douri/releases/latest', external: true },
          { label: 'NaMgAl-Studio/Alloy', href: 'https://github.com/NaMgAl-Studio/Alloy', external: true },
          { label: 'Alloy Roadmap', href: 'https://github.com/NaMgAl-Studio/Alloy/blob/main/docs/ROADMAP.md', external: true },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: 'Licensing & Attribution',
        links: [
          { label: 'GPL-3.0-or-later', href: '#faq' },
          { label: 'Third-Party Credits', href: '/docs/', route: '/docs/', docId: 'credits' },
          { label: 'Tech Specs & FAQ', href: '#faq' },
        ],
      },
    ],
  },
];

export default function Footer({ onNavigate }) {
  const [openGroups, setOpenGroups] = useState({});

  const toggleGroup = (title) => {
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleLink = (e, link) => {
    if (link.route && onNavigate) {
      e.preventDefault();
      onNavigate(link.route, { hash: link.hash, docId: link.docId });
    } else if (link.href && link.href.startsWith('#')) {
      const target = document.querySelector(link.href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="apple-footer theme-dark" aria-label="Footer">
      <div className="apple-footer-inner">
        <h2 className="sr-only">Footer</h2>
        <section className="apple-footer-footnotes" aria-label="Footnotes">
          <p>
            1. Dōri is alpha software (v0.1.0-alpha.10). Keep backups of your .douri projects while
            the format evolves.
          </p>
          <p>
            2. Alloy (NaMgAl-Studio/Alloy) is built on a Blender 5.2.2 core; P1–P5
            studio tools, hybrid rendering, and Dōri round-trip features are under active
            development.
          </p>
          <p>
            3. Optional FSR 4.1.1 setup uses Astyyyyy/fsr4-vk to extract weights from AMD’s Windows
            DLL as data; neither the DLL nor generated weights are distributed with Alloy.
          </p>
          <p>
            4. Dōri is an independent open-source project and is not affiliated with, sponsored by,
            or endorsed by Apple Inc.
          </p>
        </section>

        <nav className="apple-footer-breadcrumbs" aria-label="Breadcrumbs">
          <div className="apple-footer-breadcrumbs-inner">
            <a
              href={withBase('/')}
              className="apple-footer-home"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/');
                }
              }}
            >
              Dōri &amp; Alloy
            </a>
            <span className="apple-footer-crumb">
              <span className="apple-footer-sep" aria-hidden="true">›</span>
              <span>Creative Suite</span>
            </span>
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
                          <a
                            href={link.external ? link.href : withBase(link.href)}
                            target={link.external ? '_blank' : undefined}
                            rel={link.external ? 'noreferrer' : undefined}
                            onClick={(e) => handleLink(e, link)}
                          >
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
            Source code:{' '}
            <a href="https://github.com/triadwoozie/douri" target="_blank" rel="noreferrer">
              github.com/triadwoozie/douri
            </a>{' '}
            and{' '}
            <a href="https://github.com/NaMgAl-Studio/Alloy" target="_blank" rel="noreferrer">
              github.com/NaMgAl-Studio/Alloy
            </a>
            .
          </p>
          <div className="apple-footer-legal-row">
            <div className="apple-footer-copyright">
              Open-Source Software · Licensed under GPL-3.0-or-later.
            </div>
            <div className="apple-footer-locale">
              <a
                href={withBase('/docs/')}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/docs/');
                  }
                }}
              >
                Documentation Guide ›
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
