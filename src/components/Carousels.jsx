import { useState, useRef, useEffect, useCallback } from 'react';
import { withBase } from '../utils/paths';

export function TechnicalFrame({ techTag, lines }) {
  return (
    <div className="dp-tech-frame" aria-hidden="true">
      <div className="dp-tech-topbar">
        <span className="dp-tech-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="dp-tech-tag">{techTag}</span>
      </div>
      <div className="dp-tech-body">
        {lines.map((line, i) => (
          <div key={i} className="dp-tech-line">
            <span className="dp-tech-prompt">›</span>
            <span>{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function KnowCarousel({ slides, variant = 'media' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const trackRef = useRef(null);
  const activeIndexRef = useRef(0);
  const isProgrammaticRef = useRef(false);
  const targetLeftRef = useRef(0);
  const scrollTimeoutRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex >= slides.length) {
      setActiveIndex(0);
    }
  }, [slides.length, activeIndex]);

  const releaseProgrammatic = useCallback(() => {
    isProgrammaticRef.current = false;
    clearTimeout(scrollTimeoutRef.current);
  }, []);

  const scrollToSlide = useCallback(
    (idx) => {
      const track = trackRef.current;
      if (!track || slides.length === 0) return;
      const clamped = Math.max(0, Math.min(slides.length - 1, idx));
      const slideEl = track.children[clamped];
      const firstEl = track.children[0];
      setActiveIndex(clamped);
      activeIndexRef.current = clamped;
      if (!slideEl) return;

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const baseLeft = firstEl ? firstEl.offsetLeft : 0;
      const targetLeft = Math.min(maxScroll, Math.max(0, slideEl.offsetLeft - baseLeft));

      isProgrammaticRef.current = true;
      targetLeftRef.current = targetLeft;
      clearTimeout(scrollTimeoutRef.current);

      track.scrollTo({
        left: targetLeft,
        behavior: 'smooth',
      });

      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticRef.current = false;
      }, 1100);
    },
    [slides.length]
  );

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    if (isProgrammaticRef.current) {
      if (Math.abs(track.scrollLeft - targetLeftRef.current) <= 2) {
        releaseProgrammatic();
      }
      return;
    }

    const children = Array.from(track.children);
    if (!children.length) return;
    const baseLeft = children[0].offsetLeft;
    const currentLeft = track.scrollLeft;

    let closestIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < children.length; i += 1) {
      const dist = Math.abs(children[i].offsetLeft - baseLeft - currentLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    }
    setActiveIndex(closestIdx);
  }, [releaseProgrammatic]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const onScrollEnd = () => {
      if (isProgrammaticRef.current) {
        releaseProgrammatic();
      }
    };
    track.addEventListener('scrollend', onScrollEnd);
    return () => track.removeEventListener('scrollend', onScrollEnd);
  }, [releaseProgrammatic]);

  useEffect(() => {
    if (!isPlaying || slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      const next = (activeIndexRef.current + 1) % slides.length;
      scrollToSlide(next);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying, slides.length, scrollToSlide]);

  useEffect(() => {
    return () => clearTimeout(scrollTimeoutRef.current);
  }, []);

  const onMouseDown = (e) => {
    const track = trackRef.current;
    if (!track) return;
    releaseProgrammatic();
    dragStateRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const onMouseMove = (e) => {
    const drag = dragStateRef.current;
    const track = trackRef.current;
    if (!drag.active || !track) return;
    const dx = e.pageX - drag.startX;
    if (Math.abs(dx) > 5) {
      drag.moved = true;
      releaseProgrammatic();
      track.scrollLeft = drag.startScrollLeft - dx;
    }
  };

  const endDrag = () => {
    dragStateRef.current.active = false;
  };

  return (
    <div className="dp-know-stage">
      <div
        ref={trackRef}
        className="dp-know-track"
        onScroll={handleScroll}
        onWheel={releaseProgrammatic}
        onTouchStart={releaseProgrammatic}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.title}
            className={`dp-know-slide ${variant === 'tech' ? 'dp-know-tech-slide' : ''} ${
              idx === activeIndex ? 'is-active' : ''
            }`}
            onClick={() => {
              if (!dragStateRef.current.moved) {
                scrollToSlide(idx);
              }
            }}
          >
            {variant === 'tech' ? (
              <div className="dp-know-tech-body">
                <span className="dp-alloy-badge">{slide.tag}</span>
                <div className="dp-know-tech-lines">
                  {slide.lines.map((l, i) => (
                    <div key={i} className="dp-alloy-term-line">
                      <span className="dp-tech-prompt">›</span>
                      <span>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <img src={withBase(slide.src)} alt={slide.alt} className="dp-know-img" draggable={false} />
                <div className="dp-know-scrim" />
              </>
            )}
            <p className="dp-know-caption">{slide.caption}</p>
          </div>
        ))}
      </div>

      <div className="dp-know-pill-bar">
        <button
          type="button"
          className="dp-know-nav-btn"
          aria-label="Previous slide"
          disabled={slides.length <= 1}
          onClick={() => scrollToSlide((activeIndex - 1 + slides.length) % slides.length)}
        >
          ‹
        </button>
        <div className="dp-know-dots" role="tablist" aria-label="Slide pagination">
          {slides.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Slide ${idx + 1}: ${s.title}`}
              className={`dp-know-dot ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => scrollToSlide(idx)}
            />
          ))}
        </div>
        <button
          type="button"
          className="dp-know-nav-btn"
          aria-label="Next slide"
          disabled={slides.length <= 1}
          onClick={() => scrollToSlide((activeIndex + 1) % slides.length)}
        >
          ›
        </button>
        <button
          type="button"
          className="dp-know-play-btn"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          onClick={() => setIsPlaying((p) => !p)}
        >
          {isPlaying ? '❚❚' : '▶'}
        </button>
      </div>
    </div>
  );
}

export function CardCarousel({ cards }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(cards.length > 1);
  const isProgrammaticRef = useRef(false);
  const targetLeftRef = useRef(0);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    if (activeIndex >= cards.length) {
      setActiveIndex(0);
    }
  }, [cards.length, activeIndex]);

  const releaseProgrammatic = useCallback(() => {
    isProgrammaticRef.current = false;
    clearTimeout(scrollTimeoutRef.current);
  }, []);

  const updateEdgeState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < maxScroll - 4);

    if (isProgrammaticRef.current) {
      if (Math.abs(track.scrollLeft - targetLeftRef.current) <= 2) {
        releaseProgrammatic();
      }
      return;
    }

    const children = Array.from(track.children);
    if (!children.length) return;
    const baseLeft = children[0].offsetLeft;
    let closestIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < children.length; i += 1) {
      const dist = Math.abs(children[i].offsetLeft - baseLeft - track.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    }
    setActiveIndex(closestIdx);
  }, [releaseProgrammatic]);

  useEffect(() => {
    updateEdgeState();
    window.addEventListener('resize', updateEdgeState);
    const track = trackRef.current;
    const onScrollEnd = () => {
      if (isProgrammaticRef.current) {
        releaseProgrammatic();
      }
    };
    track?.addEventListener('scrollend', onScrollEnd);
    return () => {
      window.removeEventListener('resize', updateEdgeState);
      track?.removeEventListener('scrollend', onScrollEnd);
      clearTimeout(scrollTimeoutRef.current);
    };
  }, [updateEdgeState, releaseProgrammatic]);

  const scrollToCard = (idx) => {
    const track = trackRef.current;
    if (!track || cards.length === 0) return;
    const clamped = Math.max(0, Math.min(cards.length - 1, idx));
    const cardEl = track.children[clamped];
    const firstEl = track.children[0];
    if (!cardEl || !firstEl) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const targetLeft = Math.min(maxScroll, Math.max(0, cardEl.offsetLeft - firstEl.offsetLeft));

    setActiveIndex(clamped);
    isProgrammaticRef.current = true;
    targetLeftRef.current = targetLeft;
    clearTimeout(scrollTimeoutRef.current);

    track.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });

    scrollTimeoutRef.current = setTimeout(() => {
      isProgrammaticRef.current = false;
    }, 1100);
  };

  const scrollByCard = (dir) => {
    const nextIdx = Math.max(0, Math.min(cards.length - 1, activeIndex + dir));
    scrollToCard(nextIdx);
  };

  return (
    <div className="dp-carousel-wrap">
      <div
        className="dp-carousel-track"
        ref={trackRef}
        onScroll={updateEdgeState}
        onWheel={releaseProgrammatic}
        onTouchStart={releaseProgrammatic}
      >
        {cards.map((card) => (
          <article key={card.title} className="dp-feature-card">
            {card.img ? (
              <div className="dp-card-media">
                <img src={withBase(card.img)} alt={card.alt || card.title} />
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
      <div className="dp-carousel-controls">
        <div className="dp-card-dots" role="tablist" aria-label="Feature cards">
          {cards.map((card, idx) => (
            <button
              key={card.title}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Card ${idx + 1}: ${card.title}`}
              className={`dp-know-dot ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => scrollToCard(idx)}
            />
          ))}
        </div>
        <div className="dp-carousel-btns">
          <button
            type="button"
            className="dp-circle-btn"
            aria-label="Previous"
            disabled={!canPrev}
            onClick={() => scrollByCard(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="dp-circle-btn"
            aria-label="Next"
            disabled={!canNext}
            onClick={() => scrollByCard(1)}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
