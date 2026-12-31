import { Fragment, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import TrainCoach from '../components/TrainCoach';
import MemoryDetailModal from '../components/MemoryDetailModal';
import { FeltLocomotive } from '../components/WoolCloudScene';
import { useBackgroundMusic } from '../context/BackgroundMusicContext';
import { MEMORY_TRAIN_STOPS } from '../data/memoryTrainStops';
import '../styles/game1.css';
import '../styles/memoryTrain.css';

export default function MemoryTrainPage() {
  const navigate = useNavigate();
  const { pauseForCoach, resumeFromCoach } = useBackgroundMusic();
  const trackRef = useRef(null);
  const scrollPosRef = useRef(0);
  const audioRef = useRef(null);
  const [selectedStop, setSelectedStop] = useState(null);
  const [isAutoMoving, setIsAutoMoving] = useState(true);

  // Play coach song while its memory popup is open (pausing global site BGM); resume BGM on close/unmount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }

    const isYouTube =
      typeof selectedStop?.audio === 'string' &&
      (selectedStop.audio.includes('youtube.com') ||
        selectedStop.audio.includes('youtu.be'));

    if (selectedStop?.audio) {
      pauseForCoach();
      if (!isYouTube) {
        const audio = new window.Audio(selectedStop.audio);
        audio.loop = true;
        audio.volume = 0.7;
        audioRef.current = audio;
        audio.play().catch(() => {
          // Ignore autoplay restrictions if browser blocks playback
        });
      }
    } else {
      resumeFromCoach();
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
      resumeFromCoach();
    };
  }, [selectedStop, pauseForCoach, resumeFromCoach]);

  // Seamless infinite loop cruise after slow right-side entrance
  useEffect(() => {
    const el = trackRef.current;
    if (!el || !isAutoMoving || selectedStop) return undefined;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    scrollPosRef.current = el.scrollLeft;
    let rafId = null;

    const step = () => {
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        scrollPosRef.current += 1.6;
        if (scrollPosRef.current >= halfWidth) {
          scrollPosRef.current -= halfWidth;
        }
        el.scrollLeft = scrollPosRef.current;
      }
      rafId = window.requestAnimationFrame(step);
    };

    const startTimer = window.setTimeout(() => {
      scrollPosRef.current = el.scrollLeft;
      rafId = window.requestAnimationFrame(step);
    }, 3600);

    return () => {
      window.clearTimeout(startTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isAutoMoving, selectedStop]);

  const handleScrollTrack = (direction) => {
    setIsAutoMoving(false);
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 320,
      behavior: 'smooth',
    });
    window.setTimeout(() => setIsAutoMoving(true), 2500);
  };

  return (
    <div className="train-page page-enter">
      <main className="train-container">
        <div className="train-top-bar">
          <button
            type="button"
            className="game1-back-btn"
            onClick={() => navigate('/reward-2')}
          >
            ← Back to Your 3 Wishes
          </button>
        </div>

        <header className="train-intro">
          <div className="train-eyebrow-row">
            <span className="train-ticket-eyebrow">OUR MEMORY TRAIN ♡</span>
          </div>
          <h1 className="train-title">Every Stop Has a Story</h1>
          <p className="train-subtitle">
            Different places, countless memories, and one beautiful journey that
            belongs to us.
          </p>
        </header>

        <div className="train-controls">
          <div className="train-controls__btns">
            <button
              type="button"
              className="train-scroll-btn"
              onClick={() => handleScrollTrack(-1)}
              aria-label="Scroll train left"
            >
              ←
            </button>
            <button
              type="button"
              className="train-scroll-btn"
              onClick={() => handleScrollTrack(1)}
              aria-label="Scroll train right"
            >
              →
            </button>
          </div>
        </div>

        {/* Full-Bleed Continuous Looping Railway Journey */}
        <div className="train-cloud-stage">
          <section
            ref={trackRef}
            className="railway-viewport"
            aria-label="Our Memory Train Journey"
            onTouchStart={() => setIsAutoMoving(false)}
          >
            <div className="railway-line">
              <motion.div
                className="train-consist"
                initial={{ x: '85vw', opacity: 1 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 4.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {[0, 1].map((copyIdx) => (
                  <Fragment key={copyIdx}>
                    {copyIdx === 1 && (
                      <span className="coach-coupling" aria-hidden="true" />
                    )}
                    <FeltLocomotive />
                    {MEMORY_TRAIN_STOPS.map((stop, idx) => (
                      <Fragment key={`${copyIdx}-${stop.id}`}>
                        <span className="coach-coupling" aria-hidden="true" />
                        <div
                          onMouseEnter={() => setIsAutoMoving(false)}
                          onMouseLeave={() => setIsAutoMoving(true)}
                        >
                          <TrainCoach
                            stop={stop}
                            index={idx}
                            onSelect={setSelectedStop}
                          />
                        </div>
                      </Fragment>
                    ))}

                    {/* Final Connected Achievements Coach */}
                    <span className="coach-coupling" aria-hidden="true" />
                    <div
                      onMouseEnter={() => setIsAutoMoving(false)}
                      onMouseLeave={() => setIsAutoMoving(true)}
                    >
                      <button
                        type="button"
                        className="coach-card coach-card--achievements"
                        onClick={() => navigate('/hackathons')}
                        aria-label="Open Our Hackathon Memories"
                      >
                        <span className="coach-card__top-pill">NEXT STOP ♡</span>

                        <div className="coach-card__inner-stitch coach-card__inner-stitch--achievements">
                          <p className="coach-ach__lead">
                            &ldquo;Sirf masti ke liye hi thodi ghume hain, baby...&rdquo;
                          </p>
                          <h2 className="coach-ach__main">
                            Come, let&apos;s revisit all the achievements we made together. ❤️
                          </h2>
                          <span className="coach-ach__cta">
                            Our Achievements →
                          </span>
                        </div>

                        <div className="coach-card__wheels" aria-hidden="true">
                          <span className="coach-wheel">
                            <span className="coach-wheel__heart">♡</span>
                          </span>
                          <span className="coach-wheel">
                            <span className="coach-wheel__heart">♡</span>
                          </span>
                        </div>
                      </button>
                    </div>
                  </Fragment>
                ))}
              </motion.div>

              {/* Continuous Railway Track */}
              <div className="railway-track" aria-hidden="true">
                <div className="railway-track__rail" />
                <div className="railway-track__sleepers" />
              </div>
            </div>
          </section>
        </div>

        <div className="train-footer-actions">
          <button
            type="button"
            className="quiz-btn quiz-btn--secondary"
            onClick={() => navigate('/memories')}
          >
            Return to Our Memories ♡
          </button>
        </div>
      </main>

      <MemoryDetailModal
        stop={selectedStop}
        onClose={() => setSelectedStop(null)}
      />
    </div>
  );
}
