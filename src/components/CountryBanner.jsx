import { useState } from 'react';
import './CountryBanner.css';

export default function CountryBanner({ onNavigate }) {
  const [dismissed, setDismissed] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selected, setSelected] = useState('India');

  if (dismissed) return null;

  const handleContinue = () => {
    if (selected === 'India') {
      onNavigate('/in/logic-pro/');
    } else {
      setDismissed(true);
    }
  };

  return (
    <aside className="country-banner" aria-label="Choose country or region">
      <div className="country-banner-inner">
        <span className="country-banner-text">
          Choose another country or region to see content specific to your location and shop online.
        </span>
        <div className="country-banner-controls">
          <div className="country-select-wrap">
            <button
              type="button"
              className={`country-select-btn ${dropdownOpen ? 'is-open' : ''}`}
              aria-label={selected}
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              onClick={() => setDropdownOpen((v) => !v)}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <polyline points="2,6.5 4.8,9.2 10,3" />
              </svg>
              <span className="country-select-label">{selected}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <polyline points={dropdownOpen ? '2,8 6,4 10,8' : '2,4 6,8 10,4'} />
              </svg>
            </button>
            {dropdownOpen && (
              <ul className="country-dropdown" role="listbox" aria-label="Country or region">
                <li>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected === 'India'}
                    className={`country-option ${selected === 'India' ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelected('India');
                      setDropdownOpen(false);
                    }}
                  >
                    <span className="country-option-check">
                      {selected === 'India' ? '✓' : ''}
                    </span>
                    <span>India</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected === 'Other country or region'}
                    className={`country-option ${
                      selected === 'Other country or region' ? 'is-selected' : ''
                    }`}
                    onClick={() => {
                      setSelected('Other country or region');
                      setDropdownOpen(false);
                    }}
                  >
                    <span className="country-option-check">
                      {selected === 'Other country or region' ? '✓' : ''}
                    </span>
                    <span>Other country or region</span>
                  </button>
                </li>
              </ul>
            )}
          </div>
          <button type="button" className="country-continue-btn" onClick={handleContinue}>
            Continue
          </button>
        </div>
        <button
          type="button"
          className="country-close-btn"
          aria-label="Close country selector"
          onClick={() => setDismissed(true)}
        >
          ✕
        </button>
      </div>
    </aside>
  );
}
