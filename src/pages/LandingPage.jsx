import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  BOTTOM_RIGHT_FILM_FRAMES,
  INNER_RIGHT_FILM_FRAMES,
  RIGHT_FILM_FRAMES,
  TOP_LEFT_FILM_FRAMES,
} from '../data/filmstripVideos';
import '../styles/landing.css';

const STARS = [
  { top: '7%', left: '10%', size: 2, dur: '3.8s', delay: '0.2s' },
  { top: '12%', left: '26%', size: 3, dur: '4.6s', delay: '1.1s' },
  { top: '9%', left: '46%', size: 2, dur: '3.4s', delay: '0.6s' },
  { top: '15%', left: '66%', size: 3, dur: '5.1s', delay: '1.8s' },
  { top: '8%', left: '84%', size: 2, dur: '4.1s', delay: '0.4s' },
  { top: '22%', left: '16%', size: 2, dur: '4.9s', delay: '2.2s' },
  { top: '24%', left: '38%', size: 2, dur: '3.6s', delay: '0.9s' },
  { top: '20%', left: '58%', size: 3, dur: '4.4s', delay: '1.5s' },
  { top: '28%', left: '78%', size: 2, dur: '5.4s', delay: '0.7s' },
  { top: '34%', left: '91%', size: 3, dur: '3.9s', delay: '1.3s' },
];

const PETALS = [
  { left: '8%', dur: '12s', delay: '0s', size: 10 },
  { left: '22%', dur: '15s', delay: '2.5s', size: 8 },
  { left: '39%', dur: '13s', delay: '4.2s', size: 11 },
  { left: '58%', dur: '14s', delay: '1.4s', size: 9 },
  { left: '76%', dur: '16s', delay: '3.6s', size: 10 },
  { left: '90%', dur: '12.5s', delay: '0.8s', size: 8 },
];

const TIMELINE_MEMORIES = [
  {
    id: 'tl-1',
    photo: '/images/gallery-01.jpg',
    date: 'Early 2026',
    location: 'Where It Started',
    caption: 'The day everything started.',
  },
  {
    id: 'tl-2',
    photo: '/images/gallery-02.jpg',
    date: 'Spring 2026',
    location: 'Golden Afternoon',
    caption: 'One of our favourite days.',
  },
  {
    id: 'tl-3',
    photo: '/images/gallery-03.jpg',
    date: 'Summer 2026',
    location: 'City Wanders',
    caption: 'Random moments, endless laughter.',
  },
  {
    id: 'tl-4',
    photo: '/images/gallery-04.jpg',
    date: 'Autumn 2026',
    location: 'Under Evening Skies',
    caption: "Those conversations we'll never forget.",
  },
  {
    id: 'tl-5',
    photo: '/images/gallery-05.jpg',
    date: 'Winter 2026',
    location: 'Our Little Universe',
    caption: 'A memory worth keeping forever.',
  },
];

const MOMENTS_VIDEOS = [
  ...TOP_LEFT_FILM_FRAMES,
  ...RIGHT_FILM_FRAMES,
  ...INNER_RIGHT_FILM_FRAMES,
  ...BOTTOM_RIGHT_FILM_FRAMES,
].map((clip, idx) => ({
  ...clip,
  layout: idx % 3 === 0 ? 'polaroid' : idx % 3 === 1 ? 'rotated' : 'filmstrip',
  tilt:
    idx % 4 === 0
      ? '-2.2deg'
      : idx % 4 === 1
      ? '2deg'
      : idx % 4 === 2
      ? '-1.4deg'
      : '1.8deg',
  date: '2026',
}));

const JOURNEY_MILESTONES = [
  {
    id: 'jm-1',
    year: '2026 · CHAPTER I',
    date: 'First Steps',
    photo: '/images/train-stop-11.jpg',
    caption: 'Where our spontaneous outings began.',
  },
  {
    id: 'jm-2',
    year: '2026 · CHAPTER II',
    date: 'Building Together',
    photo: '/images/hackathon-01.jpg',
    caption: 'Late nights, prototypes, and teamwork.',
  },
  {
    id: 'jm-3',
    year: '2026 · CHAPTER III',
    date: 'Everyday Magic',
    photo: '/images/train-stop-04.jpg',
    caption: 'Quiet benches, sketches, and endless talks.',
  },
  {
    id: 'jm-4',
    year: '2027 · NEW HORIZON',
    date: 'Stepping Ahead',
    photo: '/images/hero-2027-fairytale.jpg',
    caption: 'Walking hand in hand into everything ahead.',
  },
];

function PhotoWithPlaceholder({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div className={`lp-photo-fallback ${className}`}>
        <span>♡</span>
        <p>{alt}</p>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 700], [0, 90]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % MOMENTS_VIDEOS.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex(
          (prev) => (prev - 1 + MOMENTS_VIDEOS.length) % MOMENTS_VIDEOS.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  const activeLightbox =
    lightboxIndex !== null ? MOMENTS_VIDEOS[lightboxIndex] : null;

  return (
    <div className="lp-universe">
      {/* =========================================================
          1. HERO SECTION (100vh)
         ========================================================= */}
      <section id="home" className="lp-hero">
        <motion.div
          className="lp-hero-bg"
          style={shouldReduceMotion ? undefined : { y: heroBgY }}
          aria-hidden="true"
        />
        <div className="lp-hero-scrim" aria-hidden="true" />

        {/* Twinkling Stars & Gentle Falling Petals */}
        <div className="lp-sky-effects" aria-hidden="true">
          {STARS.map((s, idx) => (
            <span
              key={idx}
              className="lp-star"
              style={{
                top: s.top,
                left: s.left,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDuration: s.dur,
                animationDelay: s.delay,
              }}
            />
          ))}
          {PETALS.map((p, idx) => (
            <span
              key={idx}
              className="lp-petal"
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size * 1.4}px`,
                animationDuration: p.dur,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>

        {/* Top Navigation */}
        <nav className="lp-nav" aria-label="Primary Navigation">
          <button
            type="button"
            className="lp-logo"
            onClick={() => scrollToSection('home')}
          >
            us ♡
          </button>

          <div className="lp-nav-links">
            <button type="button" onClick={() => scrollToSection('home')}>
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('our-memories')}
            >
              Our Memories
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('our-journey')}
            >
              Our Journey
            </button>
            <button type="button" onClick={() => scrollToSection('our-future')}>
              Our Future
            </button>
          </div>

          <button
            type="button"
            className="lp-nav-cta"
            onClick={() => navigate('/memories')}
          >
            Let&apos;s Go ♡
          </button>
        </nav>

        {/* Hero Corner CTAs (bottom-right) */}
        <motion.div
          className="lp-hero-corner-actions"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="lp-btn lp-btn--gold"
            onClick={() => scrollToSection('our-future')}
          >
            Step Into 2027 →
          </button>
          <button
            type="button"
            className="lp-btn lp-btn--glass"
            onClick={() => scrollToSection('our-memories')}
          >
            Relive Our Memories ♡
          </button>
        </motion.div>

        <button
          type="button"
          className="lp-scroll-cue"
          onClick={() => scrollToSection('our-memories')}
          aria-label="Scroll to memory timeline"
        >
          <span>Our Journey So Far</span>
          <span className="lp-scroll-arrow" aria-hidden="true">
            ⌄
          </span>
        </button>
      </section>

      {/* =========================================================
          2. INTERACTIVE MEMORY TIMELINE (2026)
         ========================================================= */}
      <section id="our-memories" className="lp-section lp-timeline-section">
        <div className="lp-section-inner">
          <motion.header
            className="lp-section-head"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="lp-eyebrow">2026 · MEMORY TIMELINE</p>
            <h2 className="lp-heading">
              From Everything We&apos;ve Been...
            </h2>
            <p className="lp-lead">
              Every step along this pathway holds a little piece of our 2026.
            </p>
          </motion.header>

          <div className="lp-timeline">
            <div className="lp-timeline-line" aria-hidden="true" />
            {TIMELINE_MEMORIES.map((item, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <motion.article
                  key={item.id}
                  className={`lp-tl-item ${
                    isRight ? 'lp-tl-item--right' : 'lp-tl-item--left'
                  }`}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: 0.06 }}
                >
                  <span className="lp-tl-node" aria-hidden="true">
                    ✦
                  </span>
                  <div className="lp-tl-card">
                    <div className="lp-tl-photo-wrap">
                      <PhotoWithPlaceholder
                        src={item.photo}
                        alt={item.caption}
                        className="lp-tl-photo"
                      />
                    </div>
                    <div className="lp-tl-meta">
                      <span className="lp-tl-date">{item.date}</span>
                      {item.location && (
                        <span className="lp-tl-loc">· {item.location}</span>
                      )}
                    </div>
                    <p className="lp-tl-caption">{item.caption}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. OUR LITTLE MOMENTS (Mixed Layout + Lightbox)
         ========================================================= */}
      <section className="lp-section lp-moments-section">
        <div className="lp-section-inner">
          <motion.header
            className="lp-section-head"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="lp-eyebrow">OUR LITTLE MOMENTS</p>
            <h2 className="lp-heading">
              Some moments deserve to stay forever.
            </h2>
          </motion.header>

          <div className="lp-moments-grid lp-moments-grid--videos">
            {MOMENTS_VIDEOS.map((clip, idx) => (
              <motion.button
                key={clip.id}
                type="button"
                className={`lp-moment-card lp-moment-card--${clip.layout}`}
                style={{ '--card-tilt': clip.tilt }}
                onClick={() => setLightboxIndex(idx)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 6) * 0.04 }}
                whileHover={
                  shouldReduceMotion ? undefined : { y: -6, rotate: 0 }
                }
              >
                {clip.layout === 'filmstrip' && (
                  <span className="lp-film-sprockets" aria-hidden="true" />
                )}
                <div className="lp-moment-photo-wrap">
                  <video
                    src={clip.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="lp-moment-photo"
                  />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. OUR JOURNEY (Storybook 2026 -> 2027)
         ========================================================= */}
      <section id="our-journey" className="lp-section lp-journey-section">
        <div className="lp-section-inner">
          <motion.header
            className="lp-section-head"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="lp-eyebrow">2026 → 2027</p>
            <h2 className="lp-heading">Our Journey</h2>
            <p className="lp-lead">
              A storybook path from yesterday&apos;s memories to tomorrow&apos;s
              horizon.
            </p>
          </motion.header>

          <div className="lp-journey-track">
            {JOURNEY_MILESTONES.map((m, idx) => (
              <motion.article
                key={m.id}
                className="lp-milestone"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <span className="lp-milestone-tag">{m.year}</span>
                <div className="lp-milestone-photo-wrap">
                  <PhotoWithPlaceholder
                    src={m.photo}
                    alt={m.caption}
                    className="lp-milestone-photo"
                  />
                </div>
                <p className="lp-milestone-date">{m.date}</p>
                <p className="lp-milestone-caption">{m.caption}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. THE FUTURE / 2027
         ========================================================= */}
      <section id="our-future" className="lp-section lp-future-section">
        <div className="lp-future-glow" aria-hidden="true" />
        <div className="lp-section-inner lp-future-inner">
          <motion.div
            className="lp-arch-2027"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <svg
              className="lp-arch-svg"
              viewBox="0 0 280 180"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M36 168 V96 C36 42, 82 14, 140 14 C198 14, 244 42, 244 96 V168"
                stroke="url(#archGold)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M52 168 V100 C52 54, 90 28, 140 28 C190 28, 228 54, 228 100 V168"
                stroke="rgba(244, 220, 173, 0.45)"
                strokeWidth="1.5"
              />
              <defs>
                <linearGradient id="archGold" x1="36" y1="14" x2="244" y2="168">
                  <stop offset="0%" stopColor="#f4dcad" />
                  <stop offset="50%" stopColor="#e8a88c" />
                  <stop offset="100%" stopColor="#f4dcad" />
                </linearGradient>
              </defs>
            </svg>
            <span className="lp-arch-year">2027</span>
          </motion.div>

          <p className="lp-eyebrow">TO EVERYTHING WE&apos;LL BECOME</p>
          <h2 className="lp-heading">Here&apos;s to Everything Ahead...</h2>
          <p className="lp-future-text">
            New dreams, new adventures, countless laughs and a thousand more
            memories to create together.
          </p>
        </div>
      </section>

      {/* =========================================================
          6. FINAL LETTER
         ========================================================= */}
      <section className="lp-section lp-letter-section">
        <div className="lp-section-inner">
          <motion.article
            className="lp-letter-card"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <p className="lp-letter-eyebrow">A NOTE FOR YOU ✦</p>
            <h2 className="lp-letter-heading">One Last Thing...</h2>

            <div className="lp-letter-body">
              <p>
                Thank you for being part of my 2026. For every laugh, every
                random conversation, every little moment and every memory that
                became special just because we shared it.
              </p>
              <p>
                As we step into 2027, I hope we keep creating beautiful memories,
                chasing dreams and making the most of every moment.
              </p>
              <p>Here&apos;s to us and everything still waiting ahead. ♡</p>
            </div>

            <div className="lp-letter-cta">
              <button
                type="button"
                className="lp-btn lp-btn--gold"
                onClick={() => navigate('/memories')}
              >
                Forever More →
              </button>
            </div>
          </motion.article>
        </div>
      </section>

      {/* =========================================================
          FULL-SCREEN LIGHTBOX
         ========================================================= */}
      <AnimatePresence>
        {activeLightbox && (
          <motion.div
            className="lp-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightbox.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              className="lp-lightbox-card"
              initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lp-lightbox-close"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
              >
                ✕
              </button>
              <div className="lp-lightbox-img-wrap">
                <video
                  key={activeLightbox.src}
                  src={activeLightbox.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="lp-lightbox-img"
                />
              </div>
              <div className="lp-lightbox-footer">
                <button
                  type="button"
                  className="lp-lightbox-nav"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + MOMENTS_VIDEOS.length) %
                        MOMENTS_VIDEOS.length
                    )
                  }
                  aria-label="Previous video"
                >
                  ←
                </button>
                <div className="lp-lightbox-meta">
                  <p>Our Little Moments ♡</p>
                </div>
                <button
                  type="button"
                  className="lp-lightbox-nav"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % MOMENTS_VIDEOS.length
                    )
                  }
                  aria-label="Next video"
                >
                  →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
