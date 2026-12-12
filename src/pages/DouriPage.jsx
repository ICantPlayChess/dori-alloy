import { useState, useEffect } from 'react';
import GlobalNav from '../components/GlobalNav';
import LocalNav from '../components/LocalNav';
import Footer from '../components/Footer';
import { TechnicalFrame, KnowCarousel, CardCarousel } from '../components/Carousels';
import { withBase } from '../utils/paths';
import './DouriPage.css';

const KNOW_SLIDES = [
  {
    title: 'Macro Controls & Channel Strip Presets',
    caption: 'Shape Tone & Body and Space & Output with eight assignable Macro Controls and reusable presets.',
    src: '/media/douri/macro-controls.png',
    alt: 'Dōri Macro Controls with Tone & Body and Space & Output knobs',
  },
  {
    title: 'Tracks, Chord Track & Session Players',
    caption: 'Arrange Audio, Instrument, Aria Vocal, and Drummer/Bass/Keyboard Session Player tracks with Take Folders.',
    src: '/media/douri/arrangement.webp',
    alt: 'Dōri Tracks Area with ruler, track controls, and timeline regions',
  },
  {
    title: 'Piano Roll & Per-Note Expression',
    caption: 'Edit notes with Time & Scale Quantize, velocity lanes, Pitch Glide, Slide (CC74), and Pressure.',
    src: '/media/douri/piano-roll.webp',
    alt: 'Piano Roll editing with Time Quantize, Scale Quantize and velocity lane',
  },
  {
    title: 'Step Sequencer',
    caption: 'Program 16- to 64-step drum grooves and pitched patterns with per-step velocity and gate controls.',
    src: '/media/douri/step-sequencer.webp',
    alt: 'Dōri Step Sequencer pattern grid',
  },
  {
    title: 'Aria Vocal Synthesis',
    caption: 'Write melodies and lyrics for sample-based oto.ini voicebanks with pitch curves, vibrato, and ghost tracks.',
    src: '/media/douri/aria-editor.webp',
    alt: 'Aria editor showing a vocal phrase with lyrics on notes and parameter lanes',
  },
  {
    title: '8-Band Channel EQ & Analog Curves',
    caption: 'Shape tone with 8 parametric bands, 1073 and Pultec curves, Dynamic EQ, and Side Chain keying.',
    src: '/media/douri/channel-eq.webp',
    alt: 'Dōri 8-band Channel EQ with live FFT spectrum analyzer',
  },
  {
    title: '64-Bit Mixer & Surround Panner',
    caption: 'Balance tracks with live meters, Aux returns, 5.1/7.1 Surround Panner, and Binaural headphone monitoring.',
    src: '/media/douri/mixer.webp',
    alt: 'Dōri Mixer with track faders, live meters, and Aux returns',
  },
  {
    title: 'Plugin Manager',
    caption: 'Host VST3, CLAP, LV2 (effects), and LADSPA plugins with Custom Paths and category filters.',
    src: '/media/douri/plugin-manager.webp',
    alt: 'Dōri Plugin Manager with format and category filters',
  },
  {
    title: 'Smart Tempo & Media Browser',
    caption: 'Beat-map recordings, audition .mka/.mkv audio and tagged loops in Miller Column view, and import .otio timelines.',
    src: '/media/douri/media-browser.webp',
    alt: 'Dōri Media Browser in Miller Column view with waveform preview',
  },
];

const ENGINE_CARDS = [
  {
    title: 'Lock-Free Engine & Smart Tempo.',
    body: 'Zero-allocation real-time audio path (#![forbid(alloc)]), 64-bit summing bus, sample-accurate PDC, Time Stretch, and Smart Tempo beat mapping.',
    img: '/media/douri/smart-tempo.webp',
    alt: 'Dōri Smart Tempo beat-mapping editor',
  },
  {
    title: 'Arranger, Chord Track & Live Loops.',
    body: 'Audio, Instrument, Aria Vocal, Session Player, and Pattern tracks with Take Folders, Quick-Swipe Comping, and a Live Loops performance grid.',
    img: '/media/douri/arrangement.webp',
    alt: 'Dōri Multi-Track Arranger',
  },
  {
    title: 'Piano Roll & Per-Note Expression.',
    body: 'Swing and scale quantize, velocity lanes, Pitch Glide, Slide (CC74), Pressure curves, and MusicXML score export.',
    img: '/media/douri/piano-roll.webp',
    alt: 'Dōri Piano Roll',
  },
  {
    title: 'Step Sequencer & Audio-to-MIDI.',
    body: 'Program beats in Step Sequencer, convert melodic audio or drum transients directly to MIDI, or inspect events in List Editors.',
    img: '/media/douri/step-sequencer.webp',
    alt: 'Dōri Step Sequencer',
  },
];

const SOUND_CARDS = [
  {
    title: "Alchemist & Philosopher's Stone.",
    body: "Additive, spectral, granular, and virtual-analog synthesis with X/Y pads — plus Philosopher's Stone as a standalone app and CLAP/VST3 plug-in.",
    img: '/media/douri/playback.webp',
    alt: 'Dōri live playback with instruments and channel metering',
  },
  {
    title: 'Sculptor, Retro Poly & Studio Keys.',
    body: 'Physical-modeling string synthesis, Retro Poly, Vintage Electric Keys, Pickup Clav, Tonewheel Organ, and optional multisampled SFZ studio instruments.',
    img: '/media/douri/start-screen.webp',
    alt: 'Dōri Start Screen and project templates',
  },
  {
    title: 'Multisample Importer & EXS Export.',
    body: 'Load .sf2, .sfz, .exs, .akp, .pgm, .xpm, .gig, and E-Mu .sbk/.ebk banks into the editable Sampler, and write EXS mappings on bundle save.',
    img: '/media/douri/media-browser.webp',
    alt: 'Dōri Media Browser in Miller Column View',
  },
  {
    title: 'Channel Strip Presets & 8 Macros.',
    body: 'Save and reuse entire instrument, MIDI FX, and audio insert chains with eight assignable Macro Controls and MIDI Learn.',
    img: '/media/douri/macro-controls.png',
    alt: 'Dōri Macro Controls with Tone & Body and Space & Output knobs',
  },
  {
    title: 'Guitar Amp & Pedalboard.',
    body: 'Dial in Clean Combo and cabinet models, pedal chains, Circuit Clip diode drive, and Tape Saturation right on the channel strip.',
    img: '/media/douri/amp-designer.png',
    alt: 'Dōri Amp Designer with Clean Combo amp and 1x12 cabinet',
  },
];

const INTEL_CARDS = [
  {
    title: 'Aria UTAU Vocal Synthesis.',
    body: 'Write lyrics and melodies for sample-based oto.ini voicebanks (.zip/.uar), adjust Pre/Ovl/Vel handles, and export .ust or .ustx sequences.',
    img: '/media/douri/aria-editor.webp',
    alt: 'Dōri Aria Vocal Synthesis Editor',
  },
  {
    title: 'Local Stem Splitter.',
    body: 'Separate any audio region into Vocals, Drums, Bass, and Other using the built-in separator or your own local .onnx model via Tract.',
    img: '/media/douri/arrangement.webp',
    alt: 'Dōri Tracks Area for separated vocal and instrumental stems',
  },
  {
    title: 'Pitch Editing & Crest.',
    body: 'Detect single-note vocal phrases in Crest, correct pitch to the song key, and preserve natural vocal tone with Keep Formants.',
    img: '/media/douri/smart-tempo.webp',
    alt: 'Dōri pitch and tempo analysis view',
  },
];

const MIXING_CARDS = [
  {
    title: '64-Bit Mixer, 5.1/7.1 & Binaural.',
    body: 'Balance levels with Read/Touch/Latch/Write automation, Aux sends/returns, Surround Panner (5.1 & 7.1), and Binaural headphone monitoring.',
    img: '/media/douri/mixer.webp',
    alt: 'Dōri 64-bit Mixer with Aux returns',
  },
  {
    title: 'Multi-Model Compressor & 1073/Pultec EQ.',
    body: 'Switch between Platinum Digital, Studio VCA, Studio FET, Classic VCA, and Vintage Opto circuits alongside 8-band Channel EQ and Dynamic EQ.',
    img: '/media/douri/compressor.png',
    alt: 'Dōri Multi-Model Compressor with gain reduction meter',
  },
  {
    title: 'Space Designer Convolution Reverb.',
    body: 'Shape sampled and synthesized impulse responses with envelope, filter, predelay, size, stereo spread, and output EQ.',
    img: '/media/douri/space-designer.png',
    alt: 'Dōri Space Designer convolution reverb with sampled IR envelope',
  },
  {
    title: 'CLAP, VST3, LV2 & LADSPA.',
    body: 'Manage custom plugin paths, retry failed scans, host sandboxed LV2/LADSPA workers, and integrate OSC or custom MIDI controller profiles.',
    img: '/media/douri/plugin-manager.webp',
    alt: 'Dōri Plugin Manager',
  },
  {
    title: 'Bounce, Stems, AAF & .otio.',
    body: 'Bounce mixes to WAV or FLAC, export aligned 24-bit stems or linked AAF arrangements, and measure LUFS / K-System with MultiMeter.',
    img: '/media/douri/tracks-and-mixer.webp',
    alt: 'Dōri Tracks and Mixer session ready for bounce',
  },
];

const FAQ_ITEMS = [
  {
    q: 'What is Dōri?',
    a: 'Dōri (triadwoozie/douri) is an open-source, pure-Rust digital audio workstation rendered with egui (wgpu/Vulkan) and played through cpal without Electron or JUCE.',
  },
  {
    q: 'How do Dōri and Alloy work together?',
    a: 'Dōri imports and exports OpenTimelineIO (.otio) editorial timelines with markers and trimmed audio, and connects live to local Alloy sessions via Dōri > Alloy Sync (timeline-protocol v1) to mirror transport, loops, snapshots, and markers.',
  },
  {
    q: 'What are the system requirements for Dōri?',
    a: 'Dōri runs on 64-bit Linux (AppImage, RPM, or portable archive with PipeWire/ALSA and Vulkan/wgpu) and Windows 10/11 (setup installer or portable ZIP). Building from source requires Rust/Cargo and system audio/windowing headers.',
  },
  {
    q: 'What instruments, samplers, and plugins are supported?',
    a: "Dōri includes Alchemist (plus Philosopher's Stone standalone/CLAP/VST3), Sculptor, Retro Poly, Studio Keys/Strings/Horns/Bass, multisample import (.sf2, .sfz, .exs, .akp, .pgm, .xpm, .gig, .sbk/.ebk), Aria UTAU voicebanks, and VST3/CLAP/LV2/LADSPA plugins.",
  },
  {
    q: 'Does Dōri include Stem Splitter and Surround mixing?',
    a: 'Yes. Stem Splitter separates audio regions into Vocals, Drums, Bass, and Other using the built-in separator or local .onnx models, while the Mixer supports 5.1/7.1 Surround Panning, Binaural monitoring, and ITU-R BS.1770-4 LUFS / K-System metering.',
  },
  {
    q: 'What license does Dōri use?',
    a: 'Dōri is free software licensed under GPL-3.0-or-later and is an independent open-source project not affiliated with, sponsored by, or endorsed by Apple Inc.',
  },
];

export default function DouriPage({ onNavigate }) {
  const [openFaqs, setOpenFaqs] = useState({});
  const [crateModalOpen, setCrateModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState('instruments');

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
    <div className="dp-page" data-brand="douri">
      <GlobalNav activeRoute="/" onNavigate={onNavigate} />
      <LocalNav
        title="Dōri"
        links={[
          { label: 'Overview', href: '#overview' },
          { label: 'Features', href: '#features' },
          { label: 'Workflows', href: '#intelligence' },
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
                src={withBase("/media/douri/tracks-and-mixer.webp")}
                alt="Dōri: Tracks area with MIDI and audio regions, the Library, inspector and Mixer"
                className="dp-hero-screenshot"
              />
            </div>
            <div className="dp-hero-badge">
              <img src={withBase("/media/douri/logo.png")} alt="Dōri logo" width="64" height="64" className="dp-hero-logo" />
            </div>
            <h1 className="dp-hero-eyebrow">Dōri</h1>
            <h2 className="dp-hero-headline">Faster than sound.</h2>
            <p className="dp-hero-lead">
              A pure-Rust digital audio workstation with sample-accurate transport, Piano Roll,
              Aria vocal synthesis, and a 64-bit Mixer rendered with <code>egui</code> (
              <code>wgpu</code>/Vulkan) and <code>cpal</code> — without Electron or JUCE.
            </p>
            <div className="dp-hero-actions">
              <a
                href="https://github.com/triadwoozie/douri/releases/latest"
                target="_blank"
                rel="noreferrer"
                className="dp-hero-download-btn"
              >
                Download Dōri
              </a>
            </div>
          </div>
        </section>

        {/* 1b. Suite Banner (Dōri × Alloy Sync) */}
        <section className="dp-suite-banner" aria-label="Dōri and Alloy Sync">
          <div className="container-content">
            <div className="dp-suite-card">
              <div className="dp-suite-copy">
                <p className="dp-suite-eyebrow">Dōri × Alloy Creative Suite</p>
                <h2 className="dp-suite-title">Audio and 3D video, locked to one timeline.</h2>
                <p className="dp-suite-body">
                  Exchange editorial cuts and markers via OpenTimelineIO (<code>.otio</code>),
                  preview audio straight from <code>.mkv</code>/<code>.mka</code> containers, and
                  mirror transport, loops, and markers live with <strong>Alloy Sync</strong>.
                </p>
              </div>
              <div className="dp-suite-actions">
                <a
                  href={withBase("/alloy/")}
                  className="dp-suite-btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/alloy/');
                  }}
                >
                  Explore Alloy ›
                </a>
                <a
                  href={withBase("/docs/")}
                  className="dp-suite-btn-ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/docs/', { docId: 'douri-files' });
                  }}
                >
                  Timeline Exchange Docs ›
                </a>
              </div>
            </div>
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

        {/* 3. Beat-Making & Arranging */}
        <section id="engine" className="dp-feature-section dp-feature-top-pad">
          <div className="container-content">
            <div className="dp-section-intro">
              <h2 className="dp-eyebrow">Beat-Making &amp; Arranging</h2>
              <p className="dp-big-headline">Unleash the beats.</p>
              <p className="dp-intro-body">
                Built around a <strong>zero-allocation real-time audio path</strong>, Chord Track
                &amp; Session Players, Live Loops Grid, Step Sequencer, and Piano Roll with{' '}
                <strong>Per-Note Expression</strong>.
              </p>
            </div>
          </div>
          <CardCarousel cards={ENGINE_CARDS} />
        </section>

        {/* 4. Sounds, Instruments, and Effects */}
        <section id="sounds" className="dp-feature-section">
          <div className="container-content">
            <div className="dp-monitor-showcase">
              <div className="dp-monitor-bezel">
                <img
                  src={withBase("/media/douri/playback.webp")}
                  alt="Dōri Playback with live channel meters in the Mixer"
                  className="dp-monitor-img"
                />
              </div>
              <div className="dp-monitor-stand" />
            </div>

            <div className="dp-section-intro">
              <h2 className="dp-eyebrow">Sounds, Instruments &amp; Effects</h2>
              <p className="dp-big-headline">Sounds by the trackload.</p>
              <p className="dp-intro-body">
                From <strong>Alchemist</strong> and <strong>Philosopher&apos;s Stone</strong> to{' '}
                <strong>Sculptor</strong>, <strong>Retro Poly</strong>, multisample instrument
                import, and reusable <strong>Channel Strip Presets</strong> with 8 macros.
              </p>
            </div>
          </div>
          <CardCarousel cards={SOUND_CARDS} />

          <div className="container-content dp-pill-cta-row">
            <button
              type="button"
              className="dp-glass-pill-btn"
              onClick={() => {
                setModalTab('instruments');
                setCrateModalOpen(true);
              }}
            >
              <span>Explore Instruments, Effects &amp; Crates</span>
              <span className="dp-plus-badge">+</span>
            </button>
          </div>

          <div className="container-content dp-split-grid dp-split-top">
            <div className="dp-split-copy">
              <h3>Sound libraries, .otio timelines, and open interop.</h3>
              <p>
                Import <code>.sf2</code>, <code>.sfz</code>, <code>.exs</code>, <code>.akp</code>,{' '}
                <code>.pgm</code>, <code>.xpm</code>, and <code>.gig</code> instruments, drop{' '}
                <code>.logicx</code>, <code>.band</code>, <code>.h2song</code>, or{' '}
                <code>.otio</code> timelines straight into Dōri, and track live project milestones
                across 249 menu entries and 40 roadmap goals.
              </p>
            </div>
            <div className="dp-split-visual">
              <img
                src={withBase("/media/douri/status.svg")}
                alt="Dōri menu entries and roadmap status chart"
                className="dp-split-img"
              />
            </div>
          </div>
        </section>

        {/* 5. Vocals & Intelligence */}
        <section id="intelligence" className="dp-feature-section">
          <div className="container-content">
            <div className="dp-section-intro">
              <h2 className="dp-eyebrow">Vocals &amp; Intelligence</h2>
              <p className="dp-big-headline dp-intel-gradient">Brilliance on board.</p>
              <p className="dp-intro-body">
                Write expressive vocal leads with <strong>Aria</strong>, separate mixes into four
                stems locally with <strong>Stem Splitter</strong>, convert audio melodies or drum
                transients to MIDI, and tune takes in <strong>Crest</strong>.
              </p>
            </div>
          </div>
          <CardCarousel cards={INTEL_CARDS} />
        </section>

        {/* 6. Mixing & Spatial Audio */}
        <section id="mixing" className="dp-mixing-section">
          <div className="container-content">
            <div className="dp-section-intro">
              <h2 className="dp-eyebrow">Mixing &amp; Hosting</h2>
              <p className="dp-big-headline">Level up your mix.</p>
              <p className="dp-intro-body">
                64-bit summing mixer with <strong>1073 / Pultec / Dynamic EQ</strong>, 4-band
                Multiband Compressor, <strong>5.1 / 7.1 Surround &amp; Binaural</strong> monitoring,
                and CLAP/VST3/LV2/LADSPA hosting.
              </p>
            </div>
            <div className="dp-mixing-grid">
              {MIXING_CARDS.map((card) => (
                <article key={card.title} className="dp-feature-card dp-mixing-card">
                  {card.img ? (
                    <div className="dp-card-media">
                      <img src={withBase(card.img)} alt={card.alt} />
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

        {/* 7. Build & Platform Specs */}
        <section className="dp-ecosystem-section">
          <div className="container-content">
            <h2 className="dp-section-title">Build &amp; Platform Specs</h2>
            <div className="dp-ecosystem-grid">
              <div className="dp-eco-card">
                <h3>Audio Backends</h3>
                <p>PipeWire-native JACK &amp; ALSA on Linux, ASIO &amp; WASAPI on Windows, plus OSC Learn and custom .toml/.json MIDI controller profiles.</p>
                <a href="https://github.com/triadwoozie/douri" target="_blank" rel="noreferrer" className="link-blue">
                  View Repository ›
                </a>
              </div>
              <div className="dp-eco-card">
                <h3>Release &amp; Source</h3>
                <p>64-bit AppImage, RPM, Windows setup/ZIP, and pure-Rust source builds verified with `cargo xtask check`.</p>
                <a href="https://github.com/triadwoozie/douri/releases/latest" target="_blank" rel="noreferrer" className="link-blue">
                  Latest Release ›
                </a>
              </div>
              <div className="dp-eco-card">
                <h3>User Guide</h3>
                <p>Complete 9-chapter Dōri User Guide covering Aria vocals, Stem Splitter, Surround mixing, .otio sync, and shortcuts.</p>
                <a
                  href={withBase("/docs/")}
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

        {/* 8. FAQ Accordion */}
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

      {/* Instruments, Effects & Crates Modal */}
      {crateModalOpen && (
        <div className="dp-modal-backdrop" onClick={() => setCrateModalOpen(false)}>
          <div
            className="dp-modal"
            role="dialog"
            aria-label="Dōri Instruments, Effects, and Crates"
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
            <h2 className="dp-modal-title">Plug-ins, Sounds &amp; Architecture</h2>
            <div className="dp-modal-tabs" role="tablist" aria-label="Dōri module categories">
              {[
                { id: 'instruments', label: 'Instruments' },
                { id: 'effects', label: 'Effects' },
                { id: 'crates', label: 'Crates & Interop' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={modalTab === t.id}
                  className={`dp-modal-tab ${modalTab === t.id ? 'is-active' : ''}`}
                  onClick={() => setModalTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {modalTab === 'instruments' && (
              <div className="dp-modal-body">
                <div className="dp-modal-block">
                  <h3>Alchemist &amp; Philosopher&apos;s Stone</h3>
                  <p>Additive, spectral, granular, and virtual-analog synth with X/Y performance pads and modulation matrix — also packaged standalone and as CLAP/VST3.</p>
                </div>
                <div className="dp-modal-block">
                  <h3>Sculptor, Retro Poly &amp; Keys</h3>
                  <p>Physical-modeling strings, Retro Poly (analog/sync/wavetable/FM), Mono One, Trio Synth, Vintage Electric Keys, Pickup Clav, Tonewheel Organ, and Tape Keys.</p>
                </div>
                <div className="dp-modal-block">
                  <h3>Sampler &amp; Studio Instruments</h3>
                  <p>Editable multisample engine loading .sf2, .sfz, .exs, .akp, .pgm, .xpm, .gig, and E-Mu .sbk/.ebk banks, plus Studio Piano, Strings, Horns, and Bass.</p>
                </div>
              </div>
            )}

            {modalTab === 'effects' && (
              <div className="dp-modal-body">
                <div className="dp-modal-block">
                  <h3>8-Band Channel EQ &amp; Dynamics</h3>
                  <p>Live FFT analyzer, 1073 &amp; Pultec curves, Dynamic EQ with internal/bus side-chaining, Multi-Model Compressor, and 4-band Multiband Compressor.</p>
                </div>
                <div className="dp-modal-block">
                  <h3>Vocals, Guitar &amp; Saturation</h3>
                  <p>Plumbline pitch correction, Guitar Board pedalboard, Guitar Amp &amp; cabinet sim, Circuit Clip diode drive, Tape Saturation, and Tape Delay.</p>
                </div>
                <div className="dp-modal-block">
                  <h3>Mastering Assistant &amp; Metering</h3>
                  <p>Mix and reference analysis on Stereo Out, ITU-R BS.1770-4 LUFS &amp; K-System MultiMeter, and 5.1/7.1 Surround + Binaural panning.</p>
                </div>
              </div>
            )}

            {modalTab === 'crates' && (
              <div className="dp-modal-body">
                <div className="dp-modal-block">
                  <h3>crates/prowave-engine</h3>
                  <p>Lock-free audio engine, 64-bit mixer, offline bounce, EBU R128 metering, synths, DSP, and cpal output.</p>
                </div>
                <div className="dp-modal-block">
                  <h3>crates/prowave-app &amp; prowave-plug</h3>
                  <p>egui desktop UI, Piano Roll, Aria Editor, Stem Splitter (Tract ONNX), MCP server, and VST3/CLAP/LV2/LADSPA hosting.</p>
                </div>
                <div className="dp-modal-block">
                  <h3>crates/prowave-project &amp; Importers</h3>
                  <p>.douri zip serializer plus .logicx, .band, .otio OpenTimelineIO, .mka/.mkv audio, and Alloy Sync protocol v1.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

