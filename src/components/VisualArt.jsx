export function HeroDeviceVisual() {
  return (
    <div className="hero-device-stage" aria-hidden="true">
      {/* Laptop frame */}
      <div className="hero-laptop">
        <div className="hero-laptop-screen">
          <div className="daw-topbar">
            <span className="daw-dot red" />
            <span className="daw-dot yellow" />
            <span className="daw-dot green" />
            <div className="daw-transport">2 3 1 115 ♩ 4/4</div>
          </div>
          <div className="daw-grid">
            <div className="daw-cells">
              {[
                '#6c63ff', '#5e8bff', '#7b61ff',
                '#4e73df', '#8f68ff', '#5a8dee',
                '#38bdf8', '#6366f1', '#3b82f6',
              ].map((c, i) => (
                <div key={i} className="daw-cell" style={{ background: `linear-gradient(135deg, ${c}55, ${c}cc)` }}>
                  <div className="daw-cell-ring" />
                </div>
              ))}
            </div>
            <div className="daw-tracks">
              {[0, 1, 2, 3, 4].map((row) => (
                <div key={row} className="daw-track-row">
                  <div className="daw-track-blocks">
                    <span className="daw-block b1" />
                    <span className="daw-block b2" />
                    <span className="daw-block b3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-laptop-base" />
      </div>

      {/* iPad frame overlapping right */}
      <div className="hero-ipad">
        <div className="hero-ipad-screen">
          <div className="daw-topbar">
            <span className="daw-transport">Kitchen beat · 128.0</span>
          </div>
          <div className="ipad-wave-bar" />
          <div className="ipad-sequencer-grid">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className="ipad-seq-cell"
                style={{
                  backgroundColor:
                    i % 5 === 0
                      ? '#2dd4bf'
                      : i % 3 === 0
                      ? '#818cf8'
                      : i % 2 === 0
                      ? '#3b82f6'
                      : '#27272a',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LogicAppIcon({ size = 56 }) {
  return (
    <div
      className="logic-app-icon"
      style={{ width: size, height: size, borderRadius: size * 0.24 }}
      aria-hidden="true"
    >
      <div className="logic-app-icon-ring" />
      <div className="logic-app-icon-dot" />
    </div>
  );
}

export function CreatorSuiteIcons() {
  const tiles = [
    ['#a855f7', '#ec4899'],
    ['#3b82f6', '#6366f1'],
    ['#f43f5e', '#fb923c'],
    ['#06b6d4', '#3b82f6'],
    ['#f97316', '#facc15'],
    ['#22c55e', '#10b981'],
    ['#38bdf8', '#2563eb'],
    ['#e11d48', '#f43f5e'],
    ['#eab308', '#f97316'],
    ['#14b8a6', '#06b6d4'],
  ];
  return (
    <div className="creator-suite-icons" aria-hidden="true">
      {tiles.map(([a, b], i) => (
        <div
          key={i}
          className="creator-suite-tile"
          style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
        >
          <div className="creator-suite-glyph" />
        </div>
      ))}
    </div>
  );
}

export function CardArtwork({ variant = 'drums' }) {
  const palettes = {
    drums: ['#18181b', '#22c55e', '#38bdf8', '#ec4899'],
    sampler: ['#0f172a', '#0ea5e9', '#38bdf8', '#facc15'],
    synth: ['#1c1018', '#f472b6', '#ec4899', '#a855f7'],
    sequencer: ['#141418', '#6366f1', '#22d3ee', '#818cf8'],
    library: ['#18181b', '#f97316', '#ef4444', '#8b5cf6'],
    instruments: ['#111827', '#3b82f6', '#60a5fa', '#34d399'],
    effects: ['#0c1914', '#4ade80', '#22c55e', '#bef264'],
    thirdparty: ['#1a1625', '#a78bfa', '#f472b6', '#38bdf8'],
    stems: ['#16161a', '#3b82f6', '#8b5cf6', '#2dd4bf'],
    mastering: ['#0b1920', '#22d3ee', '#06b6d4', '#38bdf8'],
    chords: ['#17171c', '#818cf8', '#38bdf8', '#c084fc'],
    pitch: ['#141824', '#60a5fa', '#f472b6', '#a78bfa'],
    tempo: ['#18181b', '#f59e0b', '#fbbf24', '#38bdf8'],
    analog: ['#231214', '#fb7185', '#f97316', '#facc15'],
    flashback: ['#1b1111', '#ef4444', '#dc2626', '#f87171'],
    comping: ['#131820', '#38bdf8', '#818cf8', '#2dd4bf'],
    timepitch: ['#161420', '#a855f7', '#6366f1', '#ec4899'],
    liveloops: ['#141a24', '#3b82f6', '#2dd4bf', '#a855f7'],
    groove: ['#18181c', '#fbbf24', '#f97316', '#38bdf8'],
    mixer: ['#14161d', '#38bdf8', '#22c55e', '#eab308'],
    signalflow: ['#11161f', '#818cf8', '#38bdf8', '#2dd4bf'],
    spatial: ['#0e1525', '#0071e3', '#38bdf8', '#a855f7'],
  };

  const [bg, c1, c2, c3] = palettes[variant] || palettes.drums;

  return (
    <div
      className="card-artwork"
      style={{
        background: `radial-gradient(circle at 30% 25%, ${c1}33, transparent 60%), radial-gradient(circle at 75% 75%, ${c2}28, transparent 55%), ${bg}`,
      }}
      aria-hidden="true"
    >
      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E"
        alt=""
        style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }}
      />
      {variant === 'flashback' ? (
        <div className="art-flashback-box">
          <div className="art-flashback-circle" />
        </div>
      ) : variant === 'drums' ? (
        <div className="art-pads-grid">
          {[c1, c2, c3, '#a855f7', '#f59e0b', c1].map((col, i) => (
            <div key={i} className="art-pad" style={{ borderColor: col, boxShadow: `0 0 18px ${col}44` }} />
          ))}
        </div>
      ) : variant === 'synth' ? (
        <div className="art-synth-wrap">
          <div className="art-synth-title">Heavy Kick</div>
          <div className="art-synth-ring" style={{ borderColor: c1 }} />
        </div>
      ) : variant === 'mastering' ? (
        <div className="art-eq-wrap">
          <svg viewBox="0 0 260 120" className="art-eq-svg">
            <path
              d="M0,85 Q45,80 75,55 T150,45 T210,70 T260,50"
              fill="none"
              stroke={c1}
              strokeWidth="3"
            />
            <path
              d="M0,85 Q45,80 75,55 T150,45 T210,70 T260,50 L260,120 L0,120 Z"
              fill={`${c1}22`}
            />
          </svg>
        </div>
      ) : (
        <div className="art-bars-wrap">
          {[42, 74, 58, 88, 65, 50, 80, 62, 46].map((h, i) => (
            <span
              key={i}
              className="art-bar"
              style={{
                height: `${h}%`,
                background: `linear-gradient(180deg, ${i % 2 === 0 ? c1 : c2}, ${c3}55)`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
