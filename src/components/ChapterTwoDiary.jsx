import { motion } from 'framer-motion';

/**
 * Animated burgundy "Chapter 02" diary component that rests on the study table,
 * lifts into center focus, opens its cover in 3D into a two-page open book,
 * and reveals the Game 2 introduction.
 */
export default function ChapterTwoDiary({
  stage, // 'table' | 'focus' | 'opening' | 'open' | 'entering'
  shouldReduceMotion,
  onGoBack,
  onStartGame2,
}) {
  const isResting = stage === 'table';
  const isOpeningOrOpen =
    stage === 'opening' || stage === 'open' || stage === 'entering';
  const isOpen = stage === 'open' || stage === 'entering';
  const isEntering = stage === 'entering';

  return (
    <motion.section
      className="diary-scene"
      aria-label="Chapter 02 — The Next Chapter"
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, x: '-16vw', y: '25vh', scale: 0.44 }
      }
      animate={
        isResting
          ? { opacity: 1, x: '-16vw', y: '25vh', scale: 0.44 }
          : isEntering
          ? shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, x: '-8vw', y: 0, scale: 1.45 }
          : { opacity: 1, x: 0, y: 0, scale: 1 }
      }
      exit={{ opacity: 0, scale: 0.96 }}
      transition={
        shouldReduceMotion
          ? { duration: 0.15 }
          : isEntering
          ? { duration: 0.82, ease: [0.4, 0, 0.2, 1] }
          : {
              type: 'spring',
              stiffness: 95,
              damping: 19,
              mass: 1,
            }
      }
    >
      <div
        className={`diary-book ${
          isOpeningOrOpen ? 'diary-book--spread' : ''
        } ${isOpen ? 'diary-book--open' : ''}`}
      >
        {/* Burgundy leather outer backing visible around the open pages */}
        <div className="diary-leather-back" aria-hidden="true" />

        {/* Right Open Page (Game 2 Intro) */}
        <div className="diary-inside">
          <div className="diary-spine-shadow" aria-hidden="true" />

          <motion.div
            className="diary-content"
            initial={false}
            animate={{
              opacity: isOpen ? 1 : 0,
              y: isOpen ? 0 : 12,
            }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="diary-eyebrow">CHAPTER 02</p>
            <h1 className="diary-heading">
              Ready for another little adventure?
            </h1>
            <p className="diary-description">
              Every beautiful memory has another chapter waiting to be
              discovered.
            </p>

            <div className="diary-divider" aria-hidden="true">
              <span>✦</span>
            </div>

            <h2 className="diary-section-title">The Next Chapter</h2>
            <p className="diary-supporting">Something special awaits...</p>

            <div className="diary-actions">
              <button
                type="button"
                className="quiz-btn quiz-btn--secondary diary-btn-back"
                onClick={onGoBack}
                disabled={isEntering}
              >
                ← Go Back
              </button>
              <button
                type="button"
                className="quiz-btn quiz-btn--primary diary-btn-start"
                onClick={onStartGame2}
                disabled={isEntering}
              >
                Start Game 2 ♡
              </button>
            </div>
          </motion.div>

          {/* Turning page sheet that flips from right to left while zooming into Game 2 */}
          {isEntering && !shouldReduceMotion && (
            <motion.div
              className="diary-turning-page"
              aria-hidden="true"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: -162 }}
              transition={{ duration: 0.78, ease: [0.4, 0, 0.2, 1] }}
            />
          )}
        </div>

        {/* Front Burgundy Cover -> flips open to become the Left Open Page */}
        <motion.div
          className="diary-cover"
          initial={false}
          animate={{
            rotateY: isOpeningOrOpen ? -180 : 0,
          }}
          transition={{
            rotateY: {
              duration: shouldReduceMotion ? 0.01 : 0.95,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
        >
          {/* Closed Front Cover */}
          <div className="diary-cover__front">
            <div className="diary-cover__spine" aria-hidden="true" />
            <div className="diary-cover__frame">
              <span className="diary-cover__ornament">✦</span>
              <p className="diary-cover__kicker">OUR LITTLE UNIVERSE</p>
              <h2 className="diary-cover__title">Chapter 02</h2>
              <p className="diary-cover__sub">The Next Chapter</p>
              <span className="diary-cover__heart">♡</span>
            </div>
          </div>

          {/* Left Open Page (visible once cover flips open) */}
          <div className="diary-cover__back">
            <div className="diary-left-page">
              <div className="diary-left-page__spine" aria-hidden="true" />
              <div className="diary-left-page__inner">
                <span className="diary-left-page__tag">OUR STORY · 2027</span>
                <p className="diary-left-page__quote">
                  &ldquo;Every memory with you is a page I never want to stop
                  turning.&rdquo;
                </p>
                <div className="diary-left-page__line" aria-hidden="true" />
                <span className="diary-left-page__heart">♡</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
