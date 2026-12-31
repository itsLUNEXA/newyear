import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HACKATHONS } from '../data/hackathons';
import '../styles/game1.css';
import '../styles/hackathons.css';

export default function HackathonDetailPage() {
  const navigate = useNavigate();
  const { houseId } = useParams();
  const shouldReduceMotion = useReducedMotion();

  const currentIndex = Math.max(
    0,
    HACKATHONS.findIndex((h) => h.id === houseId)
  );
  const hackathon = HACKATHONS[currentIndex] || HACKATHONS[0];
  const nextHackathon =
    currentIndex < HACKATHONS.length - 1 ? HACKATHONS[currentIndex + 1] : null;

  const [isFlipped, setIsFlipped] = useState(false);
  const paperRef = useRef(null);
  const inkRef = useRef(null);
  const sigRef = useRef(null);
  const [noteFontSize, setNoteFontSize] = useState(20);

  // Reset to Front whenever navigating between stations
  useEffect(() => {
    setIsFlipped(false);
  }, [hackathon.id]);

  // Auto-fit back note font size so the text fills the paper completely without empty space
  useLayoutEffect(() => {
    const paper = paperRef.current;
    const ink = inkRef.current;
    const sig = sigRef.current;
    if (!paper || !ink) return undefined;

    const fitText = () => {
      const sigHeight = sig ? sig.offsetHeight + 12 : 40;
      const maxTextHeight = paper.clientHeight - sigHeight;
      if (maxTextHeight <= 40) return;

      let low = 12;
      let high = 36;
      let best = 14;

      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        ink.style.fontSize = `${mid}px`;
        if (ink.scrollHeight <= maxTextHeight) {
          best = mid;
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }

      setNoteFontSize(best);
    };

    fitText();
    const observer = new ResizeObserver(fitText);
    observer.observe(paper);
    return () => observer.disconnect();
  }, [hackathon.id, hackathon.caption, isFlipped]);

  const toggleFlip = () => setIsFlipped((prev) => !prev);

  return (
    <div className="hk-detail-page page-enter">
      <main className="hk-detail-container">
        {/* Top-left Back Pill */}
        <div className="hk-detail-top">
          <button
            type="button"
            className="hk-detail-back-pill"
            onClick={() => navigate('/hackathons')}
          >
            ← <span aria-hidden="true">♡</span> Back to Our Hackathon Memories
          </button>
        </div>

        {/* Modest Editorial Header */}
        <header className="hk-detail-header">
          <p className="hk-detail-breadcrumb">
            STATION {hackathon.houseNumber} // HACKATHON {hackathon.houseNumber} ♡
          </p>
          <h1 className="hk-detail-title">
            {hackathon.name || `Hackathon ${hackathon.houseNumber}`}
          </h1>
          <p className="hk-detail-subtitle">
            {hackathon.subtitle ||
              'A little chapter of late nights, ideas, teamwork, and building together.'}
          </p>
        </header>

        {/* Interactive 3D Flip-Over Polaroid Card */}
        <section
          className="hk-flip-stage"
          aria-label={`Hackathon ${hackathon.houseNumber} Flip-Over Memory Card`}
        >
          <div
            className="hk-flip-perspective"
            onClick={toggleFlip}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip();
              }
            }}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? 'Showing back note. Click to flip to front Polaroid.'
                : 'Showing front Polaroid. Click to flip to back note.'
            }
          >
            <motion.div
              className="hk-flip-inner"
              initial={false}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {/* FRONT: Retro Polaroid Photo Card */}
              <div className="hk-flip-face hk-flip-face--front">
                <div className="hk-polaroid-photo-wrap">
                  {hackathon.photo ? (
                    <img
                      src={hackathon.photo}
                      alt={
                        hackathon.name || `Hackathon ${hackathon.houseNumber}`
                      }
                      className="hk-polaroid-img"
                    />
                  ) : (
                    <div className="hk-polaroid-empty">
                      <span aria-hidden="true">♡</span>
                      <p>Photograph {hackathon.houseNumber}</p>
                    </div>
                  )}
                  {hackathon.dateStamp && (
                    <span className="hk-polaroid-date">
                      {hackathon.dateStamp}
                    </span>
                  )}
                </div>

                <p className="hk-polaroid-caption">
                  {hackathon.frontCaption ||
                    `Hackathon ${hackathon.houseNumber} ♡`}
                </p>
              </div>

              {/* BACK: Lined Vintage Cream Paper with Washi Tape */}
              <div className="hk-flip-face hk-flip-face--back">
                <span className="hk-note-washi" aria-hidden="true" />
                <div className="hk-note-paper" ref={paperRef}>
                  <p
                    className="hk-note-ink"
                    ref={inkRef}
                    style={{ fontSize: `${noteFontSize}px` }}
                  >
                    {hackathon.caption || 'Personal memory note placeholder ♡'}
                  </p>
                  <p className="hk-note-signature" ref={sigRef}>
                    Station {hackathon.houseNumber} • Completed
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Flip Control & Side Indicator */}
          <div className="hk-flip-controls">
            <span
              className={`hk-side-tag ${!isFlipped ? 'hk-side-tag--active' : ''}`}
            >
              FRONT
            </span>
            <button
              type="button"
              className="hk-flip-btn"
              onClick={toggleFlip}
              aria-label="Flip memory card"
            >
              <span className="hk-flip-icon" aria-hidden="true">
                ⇌
              </span>
              <span>Click to flip</span>
            </button>
            <span
              className={`hk-side-tag ${isFlipped ? 'hk-side-tag--active' : ''}`}
            >
              BACK
            </span>
          </div>
        </section>

        {/* Bottom-right Next Station Navigation */}
        <div className="hk-detail-bottom">
          {nextHackathon ? (
            <button
              type="button"
              className="hk-detail-next-pill"
              onClick={() => navigate(`/hackathons/${nextHackathon.id}`)}
            >
              Next Station: Hackathon {nextHackathon.houseNumber} →
            </button>
          ) : (
            <button
              type="button"
              className="hk-detail-next-pill"
              onClick={() => navigate('/final-surprise')}
            >
              One Last Thing For You ❤️ →
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
