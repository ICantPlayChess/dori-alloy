import { useState } from 'react';
import GlobalNav from '../components/GlobalNav';
import LocalNav from '../components/LocalNav';
import Footer from '../components/Footer';
import { withBase } from '../utils/paths';
import { KnowCarousel, CardCarousel } from '../components/Carousels';
import './DouriPage.css';

const ALLOY_SLIDES = [
  {
    title: 'Hybrid NPR & Cycles',
    caption: 'Cycles primary-ray NPR with independent indirect lighting, shared smoke volumes, and EEVEE/Cycles hybrid ray tracing.',
    tag: 'P1 · Hybrid Render Engine',
    lines: [
      'alloy-core: Blender 5.2.2 + Cycles/EEVEE hybrid',
      'scene: 1 shared BVH, per-material backend execution',
      'light: independent indirect + shared smoke volumes',
    ],
  },
  {
    title: 'UDIM PBR Layer Stack',
    caption: 'A masked PBR layer stack per texture set and tileable texture graphs streaming cooked results into Blender ImBuf datablocks.',
    tag: 'P4 · bpp-paint & bpp-matgraph',
    lines: [
      'bpp-paint: UDIM tile 1001..1004 masked PBR stack',
      'bpp-matgraph: streaming cooked ImBuf -> Principled BSDF',
      'host: bpp-egui-host borrowing VkDevice / VkQueue',
    ],
  },
  {
    title: 'VSE Finishing & FCPXML',
    caption: 'FCPXML round-trip, strip value/velocity controls, loudness and true-peak metering, and reviewed Whisper captions.',
    tag: 'P4 · bpp-vse & OTIO',
    lines: [
      '5.3 backports: VSE ripple editing + Blade 2.0',
      'interchange: OTIO + FCPXML round-trip',
      'metering: loudness, true-peak & Whisper captions',
    ],
  },
  {
    title: 'Vulkan FSR 4.1.1',
    caption: 'Optional native Vulkan upscaler via Astyyyyy/fsr4-vk extracting INT8/FP8 weights from AMD FidelityFX SDK 2.3.0.',
    tag: 'P3 · bpp-upscale',
    lines: [
      '$ cargo run -p bpp-xtask -- setup-fsr4 amd_fidelityfx_upscaler_dx12.dll',
      'verified SHA-256 -> translated DXIL to SPIR-V',
      'output: target/fsr4-vk/amd_fidelityfx_upscaler_vk.so',
    ],
  },
];

const FEATURE_CARDS = [
  {
    title: 'Paint & Materials.',
    body: 'Masked PBR layer stack per texture set and tileable texture graphs streaming cooked results into Blender Image (ImBuf) datablocks and Principled BSDF sockets.',
    techTag: 'bpp-paint · bpp-matgraph',
    lines: ['UDIM masked PBR layer stack', 'Tileable texture graphs', 'Native ImBuf & Principled BSDF'],
  },
  {
    title: 'Video Finishing.',
    body: 'Builds on Blender 5.3 VSE ripple editing and Blade 2.0 with FCPXML round-trip, strip value/velocity controls, loudness metering, and reviewed Whisper captions.',
    techTag: 'bpp-vse · OTIO · FCPXML',
    lines: ['VSE ripple editing & Blade 2.0', 'FCPXML & OTIO interchange', 'True-peak metering & Whisper'],
  },
  {
    title: 'Hybrid Rendering.',
    body: 'Cycles primary-ray NPR with independent indirect lighting and shared smoke, EEVEE/Cycles hybrid ray tracing, HZB/Vulkan ray-query, and HIP temporal prefilter before OIDN.',
    techTag: 'EEVEE + Cycles Hybrid',
    lines: ['Cycles primary-ray NPR', 'HZB / Vulkan ray-query & BVH', 'HIP temporal prefilter -> OIDN'],
  },
  {
    title: 'Sound & Dōri Round-Trip.',
    body: 'Steam Audio HRTF and occlusion, role-tagged clips and speakers, and a timecode-accurate Dōri round-trip with burned proxy, BWF stems, and live transport.',
    techTag: 'bpp-audio · bpp-bridge',
    lines: ['Steam Audio HRTF & occlusion', 'Role-tagged clips & speakers', 'BWF stems + Dōri live transport'],
  },
];

const ALLOY_TABS = [
  {
    id: 'hybrid',
    label: 'Hybrid NPR & Cycles',
    caption: 'Cycles primary-ray NPR with independent indirect lighting, shared smoke volumes, and EEVEE/Cycles hybrid ray tracing.',
    badge: 'P1 · Hybrid Render',
    terminal: [
      'alloy-core: Blender 5.2.2 + Cycles/EEVEE hybrid',
      'scene: 1 shared BVH, per-material backend execution',
      'light: independent indirect + shared smoke volumes',
    ],
  },
  {
    id: 'ffi',
    label: 'bpp-ffi & Vulkan Host',
    caption: 'bpp-egui-host borrows Blender’s active Vulkan VkDevice and VkQueue while Blender retains frame submission and presentation.',
    badge: 'P2/P3 · bpp-ffi & bpp-egui-host',
    terminal: [
      '$ cargo run -p bpp-xtask -- headers',
      'bpp-ffi: RNA / Depsgraph boundary synchronized',
      'bpp-egui-host: mounted on active VkDevice / VkQueue',
    ],
  },
  {
    id: 'fsr',
    label: 'Vulkan FSR 4.1.1',
    caption: 'Optional native Vulkan upscaler via Astyyyyy/fsr4-vk extracting INT8/FP8 weights from AMD FidelityFX SDK 2.3.0.',
    badge: 'P3 · bpp-upscale',
    terminal: [
      '$ cargo run -p bpp-xtask -- setup-fsr4 amd_fidelityfx_upscaler_dx12.dll',
      'verified SHA-256 -> translated DXIL to SPIR-V',
      'output: target/fsr4-vk/amd_fidelityfx_upscaler_vk.so',
    ],
  },
  {
    id: 'bridge',
    label: 'Dōri Timecode Bridge',
    caption: 'Hand a cut from Blender VSE to Dōri without losing timecode — featuring FCPXML round-trip, BWF stems, and live transport.',
    badge: 'P4 · bpp-vse & bpp-bridge',
    terminal: [
      'bpp-vse: FCPXML + OTIO + Whisper reviewed captions',
      'bpp-audio: Steam Audio HRTF + occlusion speakers',
      'bpp-bridge: Dōri live transport + BWF stems @ 24fps',
    ],
  },
];

const ALLOY_FAQ = [
  {
    q: 'What is Alloy?',
    a: 'Alloy (NaMgAl-Studio/Alloy) is a Blender 5.2.2 fork for painting, stylized rendering, and finishing a shot in the same project while preserving .blend files, native editors, and the C++ core.',
  },
  {
    q: 'Does Alloy replace Blender’s native UI?',
    a: 'No. The Viewport, Outliner, Properties, Node Editors, and scripts/startup/bl_ui/ stay in place. egui is used only for new paint, material-graph, VSE finishing, and font regions hosted on Blender’s active Vulkan VkDevice.',
  },
  {
    q: 'What are the toolchain requirements for Alloy?',
    a: 'Rust workspace checks require Rust/Cargo 1.95+ and a C++20 toolchain for the cxx bridge. Full native/FSR builds also require Git, CMake 3.22.1+, llvm-objdump, Python 3.10+, and Vulkan development headers on Linux.',
  },
  {
    q: 'How do I set up optional FSR 4.1.1 upscaling?',
    a: 'Download amd_fidelityfx_upscaler_dx12.dll (4.1.1.2740) from AMD FidelityFX SDK 2.3.0 and run `cargo run -p bpp-xtask -- setup-fsr4 "/path/to/amd_fidelityfx_upscaler_dx12.dll"`. The DLL is read purely as data and is never distributed with Alloy.',
  },
  {
    q: 'What license does Alloy use?',
    a: 'The Rust workspace is licensed under GPL-3.0-or-later, while inherited Blender files retain their per-file licenses (generally GPL-2.0-or-later).',
  },
];

export default function AlloyPage({ onNavigate }) {
  const [activeAlloyTab, setActiveAlloyTab] = useState(ALLOY_TABS[0].id);
  const [openFaqs, setOpenFaqs] = useState({});

  const currentAlloy = ALLOY_TABS.find((t) => t.id === activeAlloyTab) || ALLOY_TABS[0];
  const toggleFaq = (q) => setOpenFaqs((prev) => ({ ...prev, [q]: !prev[q] }));

  return (
    <div className="dp-page" data-brand="alloy">
      <GlobalNav activeRoute="/alloy/" onNavigate={onNavigate} />
      <LocalNav
        title="Alloy"
        links={[
          { label: 'Overview', href: '#overview' },
          { label: 'Features', href: '#features' },
          { label: 'Architecture', href: '#architecture' },
          { label: 'Docs', href: '/docs/', route: '/docs/' },
        ]}
        ctaLabel="GitHub"
        ctaHref="https://github.com/NaMgAl-Studio/Alloy"
        onNavigate={onNavigate}
      />

      <main aria-label="Alloy">
        {/* 1. Hero */}
        <section id="overview" className="dp-hero" aria-label="Alloy Hero">
          <div className="container-content dp-hero-inner">
            <div className="dp-dev-notice" role="status">
              <span className="dp-dev-notice-dot" aria-hidden="true" />
              <span>
                <strong>Development in progress:</strong> Alloy isn&apos;t ready to be usable yet.
              </span>
            </div>
            <div className="dp-alloy-viewport" style={{ width: '100%', maxWidth: 980, marginBottom: 32 }}>
              <div className="dp-alloy-viewport-bar">
                <span className="dp-tech-dots"><i /><i /><i /></span>
                <span className="dp-alloy-badge">Blender 5.2.2 Core · extern/bpp_rust</span>
                <span className="dp-alloy-repo">NaMgAl-Studio/Alloy</span>
              </div>
              <div className="dp-alloy-viewport-body">
                <div className="dp-alloy-term-line">
                  <span className="dp-tech-prompt">$</span>
                  <span>cd extern/bpp_rust &amp;&amp; cargo check --workspace</span>
                </div>
                <div className="dp-alloy-term-line">
                  <span className="dp-tech-prompt">›</span>
                  <span>bpp-ffi · bpp-egui-host (VkDevice / VkQueue) · bpp-upscale (fsr4-vk)</span>
                </div>
                <div className="dp-alloy-term-line">
                  <span className="dp-tech-prompt">›</span>
                  <span>bpp-paint · bpp-matgraph · bpp-vse · bpp-fonts · bpp-audio · bpp-bridge</span>
                </div>
              </div>
            </div>

            <h1 className="dp-hero-eyebrow">Alloy</h1>
            <h2 className="dp-hero-headline">Shot finishing, unified.</h2>
            <p className="dp-hero-lead">
              A Blender fork for painting, stylized rendering, and finishing a shot in the same
              project. Alloy keeps <code>.blend</code> files, native editors, and the C++ core
              while adding Rust-powered studio tools.
            </p>
          </div>
        </section>

        {/* 2. Get to know Alloy (#1d1d1f Carousel) */}
        <section id="features" className="dp-know-section">
          <div className="container-content">
            <header className="dp-know-header">
              <h2 className="dp-section-title">Get to know Alloy.</h2>
            </header>
            <KnowCarousel slides={ALLOY_SLIDES} variant="tech" />
          </div>
        </section>

        {/* 3. Studio Capabilities Carousel */}
        <section className="dp-feature-section dp-feature-top-pad">
          <div className="container-content">
            <div className="dp-section-intro">
              <h2 className="dp-eyebrow">What We’re Building</h2>
              <p className="dp-big-headline">Built on Blender 5.2.2.</p>
              <p className="dp-intro-body">
                Extending stock Blender with <strong>UDIM PBR layer stacks</strong>, Cycles
                primary-ray NPR, FCPXML finishing, Steam Audio HRTF, and{' '}
                <strong>timecode-accurate audio hand-off</strong>.
              </p>
            </div>
          </div>
          <CardCarousel cards={FEATURE_CARDS} />
        </section>

        {/* 4. Interactive P1-P5 Architecture & Viewport Preview */}
        <section id="architecture" className="dp-alloy-section">
          <div className="container-content dp-alloy-inner">
            <div className="dp-section-intro dp-alloy-intro">
              <h2 className="dp-eyebrow">Workspace Architecture &amp; P1–P5 Roadmap</h2>
              <p className="dp-big-headline">Rust crates, native core.</p>
              <p className="dp-intro-body">
                <code>bpp-egui-host</code> mounts studio-tool regions into Blender’s active Vulkan{' '}
                <code>VkDevice</code> and <code>VkQueue</code> without replacing native panels or
                owning Blender datablocks.
              </p>
            </div>

            <div className="dp-alloy-viewport">
              <div className="dp-alloy-viewport-bar">
                <span className="dp-tech-dots"><i /><i /><i /></span>
                <span className="dp-alloy-badge">{currentAlloy.badge}</span>
                <span className="dp-alloy-repo">NaMgAl-Studio/Alloy</span>
              </div>
              <div className="dp-alloy-viewport-body">
                {currentAlloy.terminal.map((line, i) => (
                  <div key={i} className="dp-alloy-term-line">
                    <span className="dp-tech-prompt">$</span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="dp-session-tabs" role="tablist" aria-label="Alloy architecture">
              {ALLOY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeAlloyTab === tab.id}
                  className={`dp-session-tab ${activeAlloyTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveAlloyTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <p className="dp-session-caption">{currentAlloy.caption}</p>

            <div className="dp-roadmap-grid">
              {[
                { stage: 'P1', title: 'Hybrid NPR & Volumetrics', desc: 'One scene/render, per-material EEVEE/Cycles execution, shared visibility and smoke.' },
                { stage: 'P2', title: 'FFI & Depsgraph', desc: 'Host-data ownership, handles and Depsgraph integration via bpp-ffi.' },
                { stage: 'P3', title: 'Vulkan Host & FSR 4.1.1', desc: 'Production render integration, bpp-upscale (fsr4-vk) and bpp-egui-host.' },
                { stage: 'P4', title: 'Studio Tools & Bridge', desc: 'bpp-paint, bpp-matgraph, bpp-vse, bpp-fonts, bpp-audio and bpp-bridge.' },
                { stage: 'P5', title: 'Packaging & Acceptance', desc: 'Cross-platform packaging and device acceptance across Linux, Windows and macOS.' },
              ].map((item) => (
                <article key={item.stage} className="dp-roadmap-card">
                  <span className="dp-roadmap-stage">{item.stage}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Build Specs */}
        <section className="dp-ecosystem-section">
          <div className="container-content">
            <h2 className="dp-section-title">Build &amp; Platform Specs</h2>
            <div className="dp-ecosystem-grid">
              <div className="dp-eco-card">
                <h3>Rust Workspace</h3>
                <p>Rust/Cargo 1.95+ and C++20 toolchain for the cxx bridge under extern/bpp_rust.</p>
                <a href="https://github.com/NaMgAl-Studio/Alloy" target="_blank" rel="noreferrer" className="link-blue">
                  View Repository ›
                </a>
              </div>
              <div className="dp-eco-card">
                <h3>Optional FSR 4.1.1</h3>
                <p>fsr4-vk translates DXIL shaders from AMD FidelityFX SDK 2.3.0 to SPIR-V into target/fsr4-vk/.</p>
                <a href="https://github.com/NaMgAl-Studio/Alloy/blob/main/docs/ROADMAP.md" target="_blank" rel="noreferrer" className="link-blue">
                  Alloy Roadmap ›
                </a>
              </div>
              <div className="dp-eco-card">
                <h3>Documentation</h3>
                <p>Prerequisites, bpp-ffi header generation, FSR 4.1.1 setup, and Vulkan requirements.</p>
                <a
                  href={withBase('/docs/')}
                  className="link-blue"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/docs/');
                  }}
                >
                  Open Documentation ›
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Alloy FAQ */}
        <section id="faq" className="dp-faq-section">
          <div className="container-content">
            <h2 className="dp-section-title">Questions? Answers.</h2>
            <div className="dp-faq-list">
              {ALLOY_FAQ.map((item) => {
                const isOpen = !!openFaqs[item.q];
                return (
                  <div key={item.q} className={`dp-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <h3>
                      <button
                        type="button"
                        className="dp-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(item.q)}
                      >
                        <span>{item.q}</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="dp-faq-chevron" aria-hidden="true">
                          <polyline points={isOpen ? '3,10 8,5 13,10' : '3,6 8,11 13,6'} />
                        </svg>
                      </button>
                    </h3>
                    <div className="dp-faq-answer">{item.a}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
