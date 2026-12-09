import { useState, useEffect } from 'react';
import GlobalNav from '../components/GlobalNav';
import LocalNav from '../components/LocalNav';
import Footer from '../components/Footer';
import { TechnicalFrame, KnowCarousel, CardCarousel } from '../components/Carousels';
import './DouriPage.css';

const KNOW_SLIDES = [
  {
    title: 'Tracks & Mixer',
    caption: 'A musical playground for beats, songwriting, recording, and remixing — built in pure Rust.',
    src: '/media/douri/tracks-and-mixer.webp',
    alt: 'Dōri: Tracks area with MIDI and audio regions, the Library, inspector and Mixer',
  },
  {
    title: 'Piano Roll',
    caption: 'Piano Roll editing with Time Quantize, Scale Quantize, and velocity lanes.',
    src: '/media/douri/piano-roll.webp',
    alt: 'Piano Roll editing with Time Quantize, Scale Quantize and velocity lane',
  },
  {
    title: 'Live Playback',
    caption: '64-bit Mixer with live channel meters, automation, and real-time DSP effects.',
    src: '/media/douri/playback.webp',
    alt: 'Playback with live channel meters in the Mixer',
  },
  {
    title: 'Development Status',
    caption: 'Transparent progress from source: 241/346 menu entries and 21/34 roadmap items complete.',
    src: '/media/douri/status.svg',
    alt: 'Dōri status: menu entries and roadmap items, done and to do',
  },
];

const ENGINE_CARDS = [
  {
    title: 'Lock-Free Audio Engine.',
    body: 'Zero-allocation real-time path (#![forbid(alloc)]), 64-bit summing bus, sample-accurate PDC, PipeWire-native JACK, and native Windows ASIO / IAudioClient3 WASAPI.',
    techTag: 'crates/prowave-engine · 64-bit',
    lines: ['#![forbid(alloc)] + assert_no_alloc', 'PipeWire / ALSA · ASIO / WASAPI · CoreAudio', 'Loopback latency calibrator'],
  },
  {
    title: 'Multi-Track Arranger.',
    body: 'Audio, Instrument, Drummer, Pattern, Aux, VCA, Folder, and External MIDI tracks with Marquee selection, Take Folders, and Option/Alt-drag duplication.',
    img: '/media/douri/tracks-and-mixer.webp',
    alt: 'Dōri Multi-Track Arranger',
  },
  {
    title: 'Piano Roll & Pitch Editor.',
    body: 'Swing and scale quantize, velocity and CC lanes, plus a Per-Note PSOLA Pitch Editor and autosave crash recovery.',
    img: '/media/douri/piano-roll.webp',
    alt: 'Dōri Piano Roll',
  },
  {
    title: 'Step Sequencer & Scripter.',
    body: 'Program beats in Step Sequencer, inspect MIDI in Event List, run sandboxed Rhai Scripter MIDI FX, or export notation with MusicXML.',
    techTag: 'MIDI FX · Rhai · MusicXML',
    lines: ['Step Sequencer & Event List', 'Sandboxed Rhai Scripter MIDI FX', 'Score Editor with MusicXML export'],
  },
];

const SOUND_CARDS = [
  {
    title: 'Built-In Instruments.',
    body: 'Transient-Slicing Sampler (Pads, Slices, Instrument with ADSR), Modal Voice, TriOsc, WaveDraw wavetable synth, 808 Bass, Electric Piano, Organ, and Drum Machine.',
    techTag: 'Synths & Sampler',
    lines: ['Transient-Slicing Sampler', 'TriOsc · WaveDraw · 808 Bass · Modal Voice', '.exs / .sfz / .sf2 playback'],
  },
  {
    title: 'DSP Effects Suite.',
    body: 'Multi-model Compressor, Pult EQ, 8-band Channel EQ, Convolution Reverb, Lemon Studio Dynamics, Bode Frequency Shifter, and Auto-Pan.',
    img: '/media/douri/playback.webp',
    alt: 'Dōri DSP and Mixer Playback',
  },
  {
    title: 'Local AI Stem Splitter.',
    body: 'Separate drums, bass, vocals, guitar, and piano locally using HTDemucs neural stem separation with ONNX compatibility — no cloud required.',
    techTag: 'HTDemucs · ONNX',
    lines: ['Drums · Bass · Vocals · Guitar · Piano', 'Local offline processing', 'Zero cloud telemetry'],
  },
  {
    title: 'Eclipsa Audio Spatial.',
    body: '7.1.2 / 7.1.4 IAMF Spatial Renderer with 3D Object and Surround panners, plus MultiMeter (ITU-R BS.1770-4 LUFS, 4× True Peak, 45° goniometer).',
    techTag: '7.1.2 / 7.1.4 IAMF',
    lines: ['Eclipsa Audio Spatial Renderer', 'ITU-R BS.1770-4 LUFS & 4× True Peak', '45° goniometer & IEC VU/PPM'],
  },
];

const MIXING_CARDS = [
  {
    title: '64-Bit Mixer & Automation.',
    body: 'Balance levels with Read, Touch, Latch, and Write automation modes, live channel meters, and track stacks.',
    img: '/media/douri/playback.webp',
    alt: 'Dōri 64-bit Mixer',
  },
  {
    title: '500× Offline Bounce.',
    body: 'Render full mixes and stems up to 500× real-time with TPDF dithering and EBU R128 loudness metering.',
    techTag: 'Bounce & Stems',
    lines: ['Up to 500× offline mixdown', 'TPDF dithering', 'Per-track stem export'],
  },
  {
    title: 'CLAP, VST3, LADSPA & AU.',
    body: 'In-process and out-of-process plugin hosting with native X11/XWayland windows, Command Palette, and built-in MCP server (127.0.0.1:38420).',
    techTag: 'crates/prowave-plugin-host',
    lines: ['CLAP · VST3 · LADSPA · AU', 'Native X11 / XWayland plugin windows', 'MCP Server (--mcp-stdio / :38420)'],
  },
];

const FAQ_ITEMS = [
  {
    q: 'What is Dōri?',
    a: 'Dōri (triadwoozie/douri) is an open-source, pure-Rust digital audio workstation inspired by Logic Pro 13, rendered with egui (wgpu/Vulkan) and played through cpal without Electron or JUCE.',
  },
  {
    q: 'What are the system requirements for Dōri?',
    a: 'Dōri runs on Linux (PipeWire/ALSA, Wayland/X11 with Vulkan/wgpu), Windows (native ASIO and IAudioClient3 WASAPI), and macOS (CoreAudio). Building from source on Linux requires Rust/Cargo plus pkg-config, libasound2-dev, libxkbcommon-dev, and libwayland-dev.',
  },
  {
    q: 'How do I build Dōri from source?',
    a: 'Clone https://github.com/triadwoozie/douri.git, install the system audio/Wayland headers, and run `cargo run --release --bin douri`. You can verify formatting, clippy, workspace tests, and real-time allocation checks with `cargo xtask check`.',
  },
  {
    q: 'What file formats and plugins are supported?',
    a: 'Dōri supports .douri zip projects, .logicx, .band, .h2song, and .mid import, .exs/.sfz/.sf2 instruments, .wav/.aiff/.flac impulse responses, MusicXML export, and CLAP, VST3, LADSPA, and AU plugins.',
  },
  {
    q: 'Does Dōri include built-in DSP and spatial audio?',
    a: 'Yes. Dōri includes a multi-model Compressor, Pult EQ, 8-band Channel EQ, Convolution Reverb, local AI Stem Splitter (HTDemucs ONNX), Eclipsa Audio (7.1.2 / 7.1.4 IAMF) spatial rendering, and MultiMeter (ITU-R BS.1770-4 LUFS).',
  },
  {
    q: 'What license does Dōri use?',
    a: 'Dōri is free software licensed under GPL-3.0-or-later and is an independent open-source project not affiliated with, sponsored by, or endorsed by Apple Inc.',
  },
];

export default function DouriPage({ onNavigate }) {
  const [openFaqs, setOpenFaqs] = useState({});
  const [crateModalOpen, setCrateModalOpen] = useState(false);

  useEffect(() => {
    if (!crateModalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCrateModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [crateModalOpen]);

  const toggleFaq = (q) => {
    setOpenFaqs((prev) => ({ ...prev, [q]: !prev[q] }));
  };

  return (
    <div className="dp-page">
      <GlobalNav activeRoute="/" onNavigate={onNavigate} />
      <LocalNav
        title="Dōri"
        links={[
          { label: 'Overview', href: '#overview' },
          { label: 'Features', href: '#features' },
          { label: 'Docs', href: '/docs/', route: '/docs/' },
        ]}
        ctaLabel="GitHub"
        ctaHref="https://github.com/triadwoozie/douri"
        onNavigate={onNavigate}
      />

      <main aria-label="Dōri">
        {/* 1. Hero */}
        <section id="overview" className="dp-hero" aria-label="Dōri Hero">
          <div className="container-content dp-hero-inner">
            <div className="dp-hero-screen-frame">
              <img
                src="/media/douri/tracks-and-mixer.webp"
                alt="Dōri: Tracks area with MIDI and audio regions, the Library, inspector and Mixer"
                className="dp-hero-screenshot"
              />
            </div>
            <div className="dp-hero-badge">
              <img src="/media/douri/logo.png" alt="Dōri logo" width="64" height="64" className="dp-hero-logo" />
            </div>
            <h1 className="dp-hero-eyebrow">Dōri</h1>
            <h2 className="dp-hero-headline">Sound thinking.</h2>
            <p className="dp-hero-lead">
              A pure-Rust digital audio workstation inspired by Logic Pro 13 built with
              cross-platform desktop support. Sample-accurate transport, Piano Roll, and a 64-bit
              Mixer rendered with <code>egui</code> (<code>wgpu</code>/Vulkan) and{' '}
              <code>cpal</code> — without Electron or JUCE.
            </p>
          </div>
        </section>

        {/* 2. Get to know Dōri (#1d1d1f) */}
        <section id="features" className="dp-know-section">
          <div className="container-content">
            <header className="dp-know-header">
              <h2 className="dp-section-title">Get to know Dōri.</h2>
            </header>
            <KnowCarousel slides={KNOW_SLIDES} variant="media" />
          </div>
        </section>

        {/* 3. Audio Engine & Arranging */}
        <section id="engine" className="dp-feature-section dp-feature-top-pad">
          <div className="container-content">
            <div className="dp-section-intro">
              <h2 className="dp-eyebrow">Audio Engine &amp; Arranging</h2>
              <p className="dp-big-headline">Unleash the engine.</p>
              <p className="dp-intro-body">
                Built around a <strong>zero-allocation real-time audio path</strong>, sample-accurate
                plugin delay compensation, and a multi-track arranger with Piano Roll, Step Sequencer,
                and Per-Note PSOLA Pitch Editor.
              </p>
            </div>
          </div>
          <CardCarousel cards={ENGINE_CARDS} />
        </section>

        {/* 4. Instruments, DSP & Spatial Audio */}
        <section id="sounds" className="dp-feature-section">
          <div className="container-content">
            <div className="dp-monitor-showcase">
              <div className="dp-monitor-bezel">
                <img
                  src="/media/douri/playback.webp"
                  alt="Dōri Playback with live channel meters in the Mixer"
                  className="dp-monitor-img"
                />
              </div>
              <div className="dp-monitor-stand" />
            </div>

            <div className="dp-section-intro">
              <h2 className="dp-eyebrow">Instruments, DSP &amp; Spatial Audio</h2>
              <p className="dp-big-headline">Sounds by the trackload.</p>
              <p className="dp-intro-body">
                From the Transient-Slicing Sampler, TriOsc, and 808 Bass to local{' '}
                <strong>HTDemucs AI Stem Splitter</strong> and{' '}
                <strong>Eclipsa Audio (7.1.2 / 7.1.4 IAMF)</strong> spatial rendering.
              </p>
            </div>
          </div>
          <CardCarousel cards={SOUND_CARDS} />

          <div className="container-content dp-pill-cta-row">
            <button
              type="button"
              className="dp-glass-pill-btn"
              onClick={() => setCrateModalOpen(true)}
            >
              <span>Explore Dōri crate architecture</span>
              <span className="dp-plus-badge">+</span>
            </button>
          </div>

          <div className="container-content dp-split-grid dp-split-top">
            <div className="dp-split-copy">
              <h3>Sound libraries and interop.</h3>
              <p>
                Drop <code>.sf2</code> SoundFonts into <code>~/.local/share/soundfonts/</code>, load{' '}
                <strong>.exs and .sfz instruments</strong> in the Sampler, or import existing{' '}
                <code>.logicx</code>, <code>.band</code>, <code>.h2song</code>, and{' '}
                <code>.mid</code> projects directly into Dōri.
              </p>
            </div>
            <div className="dp-split-visual">
              <img
                src="/media/douri/status.svg"
                alt="Dōri menu entries and roadmap status chart"
                className="dp-split-img"
              />
            </div>
          </div>
        </section>

        {/* 5. Mixing, Bounce & Plugins */}
        <section id="mixing" className="dp-mixing-section">
          <div className="container-content">
            <div className="dp-section-intro">
              <h2 className="dp-eyebrow">Mixing &amp; Hosting</h2>
              <p className="dp-big-headline">Level up your mix.</p>
              <p className="dp-intro-body">
                64-bit summing mixer with <strong>Read/Touch/Latch/Write automation</strong>,
                500× offline bounce with TPDF dithering, CLAP/VST3/LADSPA/AU hosting, and a built-in
                MCP server.
              </p>
            </div>
            <div className="dp-mixing-grid">
              {MIXING_CARDS.map((card) => (
                <article key={card.title} className="dp-feature-card dp-mixing-card">
                  {card.img ? (
                    <div className="dp-card-media">
                      <img src={card.img} alt={card.alt} />
                    </div>
                  ) : (
                    <TechnicalFrame techTag={card.techTag} lines={card.lines} />
                  )}
                  <div className="dp-feature-card-copy">
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Build & Platform Specs */}
        <section className="dp-ecosystem-section">
          <div className="container-content">
            <h2 className="dp-section-title">Build &amp; Platform Specs</h2>
            <div className="dp-ecosystem-grid">
              <div className="dp-eco-card">
                <h3>Audio Backends</h3>
                <p>PipeWire-native JACK &amp; ALSA on Linux, native ASIO &amp; WASAPI on Windows, CoreAudio on macOS.</p>
                <a href="https://github.com/triadwoozie/douri" target="_blank" rel="noreferrer" className="link-blue">
                  View Repository ›
                </a>
              </div>
              <div className="dp-eco-card">
                <h3>Release &amp; Source</h3>
                <p>v0.1.0-alpha.10 · Build from source with `cargo run --release --bin douri` and verify with `cargo xtask check`.</p>
                <a href="https://github.com/triadwoozie/douri/releases/latest" target="_blank" rel="noreferrer" className="link-blue">
                  Latest Release ›
                </a>
              </div>
              <div className="dp-eco-card">
                <h3>Documentation</h3>
                <p>System prerequisites, OS build tabs, sound library setup, and troubleshooting in our guide.</p>
                <a
                  href="/docs/"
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

        {/* 7. FAQ Accordion */}
        <section id="faq" className="dp-faq-section">
          <div className="container-content">
            <h2 className="dp-section-title">Questions? Answers.</h2>
            <div className="dp-faq-list">
              {FAQ_ITEMS.map((item) => {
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

      {/* Crate Architecture Modal */}
      {crateModalOpen && (
        <div className="dp-modal-backdrop" onClick={() => setCrateModalOpen(false)}>
          <div
            className="dp-modal"
            role="dialog"
            aria-label="Dōri Crate Architecture"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="dp-modal-close"
              aria-label="Close modal"
              onClick={() => setCrateModalOpen(false)}
            >
              ✕
            </button>
            <h2 className="dp-modal-title">Dōri Workspace Crates</h2>
            <div className="dp-modal-body">
              <div className="dp-modal-block">
                <h3>crates/prowave-engine</h3>
                <p>Lock-free audio engine, 64-bit mixer, offline bounce, EBU R128 metering, synths, DSP, and cpal output.</p>
              </div>
              <div className="dp-modal-block">
                <h3>crates/prowave-app &amp; prowave-plugin-host</h3>
                <p>egui desktop UI, Piano Roll, Mixer, MultiMeter, Stem Splitter, MCP server, and CLAP/VST3/LADSPA/AU hosting.</p>
              </div>
              <div className="dp-modal-block">
                <h3>crates/prowave-project &amp; Importers</h3>
                <p>.douri zip serializer plus .logicx, .band, .exs, and .sfz format readers.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
