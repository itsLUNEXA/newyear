import Polaroid from '../components/Polaroid';
import GamePreview from '../components/GamePreview';
import { WELCOME_PHOTO } from '../data/memories';
import { GALLERY_PHOTOS } from '../data/galleryPhotos';
import '../styles/dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard page-enter">
      {/* Full-Screen Edge-to-Edge Background Memory Wall */}
      <div className="memory-wall-bg" aria-hidden="true">
        {GALLERY_PHOTOS.map((photo) => (
          <img
            key={photo.id}
            src={photo.src}
            alt=""
            loading="lazy"
            className="memory-wall-bg__photo"
            style={{
              '--w-top': photo.top,
              '--w-left': photo.left,
              '--w-width': photo.width,
              '--w-aspect': photo.aspect,
              '--w-pos': photo.pos,
              '--w-tilt': photo.tilt,
            }}
          />
        ))}
        <div className="memory-wall-bg__tint" />
      </div>

      {/* Scrapbook Corner Paper & Gingham Accents */}
      <div className="scrap-corner-cream" aria-hidden="true" />
      <div className="scrap-corner-gingham" aria-hidden="true" />

      {/* Top-right hand-drawn bow doodle */}
      <svg
        className="dash-doodle dash-doodle--bow-tr"
        viewBox="0 0 120 70"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M60 32 C42 10, 18 14, 26 30 C32 40, 52 36, 60 32 Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M60 32 C78 10, 102 14, 94 30 C88 40, 68 36, 60 32 Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M60 34 C50 48, 36 58, 22 62 M60 34 C72 48, 86 58, 100 62"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Left dried baby's-breath floral sprig */}
      <svg
        className="dash-doodle dash-doodle--sprig-left"
        viewBox="0 0 110 140"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 98 C34 86, 58 66, 86 38 M38 82 C44 62, 50 46, 54 28 M56 68 C74 68, 88 72, 100 66"
          stroke="rgba(244, 224, 206, 0.55)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {[
          [86, 36],
          [74, 44],
          [54, 26],
          [44, 42],
          [98, 64],
          [82, 72],
          [66, 52],
          [60, 82],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="3.2"
            fill="#f6e8d8"
            opacity="0.88"
          />
        ))}
      </svg>

      {/* Bottom-right double heart doodle */}
      <svg
        className="dash-doodle dash-doodle--hearts-br"
        viewBox="0 0 100 80"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M46 62 C46 62, 22 44, 24 28 C25 19, 34 16, 42 23 C45 26, 46 28, 46 28 C46 28, 47 26, 50 23 C58 16, 67 19, 68 28 C70 44, 46 62, 46 62 Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M66 56 C66 56, 48 42, 50 30 C51 23, 58 21, 64 27 C66 29, 66 30, 66 30 C66 30, 68 29, 70 27 C76 21, 83 23, 84 30 C86 42, 66 56, 66 56 Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>

      <main className="dashboard-container">
        {/* Section 1 — Welcome */}
        <section className="welcome-section" aria-labelledby="welcome-heading">
          <div className="welcome-text">
            <p className="welcome-label">A LITTLE LOOK BACK ♡</p>
            <div className="welcome-heading-row">
              <h1 id="welcome-heading" className="welcome-heading">
                Hey, My Favourite Person!
              </h1>
              <svg
                className="welcome-heading-heart"
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20 34 C20 34, 6 24, 6 14 C6 9, 10 6, 14.5 6 C17.5 6, 19.3 7.8, 20 10 C20.7 7.8, 22.5 6, 25.5 6 C30 6, 34 9, 34 14 C34 24, 20 34, 20 34 Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="welcome-copy">
              Three years, countless memories, a thousand little moments, and one
              story that means so much to me. Before we begin, let&apos;s take a
              little look back.
            </p>

            <div className="welcome-handwritten-flourish">
              <span>Our little universe, saved in pages ♡</span>
              <svg
                className="welcome-underline-svg"
                viewBox="0 0 240 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 12 Q118 2 236 9"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <div className="welcome-visual">
            <svg
              className="welcome-burst-tl"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 28 L4 14 M22 20 L18 6 M30 14 L36 8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <div className="welcome-polaroid-wrap">
              <Polaroid
                src={WELCOME_PHOTO.image}
                alt={WELCOME_PHOTO.alt}
                tilt="-2.4deg"
                aspect="4 / 4.6"
                objectPosition="58% 60%"
                rotate="180deg"
                tapeVariant="gold"
                tapePosition="top-center"
              />
            </div>

            <aside className="welcome-note-card" aria-label="Handwritten note">
              <p className="welcome-note-years">{WELCOME_PHOTO.caption}</p>
              <p className="welcome-note-text">{WELCOME_PHOTO.note} ♡</p>
            </aside>
          </div>
        </section>

        {/* Section 3 — Transition to Game 1 */}
        <GamePreview />

        {/* Section 4 — Footer */}
        <footer className="dashboard-footer">
          <div className="dashboard-footer__rule-row">
            <p className="dashboard-footer__line">
              Every little moment made our story special. ♡
            </p>
          </div>
          <p className="dashboard-footer__sub">
            Made with love, just for you — 2027
          </p>
        </footer>
      </main>
    </div>
  );
}
