import { useState, useRef } from 'react';
import CountryBanner from '../components/CountryBanner';
import GlobalNav from '../components/GlobalNav';
import LocalNav from '../components/LocalNav';
import Footer from '../components/Footer';
import {
  HeroDeviceVisual,
  LogicAppIcon,
  CreatorSuiteIcons,
  CardArtwork,
} from '../components/VisualArt';
import './LogicProPage.css';

const KNOW_SLIDES = [
  {
    caption: 'A musical playground for beats, songwriting, recording, and remixing.',
    gradient: 'linear-gradient(135deg, #1f1a17 0%, #3b2d23 45%, #161617 100%)',
  },
  {
    caption: 'Intelligent tools handle the complex so you can focus on the creative.',
    gradient: 'linear-gradient(135deg, #141b2d 0%, #1e3a5f 50%, #0f172a 100%)',
  },
  {
    caption: 'Build beats and bass lines with tactile drum pads and step sequencers.',
    gradient: 'linear-gradient(135deg, #1e152a 0%, #3b1d5e 50%, #111116 100%)',
  },
  {
    caption: 'Mix and master with precision tools and Spatial Audio.',
    gradient: 'linear-gradient(135deg, #102022 0%, #154247 50%, #111518 100%)',
  },
  {
    caption: 'Round-trip compatibility between Logic Pro for Mac and Logic Pro for iPad.',
    gradient: 'linear-gradient(135deg, #1c1917 0%, #44403c 50%, #161617 100%)',
  },
  {
    caption: 'Studio-grade mixing, mastering, and Spatial Audio built right in.',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #161617 100%)',
  },
];

const BEAT_CARDS = [
  {
    title: 'Build custom drum kits.',
    body: 'Drum Machine Designer lets you add samples and unique plug-ins to each drum pad. Integrated with Step Sequencer, it makes building beats fast and intuitive.',
    variant: 'drums',
  },
  {
    title: 'Quick Sampler.',
    body: 'Record, chop, flip, and transform samples into entirely new, playable instruments.',
    variant: 'sampler',
  },
  {
    title: 'Drum Synth.',
    body: 'Create synthesized drum sounds with this powerful but easy-to-use plug-in. Integrated into Drum Machine Designer, Drum Synth gives you a focused set of sound-shaping tools.',
    variant: 'synth',
  },
  {
    title: 'Step Sequencer.',
    body: 'Inspired by classic hardware drum machines, Step Sequencer lets you quickly program drum beats, bass lines, and melodies with per-step control.',
    variant: 'sequencer',
  },
];

const SOUND_CARDS = [
  {
    title: 'Sound Library.',
    body: 'Find inspiration with an expanding collection of instruments, loops, and samples, including Producer Packs created by hitmakers like Oak Felder and Boys Noize.',
    variant: 'library',
  },
  {
    title: 'Instruments.',
    body: 'From history-defining synths and classic keyboards to modern synths and meticulously sampled drums, you get studio-quality sounds built for today’s music.',
    variant: 'instruments',
  },
  {
    title: 'Effects.',
    body: 'Shape your sound with classic analog character with vintage compressors and EQs, or explore next-level modulation, reverbs, delays, and soundscapes.',
    variant: 'effects',
  },
  {
    title: 'Third‑party plug‑ins.',
    body: 'Expand your sonic palette with Audio Units plug-ins from your favorite third-party developers, fully integrated in your Logic Pro mixer.',
    variant: 'thirdparty',
  },
];

const INTELLIGENCE_CARDS = [
  {
    title: 'Split audio into isolated tracks.',
    body: 'Stem Splitter separates drums, bass, vocals, guitar, piano, and other instruments, so it’s easy to apply effects, sample, or change the mix.',
    variant: 'stems',
  },
  {
    title: 'Mastering Assistant.',
    body: 'Make your mix sound great on any device. Mastering Assistant listens to your track and transforms it using analog-modeling magic that you can adjust to get your project ready for release.',
    variant: 'mastering',
  },
  {
    title: 'Instant chord detection.',
    body: 'Chord ID analyzes audio or MIDI recordings to detect the chords from any part of a song and populate the Chord Track automatically.',
    variant: 'chords',
  },
  {
    title: 'Pitch Correction.',
    body: 'Fine-tune vocal and instrument performances with Flex Pitch, adjusting individual notes for natural intonation or creative effects.',
    variant: 'pitch',
  },
  {
    title: 'Smart Tempo.',
    body: 'Automatically match the tempo of any audio recording, sample, or live performance without worrying about clicks or count-ins.',
    variant: 'tempo',
  },
  {
    title: 'Get that analog sound.',
    body: 'ChromaGlow adds warmth, punch, and saturation modeled after legendary analog studio hardware for industry-grade mixes.',
    variant: 'analog',
  },
  {
    title: 'Session Players.',
    body: 'Call on instrumental AI-powered musicians that adapt to your chord progressions and projects.',
    variant: 'chords',
  },
];

const SESSION_TABS = [
  {
    id: 'chord-track',
    label: 'Chord Track',
    caption: 'Create and edit chord progressions in the Chord Track, and your Session Players will follow along.',
  },
  {
    id: 'synth-player',
    label: 'Synth Player',
    caption: 'Add expressive synth chords, arpeggios, and basslines that lock into your song’s groove.',
  },
  {
    id: 'bass-player',
    label: 'Bass Player',
    caption: 'Dial in acoustic or electric bass performances with realistic articulations and slides.',
  },
  {
    id: 'electric-bass',
    label: 'Electric Bass Player',
    caption: 'Shape fingerstyle or picked electric bass lines with amp models and tone controls.',
  },
  {
    id: 'upright-bass',
    label: 'Upright Bass Player',
    caption: 'Bring warm, woody acoustic upright bass grooves to jazz, folk, and indie productions.',
  },
  {
    id: 'acoustic-drummer',
    label: 'Acoustic Drummer',
    caption: 'Direct a virtual session drummer across rock, pop, songwriter, and R&B kits.',
  },
];

const WORKFLOW_CARDS = [
  {
    title: 'Flashback Capture.',
    body: 'Now when you accidentally come up with something brilliant but weren’t recording, Flashback Capture has your back. This temporary buffer is always on, capturing audio and MIDI in the background.',
    variant: 'flashback',
  },
  {
    title: 'Quick Swipe Comping.',
    body: 'Make the perfect take from multiple takes. Highlight the best parts of each take to assemble a seamless composite performance.',
    variant: 'comping',
  },
  {
    title: 'Time and pitch perfection.',
    body: 'Manipulate the timing and pitch of any recording with Flex Time and Flex Pitch right inside the Tracks area.',
    variant: 'timepitch',
  },
  {
    title: 'Live Loops.',
    body: 'Arrange and perform musical ideas in real time with a dynamic grid of loops, beats, and phrases.',
    variant: 'liveloops',
  },
  {
    title: 'Get your groove.',
    body: 'Groove Track lets every instrument lock tightly to the rhythmic feel of your lead drum or bass track.',
    variant: 'groove',
  },
];

const MIXING_CARDS = [
  {
    title: 'Logic Pro Mixer.',
    body: 'Bring the different parts of your song into focus using the powerful mixer. Balance levels, pan tracks, and shape your sound with a dynamic suite of professional plug-ins.',
    variant: 'mixer',
  },
  {
    title: 'Control signal flow.',
    body: 'Route audio effortlessly with Track Stacks, aux sends, busses, and VCA faders for complete mix control.',
    variant: 'signalflow',
  },
  {
    title: 'Spatial Audio.',
    body: 'Mix and export immersive Dolby Atmos tracks with integrated 3D object panning and binaural monitoring.',
    variant: 'spatial',
  },
];

const FAQ_ITEMS = [
  {
    q: 'What is Apple Creator Studio?',
    a: 'Apple Creator Studio is an essential collection of creative apps with powerful AI features that build on Apple Intelligence. Final Cut Pro, Motion, and Compressor give you smarter, faster ways to craft and cut videos. Essential creative apps let you easily edit images and create striking graphics. Logic Pro and MainStage help you produce, perform, and perfect your music. And while Keynote, Pages, Numbers, and Freeform remain free for everyone, an Apple Creator Studio subscription offers premium templates, a library of high-quality, royalty-free photos and graphics, and powerful intelligence features.',
  },
  {
    q: 'How do I get Logic Pro or MainStage?',
    a: 'When you subscribe or start a free trial to Apple Creator Studio, you can download all its apps — including Logic Pro and MainStage — directly from the App Store. Alternatively, you can purchase Logic Pro and MainStage individually as standalone Mac apps.',
  },
  {
    q: 'How much do Logic Pro and MainStage cost?',
    a: 'Logic Pro and MainStage are part of Apple Creator Studio, a suite of powerful creative apps that also includes Final Cut Pro, Pixelmator Pro, and more. You can try Apple Creator Studio free for 30 days. After your trial, new subscribers pay $12.99 per month or $129 per year. Educator and student subscriptions are $2.99 per month or $29.99 per year. Alternatively, Logic Pro for Mac is available as a standalone app for $199.99. And MainStage for Mac is available as a standalone app for $29.99.',
  },
  {
    q: 'What is the difference between the subscription version and one-time purchases of Logic Pro and MainStage?',
    a: 'Logic Pro and MainStage have all the same features whether they are subscription or one-time-purchase versions. However, a subscription to Apple Creator Studio bundles Apple’s powerful creative apps for one low monthly payment. It includes Logic Pro and Final Cut Pro for Mac and iPad, along with Motion, Compressor, and Pixelmator Pro. You’ll also receive premium versions of Keynote, Pages, Numbers, and Freeform with new AI capabilities and a wide range of high‑quality content.',
  },
  {
    q: 'What are the system requirements for Logic Pro?',
    a: 'Logic Pro requires macOS 15.6 or later, iPadOS 26 or later, a Mac with Apple silicon, and an iPad with Apple A12 Bionic chip or later. Visit support.apple.com/125029#specs for full compatibility details.',
  },
  {
    q: 'Where can I access tutorials to use Logic Pro?',
    a: 'Logic Pro includes a variety of ways to get started, including in-app lessons on iPad and guided tutorials on Mac. You can also explore the Logic Pro User Guide for Mac and for iPad.',
  },
  {
    q: 'Does Logic Pro have AI features?',
    a: 'Yes. AI features that build on Apple Intelligence leverage the power of Apple silicon to deliver an ever-expanding collection of tools including Session Players, ChromaGlow, Mastering Assistant, Stem Splitter, Chord ID, and more.',
  },
];

const LOGIC_FOOTNOTES = [
  '1. New subscribers only. Plan renews at $12.99/month or $129/year based on plan selected. Plan automatically renews until cancelled. Terms apply.',
  '2. Some content, including audio plug-ins, is made available by third parties and is subject to their terms and conditions.',
  '3. Some features of Apple Creator Studio require an Apple Intelligence–capable device. For a list of Apple Intelligence availability and technical requirements, see support.apple.com/121115.',
  '4. Spatial Audio is not available on all iPhone models. Apple Pencil sold separately.',
  '5. Final Cut Pro, Logic Pro, Pixelmator Pro, Motion, Compressor, and MainStage are all included in Apple Creator Studio, or each of these applications is available as a one-time purchase for Mac on the App Store.',
];

function CardCarousel({ cards }) {
  const trackRef = useRef(null);

  const scrollByCard = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <div className="lp-carousel-wrap">
      <div className="lp-carousel-track" ref={trackRef}>
        {cards.map((card) => (
          <article key={card.title} className="lp-feature-card">
            <CardArtwork variant={card.variant} />
            <div className="lp-feature-card-copy">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="lp-carousel-controls">
        <button
          type="button"
          className="lp-circle-btn"
          aria-label="Previous"
          onClick={() => scrollByCard(-1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="lp-circle-btn"
          aria-label="Next"
          onClick={() => scrollByCard(1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default function LogicProPage({ isIndia = false, onNavigate }) {
  const [knowIndex, setKnowIndex] = useState(0);
  const [knowPlaying, setKnowPlaying] = useState(true);
  const [activeSessionTab, setActiveSessionTab] = useState(SESSION_TABS[0].id);
  const [openFaqs, setOpenFaqs] = useState({});
  const [modalContent, setModalContent] = useState(null);

  const currentSession =
    SESSION_TABS.find((t) => t.id === activeSessionTab) || SESSION_TABS[0];

  const toggleFaq = (q) => {
    setOpenFaqs((prev) => ({ ...prev, [q]: !prev[q] }));
  };

  return (
    <div className="lp-page">
      {!isIndia && <CountryBanner onNavigate={onNavigate} />}
      <GlobalNav theme="dark" onNavigate={onNavigate} />
      <LocalNav isIndia={isIndia} />

      <main aria-label="Logic Pro">
        {/* 1. Hero */}
        <section className="lp-hero" aria-label="Logic Pro">
          <div className="container-content lp-hero-inner">
            <HeroDeviceVisual />
            <div className="lp-hero-badge">
              <LogicAppIcon size={64} />
            </div>
            <h1 className="lp-hero-eyebrow">Logic Pro</h1>
            <h2 className="lp-hero-headline">Sound thinking.</h2>
            <p className="lp-hero-lead">
              Logic Pro is the ultimate music creation experience for Mac and iPad. It features an
              extensive collection of instruments and effects. And it helps you produce and edit
              audio with intelligent tools for beat-making, songwriting, and remixing.
            </p>
          </div>
        </section>

        {/* 2. Apple Creator Studio Banner */}
        <section id="creator-studio" className="lp-creator-section" aria-label="Apple Creator Studio">
          <div className="container-content">
            <div className="lp-creator-card">
              <div className="lp-creator-copy">
                <h2 className="lp-creator-title">
                  <span className="sr-only">Apple Creator Studio </span>
                  <span className="lp-creator-kicker">Creator Studio </span>
                  <span>A suite deal for any creator.</span>
                </h2>
                <p className="lp-creator-desc">
                  Logic Pro is part of Apple Creator Studio, the essential collection of creative
                  apps that includes Final Cut Pro, Pixelmator Pro, and more. Wherever you create,
                  get simple tools for mixes, projects, and adjustments.
                  {isIndia ? ' ₹399/month or ₹3999/year. Support: 000800 100 9009.' : ' Freeform, Keynote, Pages, and Numbers.'}
                </p>
                <div className="lp-creator-actions">
                  <a href="#faq" className="btn-pill btn-pill-white">
                    Try it free<sup>1</sup>
                  </a>
                  <a href="#faq" className="btn-pill btn-pill-outline-dark">
                    Learn more
                  </a>
                </div>
              </div>
              <CreatorSuiteIcons />
            </div>
            <p className="lp-creator-footnote">
              <a href="#faq" className="lp-subtle-link">
                Logic Pro for Mac is also available as a one-time purchase on the App Store ↗
              </a>
            </p>
          </div>
        </section>

        {/* 3. Get to know Logic Pro */}
        <section className="lp-know-section">
          <div className="container-content">
            <header className="lp-know-header">
              <h2 className="lp-section-title">Get to know Logic Pro.</h2>
            </header>
            <div className="lp-know-stage">
              <div className="lp-know-track">
                {KNOW_SLIDES.map((slide, idx) => (
                  <div
                    key={idx}
                    className={`lp-know-slide ${idx === knowIndex ? 'is-active' : ''}`}
                    style={{ background: slide.gradient }}
                    onClick={() => setKnowIndex(idx)}
                  >
                    <p className="lp-know-caption">{slide.caption}</p>
                  </div>
                ))}
              </div>
              <div className="lp-know-pill-bar">
                <div className="lp-know-dots">
                  {KNOW_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      className={`lp-know-dot ${idx === knowIndex ? 'is-active' : ''}`}
                      onClick={() => setKnowIndex(idx)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="lp-know-play-btn"
                  aria-label={knowPlaying ? 'Pause' : 'Play'}
                  onClick={() => setKnowPlaying((p) => !p)}
                >
                  {knowPlaying ? '❚❚' : '▶'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Beat-Making Tools */}
        <section className="lp-feature-section lp-beat-section" aria-label="Beat‑Making Tools">
          <div className="container-content lp-feature-top">
            <div className="lp-pad-matrix" aria-hidden="true">
              {Array.from({ length: 32 }).map((_, i) => (
                <span
                  key={i}
                  className="lp-pad-tile"
                  style={{
                    backgroundColor:
                      i % 7 === 0
                        ? 'rgba(56, 189, 248, 0.35)'
                        : i % 5 === 0
                        ? 'rgba(99, 102, 241, 0.25)'
                        : 'rgba(255, 255, 255, 0.04)',
                  }}
                />
              ))}
            </div>
            <div className="lp-section-intro">
              <h2 className="lp-eyebrow">Beat‑Making Tools</h2>
              <p className="lp-big-headline">Unleash the beats.</p>
              <p className="lp-intro-body">
                Build the perfect drum kit, <strong>program drums and bass lines</strong>, and
                transform samples into entirely new instruments. You can even reshape melodies and
                rhythms with ease. It’s everything you need to create beats, shape sounds, and
                bring your ideas to life.
              </p>
            </div>
          </div>
          <CardCarousel cards={BEAT_CARDS} />
        </section>

        {/* 5. Sounds, Instruments, and Effects */}
        <section className="lp-feature-section lp-sounds-section" aria-label={isIndia ? 'Sounds, Instruments and Effects' : 'Sounds, Instruments, and Effects'}>
          <div className="container-content lp-feature-top">
            <div className="lp-monitor-showcase" aria-hidden="true">
              <div className="lp-monitor-bezel">
                <div className="lp-monitor-ui">
                  <div className="lp-monitor-eq" />
                </div>
              </div>
              <div className="lp-monitor-stand" />
            </div>

            <div className="lp-section-intro">
              <h2 className="lp-eyebrow">
                {isIndia ? 'Sounds, Instruments and Effects' : 'Sounds, Instruments, and Effects'}
              </h2>
              <p className="lp-big-headline">Sounds by the trackload.</p>
              <p className="lp-intro-body">
                Logic Pro fuels your creativity with loads of sounds, instruments, and effects
                from a wide range of styles and genres. Tap into a huge content library,
                incredible synths, and a mind-blowing array of effects to{' '}
                <strong>create the sounds you’ve only imagined</strong>.
              </p>
            </div>
          </div>
          <CardCarousel cards={SOUND_CARDS} />
          <div className="container-content lp-pill-cta-row">
            <button
              type="button"
              className="lp-glass-pill-btn"
              onClick={() =>
                setModalContent({
                  title: 'Plug-Ins and Sounds',
                  sections: [
                    {
                      heading: 'Instruments',
                      text: 'Explore vintage keyboards, Alchemy, Sculpture, and Studio Strings & Horns.',
                    },
                    {
                      heading: 'Effects',
                      text: 'Shape tracks with Space Designer, ChromaVerb, Vintage EQ, and Phat FX.',
                    },
                    {
                      heading: 'Sound Library',
                      text: 'Access thousands of royalty-free Apple Loops, Producer Packs, and patches.',
                    },
                  ],
                })
              }
            >
              <span>Hear more about plug‑ins and sounds</span>
              <span className="lp-plus-badge">+</span>
            </button>
          </div>
        </section>

        {/* 6. Plug-ins and play split */}
        <section className="lp-split-section">
          <div className="container-content lp-split-grid">
            <div className="lp-split-copy">
              <h3>Plug‑ins and play.</h3>
              <p>
                Logic Pro for Mac gives you access to a{' '}
                <strong>massive library of plug‑ins and sounds</strong>, along with a growing
                collection of royalty-free sounds, loops, and instruments. Choose from
                Apple-designed Sound Packs and Producer Packs from today’s leading artists. Each
                pack includes hundreds of loops, samples, patches, and more.
              </p>
            </div>
            <div className="lp-split-visual">
              <CardArtwork variant="instruments" />
            </div>
          </div>
        </section>

        {/* 7. Intelligence */}
        <section className="lp-feature-section">
          <div className="lp-intelligence-glow" aria-hidden="true" />
          <div className="container-content">
            <div className="lp-section-intro">
              <h2 className="lp-eyebrow">Intelligence</h2>
              <p className="lp-big-headline">Brilliance on board.</p>
              <p className="lp-intro-body">
                Packed with AI features that build on Apple Intelligence and powered by Apple
                silicon, Logic Pro gives you intuitive ways to{' '}
                <strong>make beats, write songs, remix tracks, and jam</strong> with Session
                Players. It’s your creative collaborator in all things musical.
              </p>
            </div>
          </div>
          <CardCarousel cards={INTELLIGENCE_CARDS} />

          {/* Session Players Interactive Tab Showcase */}
          <div className="container-content lp-session-players">
            <h3>Session Players vibe with you.</h3>
            <p className="lp-session-sub">
              Call on a group of <strong>AI‑powered musicians</strong> at a moment’s notice. Session
              Players take your direction on the fly and lay down polished synth, bass, keyboard,
              and drum grooves that perfectly fit your song.
            </p>
            <div className="lp-session-laptop">
              <div className="lp-session-screen">
                <div className="lp-session-badge">{currentSession.label}</div>
                <CardArtwork variant="chords" />
              </div>
            </div>
            <div className="lp-session-tabs" role="tablist" aria-label="Session Players">
              {SESSION_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSessionTab === tab.id}
                  className={`lp-session-tab ${
                    activeSessionTab === tab.id ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveSessionTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <p className="lp-session-caption">{currentSession.caption}</p>
          </div>
        </section>

        {/* 8. Workflows */}
        <section className="lp-feature-section lp-workflows-section">
          <div className="lp-workflows-banner" aria-hidden="true" />
          <div className="container-content">
            <div className="lp-section-intro">
              <h2 className="lp-eyebrow">Workflows</h2>
              <p className="lp-big-headline">Move at the speed of sound.</p>
              <p className="lp-intro-body">
                From recording and editing to mixing and mastering, the workflow features in Logic
                Pro <strong>accelerate every part of your music‑making</strong>.
              </p>
            </div>
          </div>
          <CardCarousel cards={WORKFLOW_CARDS} />

          <div className="container-content lp-pill-cta-row">
            <button
              type="button"
              className="lp-glass-pill-btn"
              onClick={() =>
                setModalContent({
                  title: 'MainStage',
                  sections: [
                    {
                      heading: 'Custom Setups',
                      text: 'Turn your Mac into a live rig with your favorite Logic Pro instruments and effects.',
                    },
                    {
                      heading: 'Your Studio Sound',
                      text: 'Bring the exact patches and mixes you built in the studio straight to the stage.',
                    },
                    {
                      heading: 'Performing',
                      text: 'Switch patches seamlessly with MIDI foot controllers and high-contrast stage view.',
                    },
                  ],
                })
              }
            >
              <span>Raise the curtain on MainStage</span>
              <span className="lp-plus-badge">+</span>
            </button>
          </div>

          <div className="container-content lp-split-grid lp-mainstage-split">
            <div className="lp-split-copy">
              <h3>Take it from studio to MainStage.</h3>
              <p>
                MainStage <strong>turns your Mac into an instrument, voice processor, or guitar rig</strong>.
                So the sound you love on your recording can be the sound your audience hears.
                Setup is fast, teardown is faster, and everything in between is more reliable.
              </p>
            </div>
            <div className="lp-split-visual">
              <CardArtwork variant="liveloops" />
            </div>
          </div>
        </section>

        {/* 9. Mixing */}
        <section className="lp-mixing-section">
          <div className="container-content">
            <div className="lp-section-intro">
              <h2 className="lp-eyebrow">Mixing</h2>
              <p className="lp-big-headline">Level up your mix.</p>
              <p className="lp-intro-body">
                Logic Pro offers a full-featured mixer that lets you{' '}
                <strong>take control of even the most demanding mix</strong> to create polished,
                release-ready tracks.
              </p>
            </div>
            <div className="lp-mixing-grid">
              {MIXING_CARDS.map((card) => (
                <article key={card.title} className="lp-feature-card lp-mixing-card">
                  <CardArtwork variant={card.variant} />
                  <div className="lp-feature-card-copy">
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10. iPad */}
        <section className="lp-ipad-section">
          <div className="container-content">
            <div className="lp-section-intro">
              <h2 className="lp-eyebrow">iPad</h2>
              <p className="lp-big-headline">Studio in your hands.</p>
              <p className="lp-intro-body">
                Logic Pro for iPad puts a complete pro recording studio at your fingertips with
                Multi-Touch instruments, Apple Pencil precision, and round-trip compatibility with
                Mac.
              </p>
            </div>
            <div className="lp-ipad-pillars">
              <div className="lp-ipad-pillar">Multi-Touch Play Surfaces</div>
              <div className="lp-ipad-pillar">Apple Pencil Precision</div>
              <div className="lp-ipad-pillar">Plug-in Tiles</div>
              <div className="lp-ipad-pillar">Browser</div>
              <div className="lp-ipad-pillar">Round-Trip Compatibility</div>
            </div>
          </div>
        </section>

        {/* 11. Music Creation with Apple */}
        <section className="lp-ecosystem-section">
          <div className="container-content">
            <h2 className="lp-section-title">Music Creation with Apple</h2>
            <div className="lp-ecosystem-grid">
              <div className="lp-eco-card">
                <h3>Mac</h3>
                <p>Unmatched performance with Apple silicon for massive track counts and plug-ins.</p>
                <a href="/us/shop/goto/buy_mac" className="link-blue" onClick={(e) => { e.preventDefault(); onNavigate('/us/shop/goto/buy_mac'); }}>
                  Shop Mac ›
                </a>
              </div>
              <div className="lp-eco-card">
                <h3>iPad</h3>
                <p>Produce anywhere with Multi-Touch Play Surfaces and Apple Pencil.</p>
                <a href="/us/shop/goto/buy_ipad" className="link-blue" onClick={(e) => { e.preventDefault(); onNavigate('/us/shop/goto/buy_ipad'); }}>
                  Shop iPad ›
                </a>
              </div>
              <div className="lp-eco-card">
                <h3>Apple Store</h3>
                <p>Explore accessories, audio gear, and ways to save on your next setup.</p>
                <a href="/us/shop/goto/store" className="link-blue" onClick={(e) => { e.preventDefault(); onNavigate('/us/shop/goto/store'); }}>
                  Shop Store ›
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Questions? Answers. */}
        <section id="faq" className="lp-faq-section">
          <div className="container-content">
            <h2 className="lp-section-title">Questions? Answers.</h2>
            <div className="lp-faq-list">
              {FAQ_ITEMS.map((item) => {
                const isOpen = !!openFaqs[item.q];
                return (
                  <div key={item.q} className={`lp-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <h3>
                      <button
                        type="button"
                        className="lp-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(item.q)}
                      >
                        <span>{item.q}</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="lp-faq-chevron" aria-hidden="true">
                          <polyline points={isOpen ? '3,10 8,5 13,10' : '3,6 8,11 13,6'} />
                        </svg>
                      </button>
                    </h3>
                    <div className="lp-faq-answer">{item.a}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Off-screen / accessible drawer content for Plug-Ins and Sounds & MainStage */}
      <div className="sr-only" aria-hidden="true">
        <h2>Plug-Ins and Sounds</h2>
        <h3>Instruments</h3>
        <p>Vintage keyboards, Alchemy, Sculpture, and Studio Strings.</p>
        <h3>Effects</h3>
        <p>Space Designer, ChromaVerb, Vintage EQ, and Phat FX.</p>
        <h3>Sound Library</h3>
        <p>Royalty-free Apple Loops, Producer Packs, and patches.</p>
        <h2>MainStage</h2>
        <h3>Custom Setups</h3>
        <p>Turn your Mac into a live rig with Logic Pro instruments and effects.</p>
        <h3>Your Studio Sound</h3>
        <p>Bring studio patches and mixes straight to the stage.</p>
        <h3>Performing</h3>
        <p>Switch patches seamlessly with MIDI foot controllers.</p>
      </div>

      {/* Detail Modal */}
      {modalContent && (
        <div className="lp-modal-backdrop" onClick={() => setModalContent(null)}>
          <div
            className="lp-modal"
            role="dialog"
            aria-label={modalContent.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lp-modal-close"
              aria-label="Close modal"
              onClick={() => setModalContent(null)}
            >
              ✕
            </button>
            <h2 className="lp-modal-title">{modalContent.title}</h2>
            <div className="lp-modal-body">
              {modalContent.sections.map((sec) => (
                <div key={sec.heading} className="lp-modal-block">
                  <h3>{sec.heading}</h3>
                  <p>{sec.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer
        theme="dark"
        breadcrumbs={['Logic Pro']}
        footnotes={LOGIC_FOOTNOTES}
        regionLabel={isIndia ? 'India' : 'United States'}
        onNavigate={onNavigate}
      />
    </div>
  );
}
