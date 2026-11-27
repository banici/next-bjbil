'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { CarMake } from './carMakesData';
import './carMakeSelection.css';

interface Props {
  makes: CarMake[];
}

export default function CarMakeContent({ makes }: Props) {
  const [activeMake, setActiveMake] = useState<string | null>(null);
  const [hoveredMake, setHoveredMake] = useState<string | null>(null);
  const [bookingVisibleFor, setBookingVisibleFor] = useState<string | null>(null);
  const firstSectionRef = useRef<HTMLElement | null>(null);
  
  const selected = makes.find(m => m.id === activeMake) ?? null;
  const bookingVisible = activeMake !== null && bookingVisibleFor === activeMake;

  useEffect(() => {
    const section = firstSectionRef.current;
    if (!section || !activeMake) return;

    const mobile = window.matchMedia('(max-width: 48rem)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const height = window.innerHeight;

      // Use the same scroll threshold in both directions.
      const visible = mobile.matches && rect.top < height * 0.35;
      setBookingVisibleFor(visible ? activeMake : null);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(section);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    mobile.addEventListener('change', scheduleUpdate);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      mobile.removeEventListener('change', scheduleUpdate);
    };
  }, [activeMake]);

  const handleSelect = (id: string) => {
    setActiveMake(prev => (prev === id ? null : id));
  };

  return (
    <div className="cm-content">
      <noscript>
        <style>{`.cm-info-panel[hidden] { display: block; }`}</style>
      </noscript>

      {/* Desktop card grid */}
      <div className="cm-cards" role="list" aria-label="Välj bilmärke">
        {makes.map(make => (
          <button
            key={make.id}
            role="listitem"
            className={`cm-card ${activeMake === make.id ? 'active' : ''} ${
              hoveredMake && hoveredMake !== make.id ? 'dimmed' : ''
            }`}
            onClick={() => handleSelect(make.id)}
            onMouseEnter={() => setHoveredMake(make.id)}
            onMouseLeave={() => setHoveredMake(null)}
            aria-controls={`cm-panel-${make.id}`}
            aria-pressed={activeMake === make.id}
            aria-label={`Visa information om ${make.label}`}
            >
            <div className="cm-card-img-wrapper">
              <Image
                src={make.heroImage}
                alt={make.heroAlt}
                fill
                loading='eager'
                sizes="(max-width: 48rem) 100vw, 25vw"
                className="cm-card-img"
                quality={85}
              />
              <div className="cm-card-overlay" aria-hidden="true" />
            </div>
            <div className="cm-card-label">
              <h2>{make.label}</h2>
              <p>{make.tagline}</p>
              <span className="cm-card-cta" aria-hidden="true">
                {activeMake === make.id ? 'Stäng ▴' : 'Läs mer ▾'}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Mobile swipe carousel */}
      <MobileCarousel makes={makes} onSelect={setActiveMake} activeMake={activeMake} />

      {/* Render every brand in the initial HTML; selection only controls visibility. */}
      {makes.map(make => (
        <div
          key={make.id}
          hidden={activeMake !== make.id}
          className="cm-info-panel"
          id={`cm-panel-${make.id}`}
          aria-label={`Information om ${make.label}`}
        >
          {/* Sub-section tag links */}
          <nav className="cm-tag-nav" aria-label={`${make.label} sektioner`}>
            {make.sections.map(sec => (
              <a key={sec.id} href={`#${sec.anchorId}`} className="cm-tag">
                {sec.heading.replace(' Service', '').replace(' service', '')}
              </a>
            ))}
          </nav>

          {/* Sections */}
          {make.sections.map((sec, index) => (
            <article ref={index === 0 && activeMake === make.id ? firstSectionRef : undefined} key={sec.id} className="cm-section" id={sec.anchorId}>
              <h3 className="cm-section-heading">{sec.heading}</h3>
              <div className="cm-section-body">
                {sec.imageSrc && (
                  <div className="cm-section-img-wrapper">
                    <Image
                      src={sec.imageSrc}
                      alt={sec.imageAlt}
                      fill
                      loading='lazy'
                      sizes="(max-width: 48rem) 100vw, 40vw"
                      className="cm-section-img"
                      quality={85}
                    />
                  </div>
                )}
                <div className="cm-section-text">
                  <p className="cm-section-intro">{sec.intro}</p>
                  <p className="cm-offer-title">{sec.offerTitle}:</p>
                  <div className="cm-offer-underline" aria-hidden="true" />
                  <ul className="cm-offer-list">
                    {sec.offers.map((offer, i) => (
                      <li key={i}>{offer}</li>
                    ))}
                  </ul>
                  <p className="cm-closing">{sec.closing}</p>
                </div>
              </div>
            </article>
          ))}

          <div className="cm-panel-cta">
            <Link href="/booking" className="cm-btn-primary">
              Boka service för {make.label}
            </Link>
            <p className="cm-contact-note">
              Har du frågor? <Link href="/kontakt.html">Kontakta oss.</Link>
            </p>
          </div>
        </div>
      ))}
      {selected && (
        <nav
          className={`cm-mobile-booking${bookingVisible ? ' is-visible' : ''}`}
          aria-label={`Bokning och kontakt för ${selected.label}`}
          aria-hidden={!bookingVisible}
          inert={!bookingVisible}
        >
          <Link href="/booking" className="cm-btn-primary">
            Boka service för {selected.label}
          </Link>
          <Link href="/kontakt.html" className="cm-mobile-contact">
            Kontakta oss
          </Link>
        </nav>
      )}
    </div>
  );
}

/* ── Mobile carousel ── */
function MobileCarousel({
  makes,
  onSelect,
  activeMake,
}: {
  makes: CarMake[];
  onSelect: (id: string) => void;
  activeMake: string | null;
}) {
  const [touchStartX, setTouchStartX] = useState(0);

  const index = Math.max(0, makes.findIndex(make => make.id === activeMake));
  const total = makes.length;
  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  const prev = () => {
    onSelect(makes[prevIndex].id);
  };

  const next = () => {
    onSelect(makes[nextIndex].id);
  };

  const handleTouchStart = (e: React.TouchEvent) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff < -50) next();
    else if (diff > 50) prev();
  };

  const getClass = (i: number) => {
    if (i === index) return 'cm-carousel-item active';
    if (i === prevIndex) return 'cm-carousel-item prev';
    if (i === nextIndex) return 'cm-carousel-item next';
    return 'cm-carousel-item hidden';
  };

  return (
    <div
      className="cm-mobile-carousel"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Välj bilmärke (svep)"
      role="region"
    >
      <button className="cm-carousel-arrow left" onClick={prev} aria-label="Föregående bilmärke">
        <svg width="12" height="20" viewBox="0 0 12 20" fill="none" aria-hidden="true">
          <path d="M10 2L2 10L10 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </button>

      <div className="cm-carousel-track">
        {makes.map((make, i) => (
          <button
            key={make.id}
            className={getClass(i)}
            onClick={() => onSelect(make.id)}
            aria-pressed={activeMake === make.id}
            aria-label={make.label}
          >
            <Image
              src={make.heroImage}
              alt={make.heroAlt}
              fill
              sizes="80vw"
              className="cm-carousel-img"
              quality={80}
            />
            <div className="cm-carousel-label" aria-hidden="true">
              <span>{make.label}</span>
            </div>
          </button>
        ))}
      </div>

      <button className="cm-carousel-arrow right" onClick={next} aria-label="Nästa bilmärke">
        <svg width="12" height="20" viewBox="0 0 12 20" fill="none" aria-hidden="true">
          <path d="M2 2L10 10L2 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </button>

      <div className="cm-carousel-dots" role="tablist" aria-label="Bilmärke navigation">
        {makes.map((make, i) => (
          <button
            key={make.id}
            role="tab"
            aria-selected={i === index}
            aria-label={make.label}
            className={`cm-dot ${i === index ? 'active' : ''}`}
            onClick={() => onSelect(make.id)}
          />
        ))}
      </div>
    </div>
  );
}
