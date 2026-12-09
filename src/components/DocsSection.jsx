import { useState, useEffect } from 'react';
import './DocsSection.css';

const DOC_GROUPS = [
  {
    title: 'Dōri (triadwoozie/douri)',
    items: [
      { id: 'prerequisites', label: 'Prerequisites' },
      { id: 'douri-install', label: 'Building Dōri from Source' },
      { id: 'douri-workflows', label: 'Tracks, Piano Roll & Mixer' },
      { id: 'douri-config', label: 'Audio Backends & Sound Libraries' },
      { id: 'douri-crates', label: 'Crate Architecture' },
      { id: 'credits', label: 'Credits & Licenses' },
    ],
  },
  {
    title: 'Alloy (blender-plus-plus)',
    items: [
      { id: 'alloy-install', label: 'Building Alloy (Blender++)' },
      { id: 'alloy-roadmap', label: 'P1–P5 Architecture & Roadmap' },
      { id: 'alloy-fsr4', label: 'Optional FSR 4.1.1 Setup' },
      { id: 'troubleshooting', label: 'Vulkan & Troubleshooting' },
    ],
  },
];

const FLAT_DOCS = DOC_GROUPS.flatMap((g) => g.items);

const TOC_MAP = {
  prerequisites: [
    { id: 'prerequisites', label: 'Prerequisites' },
    { id: 'os-packages', label: 'OS Audio & Vulkan Packages' },
    { id: 'alloy-toolchain', label: 'Alloy Toolchain' },
  ],
  'douri-install': [
    { id: 'douri-install', label: 'Building Dōri from Source' },
    { id: 'clone-run', label: 'Clone & Run Release' },
    { id: 'linux-desktop', label: 'Desktop Integration & Checks' },
  ],
  'alloy-install': [
    { id: 'alloy-install', label: 'Building Alloy (Blender++)' },
    { id: 'rust-checks', label: 'Rust Workspace Checks' },
    { id: 'ffi-headers', label: 'Regenerating bpp-ffi Headers' },
  ],
  'douri-workflows': [
    { id: 'douri-workflows', label: 'Tracks, Piano Roll & Mixer' },
    { id: 'tracks-mixer', label: 'Tracks Area & Inspector' },
    { id: 'piano-roll-view', label: 'Piano Roll & Live Meters' },
  ],
  'douri-config': [
    { id: 'douri-config', label: 'Audio Backends & Sound Libraries' },
    { id: 'soundfonts', label: 'SoundFonts, EXS & SFZ' },
    { id: 'mcp-server', label: 'Built-In MCP Server' },
  ],
  'douri-crates': [
    { id: 'douri-crates', label: 'Crate Architecture' },
  ],
  'alloy-roadmap': [
    { id: 'alloy-roadmap', label: 'P1–P5 Architecture & Roadmap' },
    { id: 'p1-p5-table', label: 'Workspace Alignment' },
  ],
  'alloy-fsr4': [
    { id: 'alloy-fsr4', label: 'Optional FSR 4.1.1 Setup' },
    { id: 'fsr-command', label: 'setup-fsr4 Command' },
  ],
  troubleshooting: [
    { id: 'troubleshooting', label: 'Troubleshooting' },
    { id: 'audio-xruns', label: 'PipeWire / ASIO Latency' },
    { id: 'vulkan-device', label: 'Vulkan Device Requirements' },
  ],
  credits: [
    { id: 'credits', label: 'Credits & Licenses' },
  ],
};

function CodeBlock({ code, lang = 'bash' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const ta = document.createElement('textarea');
        ta.value = code;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="doc-code-wrap">
      <div className="doc-code-header">
        <span className="doc-code-lang">{lang}</span>
        <button type="button" className={`doc-copy-btn ${copied ? 'is-copied' : ''}`} onClick={handleCopy}>
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <pre className="doc-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function OsCommandTabs() {
  const [osTab, setOsTab] = useState('ubuntu');
  const tabs = {
    ubuntu: {
      label: 'Debian / Ubuntu',
      code: 'sudo apt-get update && sudo apt-get install -y pkg-config libasound2-dev libxkbcommon-dev libwayland-dev',
    },
    fedora: {
      label: 'Fedora / RHEL',
      code: 'sudo dnf install -y pkgconf-pkg-config alsa-lib-devel libxkbcommon-devel wayland-devel',
    },
    arch: {
      label: 'Arch Linux',
      code: 'sudo pacman -S --needed pkgconf alsa-lib libxkbcommon wayland',
    },
    winmac: {
      label: 'Windows / macOS',
      code: '# Windows: native ASIO / WASAPI (MSVC + Rust)\n# macOS: native CoreAudio (Xcode CLT + Rust)\nrustup update stable',
    },
  };

  return (
    <div className="doc-os-tabs">
      <div className="doc-os-tab-bar" role="tablist" aria-label="Operating System">
        {Object.entries(tabs).map(([key, item]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={osTab === key}
            className={`doc-os-tab ${osTab === key ? 'is-active' : ''}`}
            onClick={() => setOsTab(key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <CodeBlock lang="bash" code={tabs[osTab].code} />
    </div>
  );
}

export default function DocsSection({ onNavigate, initialDocId }) {
  const [activeDoc, setActiveDoc] = useState(initialDocId || 'prerequisites');
  const [openGroups, setOpenGroups] = useState({
    'Dōri (triadwoozie/douri)': true,
    'Alloy (blender-plus-plus)': true,
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    if (initialDocId) {
      setActiveDoc(initialDocId);
    }
  }, [initialDocId]);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sidebarOpen]);

  const currentIdx = FLAT_DOCS.findIndex((d) => d.id === activeDoc);
  const prevDoc = currentIdx > 0 ? FLAT_DOCS[currentIdx - 1] : null;
  const nextDoc = currentIdx < FLAT_DOCS.length - 1 ? FLAT_DOCS[currentIdx + 1] : null;
  const tocItems = TOC_MAP[activeDoc] || [];

  const toggleGroup = (title) => {
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const selectDoc = (id) => {
    setActiveDoc(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="docs-shell">
      {/* Top VuePress-style Navbar */}
      <header className="docs-topbar">
        <div className="docs-topbar-left">
          <button
            type="button"
            className="docs-mobile-toggle"
            aria-label="Toggle documentation sidebar"
            onClick={() => setSidebarOpen((v) => !v)}
          >
            ☰
          </button>
          <a
            href="/"
            className="docs-brand"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
          >
            Dōri &amp; Alloy Install Guide
          </a>
        </div>

        <div className="docs-topbar-right">
          <input
            type="search"
            className="docs-search-input"
            placeholder="Search guide..."
            aria-label="Search documentation"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
          />
          <nav className="docs-top-links" aria-label="Guide links">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/');
                }
              }}
            >
              Dōri
            </a>
            <a
              href="/alloy/"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/alloy/');
                }
              }}
            >
              Alloy
            </a>
            <a href="https://github.com/triadwoozie/douri" target="_blank" rel="noreferrer">
              Dōri GitHub ↗
            </a>
            <a href="https://github.com/NaMgAl-Studio/blender-plus-plus" target="_blank" rel="noreferrer">
              Alloy GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <div className="docs-layout">
        {/* Left Collapsible Sidebar (#f6f8fa) */}
        <aside className={`docs-sidebar ${sidebarOpen ? 'is-open' : ''}`} aria-label="Guide navigation">
          <ul className="docs-sidebar-groups">
            {DOC_GROUPS.map((group) => {
              const isOpen = !!openGroups[group.title];
              const filteredItems = group.items.filter((item) =>
                item.label.toLowerCase().includes(filterText.toLowerCase())
              );
              if (filterText && filteredItems.length === 0) return null;

              return (
                <li key={group.title} className="docs-sidebar-group">
                  <button
                    type="button"
                    className="docs-group-btn"
                    aria-expanded={isOpen}
                    onClick={() => toggleGroup(group.title)}
                  >
                    <span>{group.title}</span>
                    <span className={`docs-arrow ${isOpen ? 'down' : 'right'}`} aria-hidden="true">
                      ▸
                    </span>
                  </button>
                  {(isOpen || filterText) && (
                    <ul className="docs-group-links">
                      {filteredItems.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            className={`docs-nav-item ${activeDoc === item.id ? 'is-active' : ''}`}
                            onClick={() => selectDoc(item.id)}
                          >
                            {item.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Center Article */}
        <main className="docs-content">
          {activeDoc === 'prerequisites' && (
            <article className="doc-article">
              <h1 id="prerequisites">
                <a href="#prerequisites" className="header-anchor">#</a> Prerequisites
              </h1>
              <p>
                Before building <strong>Dōri</strong> (<code>triadwoozie/douri</code>) or{' '}
                <strong>Alloy</strong> (<code>NaMgAl-Studio/blender-plus-plus</code>), confirm your
                system has the required audio headers, Rust toolchain, and Vulkan support.
              </p>

              <div className="doc-callout warning">
                <p className="doc-callout-title">WARNING</p>
                <p>
                  Dōri is alpha software (<code>v0.1.0-alpha.10</code>). Always keep backups of your{' '}
                  <code>.douri</code> projects while the format evolves.
                </p>
              </div>

              <h2 id="os-packages">
                <a href="#os-packages" className="header-anchor">#</a> OS Audio &amp; Vulkan Packages
              </h2>
              <p>Select your operating system to install Dōri’s system dependencies:</p>
              <OsCommandTabs />

              <h2 id="alloy-toolchain">
                <a href="#alloy-toolchain" className="header-anchor">#</a> Alloy Toolchain
              </h2>
              <ul>
                <li><strong>Rust / Cargo 1.95+</strong> and a <strong>C++20 toolchain</strong> for the <code>cxx</code> bridge.</li>
                <li><strong>Git</strong>, <strong>CMake 3.22.1+</strong>, <code>llvm-objdump</code>, and <strong>Python 3.10+</strong> (3.14+ for built-in Zstandard or install <code>zstandard</code>).</li>
                <li>Vulkan development files on Linux; Visual Studio developer shell on Windows.</li>
              </ul>

              <div className="doc-callout tip">
                <p className="doc-callout-title">TIP</p>
                <p>
                  Alloy’s Rust workspace checks do not require building the full Blender application
                  or downloading either vendor SDK.
                </p>
              </div>
            </article>
          )}

          {activeDoc === 'douri-install' && (
            <article className="doc-article">
              <h1 id="douri-install">
                <a href="#douri-install" className="header-anchor">#</a> Building Dōri from Source
              </h1>
              <h2 id="clone-run">
                <a href="#clone-run" className="header-anchor">#</a> Clone &amp; Run Release
              </h2>
              <CodeBlock
                lang="bash"
                code={`git clone https://github.com/triadwoozie/douri.git
cd douri

# Run Dōri in release mode
cargo run --release --bin douri

# Open a project or audio file directly
cargo run --release --bin douri -- my_project.douri`}
              />
              <h2 id="linux-desktop">
                <a href="#linux-desktop" className="header-anchor">#</a> Desktop Integration &amp; Checks
              </h2>
              <CodeBlock
                lang="bash"
                code={`cargo build --release --bin douri
./dist/linux/install.sh          # install to ~/.local (--uninstall to remove)
cargo xtask check                # fmt, clippy, workspace tests, and rt-check`}
              />
              <div className="doc-callout tip">
                <p className="doc-callout-title">REAL-TIME CHECK</p>
                <p>
                  <code>cargo xtask check</code> runs <code>rt-check</code> to verify the audio
                  engine path stays strictly allocation-free (<code>#![forbid(alloc)]</code>).
                </p>
              </div>
            </article>
          )}

          {activeDoc === 'alloy-install' && (
            <article className="doc-article">
              <h1 id="alloy-install">
                <a href="#alloy-install" className="header-anchor">#</a> Building Alloy (Blender++)
              </h1>
              <h2 id="rust-checks">
                <a href="#rust-checks" className="header-anchor">#</a> Rust Workspace Checks
              </h2>
              <CodeBlock
                lang="sh"
                code={`git clone https://github.com/NaMgAl-Studio/blender-plus-plus.git
cd blender-plus-plus/extern/bpp_rust
cargo check --workspace
cargo test --workspace
cargo fmt --all -- --check`}
              />
              <h2 id="ffi-headers">
                <a href="#ffi-headers" className="header-anchor">#</a> Regenerating bpp-ffi Headers
              </h2>
              <CodeBlock lang="sh" code={`cargo run -p bpp-xtask -- headers`} />
              <div className="doc-callout danger">
                <p className="doc-callout-title">DANGER</p>
                <p>
                  Do not modify generated <code>bpp-ffi</code> C headers by hand; always regenerate
                  them via <code>bpp-xtask</code> so RNA/Depsgraph ABI boundaries stay synchronized.
                </p>
              </div>
            </article>
          )}

          {activeDoc === 'douri-workflows' && (
            <article className="doc-article">
              <h1 id="douri-workflows">
                <a href="#douri-workflows" className="header-anchor">#</a> Tracks, Piano Roll &amp; Mixer
              </h1>
              <h2 id="tracks-mixer">
                <a href="#tracks-mixer" className="header-anchor">#</a> Tracks Area &amp; Inspector
              </h2>
              <p>
                Dōri organizes Audio, Instrument, Drummer, Pattern, Aux, VCA, Folder, and External
                MIDI tracks alongside the Library, Track Inspector, and 64-bit Mixer:
              </p>
              <figure className="doc-figure">
                <img
                  src="/media/douri/tracks-and-mixer.webp"
                  alt="Dōri Tracks area with MIDI and audio regions, Library, Inspector and Mixer"
                />
                <figcaption>Tracks area with MIDI and audio regions, Library, Inspector and Mixer</figcaption>
              </figure>

              <h2 id="piano-roll-view">
                <a href="#piano-roll-view" className="header-anchor">#</a> Piano Roll &amp; Live Meters
              </h2>
              <figure className="doc-figure">
                <img
                  src="/media/douri/piano-roll.webp"
                  alt="Piano Roll editing with Time Quantize, Scale Quantize and velocity lane"
                />
                <figcaption>Piano Roll editing with Time Quantize, Scale Quantize and velocity lane</figcaption>
              </figure>
              <figure className="doc-figure">
                <img
                  src="/media/douri/playback.webp"
                  alt="Playback with live channel meters in the Mixer"
                />
                <figcaption>Playback with live channel meters in the Mixer</figcaption>
              </figure>
            </article>
          )}

          {activeDoc === 'douri-config' && (
            <article className="doc-article">
              <h1 id="douri-config">
                <a href="#douri-config" className="header-anchor">#</a> Audio Backends &amp; Sound Libraries
              </h1>
              <h2 id="soundfonts">
                <a href="#soundfonts" className="header-anchor">#</a> SoundFonts, EXS &amp; SFZ
              </h2>
              <ul>
                <li><strong>SoundFonts (<code>.sf2</code>):</strong> Drop <code>.sf2</code> files into <code>~/.local/share/soundfonts/</code> or load via <strong>Inspector &gt; SoundFont &gt; Load SoundFont…</strong>.</li>
                <li><strong>EXS &amp; SFZ:</strong> Select <strong>Sampler</strong> in the track Inspector and choose <strong>Load SFZ Instrument…</strong> or <strong>Load EXS Instrument…</strong>.</li>
                <li><strong>Impulse Responses:</strong> Open <strong>Convolution Reverb</strong> and load <code>.wav</code>, <code>.aiff</code>, or <code>.flac</code> IR files.</li>
              </ul>
              <h2 id="mcp-server">
                <a href="#mcp-server" className="header-anchor">#</a> Built-In MCP Server
              </h2>
              <p>
                Dōri exposes a built-in MCP server on <code>127.0.0.1:38420</code> (or{' '}
                <code>--mcp-stdio</code>) with transport, mixer, spatial, stem-splitter, and
                modulation tools.
              </p>
            </article>
          )}

          {activeDoc === 'douri-crates' && (
            <article className="doc-article">
              <h1 id="douri-crates">
                <a href="#douri-crates" className="header-anchor">#</a> Crate Architecture
              </h1>
              <figure className="doc-figure">
                <img src="/media/douri/status.svg" alt="Dōri status chart" />
                <figcaption>Source-counted menu entries (241/346) and roadmap items (21/34)</figcaption>
              </figure>
              <table className="doc-table">
                <thead>
                  <tr><th>Crate</th><th>Purpose</th></tr>
                </thead>
                <tbody>
                  <tr><td><code>crates/prowave-engine</code></td><td>Lock-free audio engine, 64-bit mixer, offline bounce, EBU R128, synths, DSP, <code>cpal</code></td></tr>
                  <tr><td><code>crates/prowave-app</code></td><td><code>egui</code> UI, Piano Roll, Mixer, MultiMeter, Stem Splitter, MCP server</td></tr>
                  <tr><td><code>crates/prowave-project</code></td><td><code>.douri</code> zip project serializer</td></tr>
                  <tr><td><code>crates/prowave-plugin-host</code></td><td>In-process &amp; out-of-process CLAP, VST3, LADSPA, and AU hosting</td></tr>
                  <tr><td><code>crates/prowave-logicx-import</code> / <code>garageband-import</code></td><td><code>.logicx</code> and <code>.band</code> bundle importers</td></tr>
                </tbody>
              </table>
            </article>
          )}

          {activeDoc === 'alloy-roadmap' && (
            <article className="doc-article">
              <h1 id="alloy-roadmap">
                <a href="#alloy-roadmap" className="header-anchor">#</a> P1–P5 Architecture &amp; Roadmap
              </h1>
              <h2 id="p1-p5-table">
                <a href="#p1-p5-table" className="header-anchor">#</a> Workspace Alignment
              </h2>
              <table className="doc-table">
                <thead>
                  <tr><th>Stage</th><th>Scope</th><th>Rust Crate Alignment</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>P1</strong></td><td>Hybrid NPR &amp; volumetric rendering architecture</td><td>Core Blender / Cycles / EEVEE</td></tr>
                  <tr><td><strong>P2</strong></td><td>Host-data ownership &amp; Depsgraph integration</td><td><code>bpp-ffi</code></td></tr>
                  <tr><td><strong>P3</strong></td><td>Production render integration &amp; shared Vulkan host</td><td><code>bpp-upscale</code>, <code>bpp-egui-host</code></td></tr>
                  <tr><td><strong>P4</strong></td><td>Studio tools &amp; Dōri interchange</td><td><code>bpp-paint</code>, <code>bpp-matgraph</code>, <code>bpp-vse</code>, <code>bpp-fonts</code>, <code>bpp-audio</code>, <code>bpp-bridge</code></td></tr>
                  <tr><td><strong>P5</strong></td><td>Cross-platform packaging &amp; acceptance</td><td>Linux, Windows &amp; macOS releases</td></tr>
                </tbody>
              </table>
            </article>
          )}

          {activeDoc === 'alloy-fsr4' && (
            <article className="doc-article">
              <h1 id="alloy-fsr4">
                <a href="#alloy-fsr4" className="header-anchor">#</a> Optional FSR 4.1.1 Setup
              </h1>
              <p>
                Download <code>amd_fidelityfx_upscaler_dx12.dll</code> (4.1.1.2740) from AMD
                FidelityFX SDK 2.3.0 under <code>Samples/Upscalers/FidelityFX_FSR/dx12/x64/Release/</code>.
              </p>
              <h2 id="fsr-command">
                <a href="#fsr-command" className="header-anchor">#</a> setup-fsr4 Command
              </h2>
              <CodeBlock
                lang="sh"
                code={`cd extern/bpp_rust
cargo run -p bpp-xtask -- setup-fsr4 "/path/to/amd_fidelityfx_upscaler_dx12.dll"`}
              />
              <div className="doc-callout danger">
                <p className="doc-callout-title">DLL HANDLING</p>
                <p>
                  The DX12 DLL is read strictly as data to extract weights and translate DXIL to
                  SPIR-V. Neither the DLL nor generated provider binaries are distributed with Alloy.
                </p>
              </div>
            </article>
          )}

          {activeDoc === 'troubleshooting' && (
            <article className="doc-article">
              <h1 id="troubleshooting">
                <a href="#troubleshooting" className="header-anchor">#</a> Troubleshooting
              </h1>
              <h2 id="audio-xruns">
                <a href="#audio-xruns" className="header-anchor">#</a> PipeWire / ASIO Latency
              </h2>
              <p>
                Use Dōri’s built-in PipeWire quantum diagnostics and loopback latency calibrator to
                measure round-trip latency and eliminate buffer xruns.
              </p>
              <h2 id="vulkan-device">
                <a href="#vulkan-device" className="header-anchor">#</a> Vulkan Device Requirements
              </h2>
              <p>
                Alloy’s planned viewport adapter requires descriptor buffers, buffer device address,
                and <code>synchronization2</code> enabled on Blender’s Vulkan device (plus{' '}
                <code>float8</code> and cooperative matrices for FP8 FSR 4.1.1).
              </p>
            </article>
          )}

          {activeDoc === 'credits' && (
            <article className="doc-article">
              <h1 id="credits">
                <a href="#credits" className="header-anchor">#</a> Credits &amp; Licenses
              </h1>
              <p>
                <strong>Dōri</strong> is licensed under <strong>GPL-3.0-or-later</strong>.{' '}
                <strong>Alloy</strong>’s Rust workspace is <strong>GPL-3.0-or-later</strong> while
                inherited Blender files retain their per-file GPL-2.0-or-later licenses.
              </p>
            </article>
          )}

          {/* Bottom Prev / Next Page Navigation */}
          <nav className="doc-pager" aria-label="Documentation pagination">
            <div className="doc-pager-prev">
              {prevDoc && (
                <button type="button" onClick={() => selectDoc(prevDoc.id)}>
                  ← {prevDoc.label}
                </button>
              )}
            </div>
            <div className="doc-pager-next">
              {nextDoc && (
                <button type="button" onClick={() => selectDoc(nextDoc.id)}>
                  {nextDoc.label} →
                </button>
              )}
            </div>
          </nav>
        </main>

        {/* Right-Side On-Page Table of Contents (Dortania / VuePress style) */}
        <aside className="docs-toc" aria-label="On this page">
          <div className="docs-toc-title">On This Page</div>
          <ul>
            {tocItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    const target = document.getElementById(item.id);
                    if (target) {
                      e.preventDefault();
                      target.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
