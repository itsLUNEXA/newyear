import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { GAME2_MEMORIES } from '../data/game2Memories';
import '../styles/game1.css';
import '../styles/game2.css';

const GAME2_DONE_KEY = 'our-little-universe-game2-completed';
const GAME2_SCORE_KEY = 'our-little-universe-game2-score';

function BotanicalLeafShadow({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 260 280"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M240 20C195 62 152 120 120 190"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M210 52C168 38 134 52 118 82C155 90 188 78 210 52Z"
        fill="currentColor"
      />
      <path
        d="M185 88C214 114 218 148 198 176C174 150 170 116 185 88Z"
        fill="currentColor"
      />
      <path
        d="M168 106C124 92 88 108 72 142C112 150 146 134 168 106Z"
        fill="currentColor"
      />
      <path
        d="M148 146C178 172 182 206 162 234C138 208 134 174 148 146Z"
        fill="currentColor"
      />
      <path
        d="M134 166C92 156 58 172 44 206C82 212 114 196 134 166Z"
        fill="currentColor"
      />
    </svg>
  );
}

function DriedFlowerSprig() {
  return (
    <svg
      className="g2-dried-flowers"
      viewBox="0 0 90 130"
      fill="none"
      aria-hidden="true"
    >
      {/* Stems */}
      <path
        d="M66 122C56 96 48 72 42 36"
        stroke="#9a8d73"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M52 84C38 68 30 56 22 40"
        stroke="#9a8d73"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M55 92C66 76 72 64 76 48"
        stroke="#9a8d73"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Tiny white baby's-breath blossoms */}
      {[
        [42, 34, 6],
        [34, 24, 5],
        [52, 26, 5.5],
        [22, 38, 5.5],
        [16, 48, 4.5],
        [30, 48, 4.5],
        [75, 46, 5],
        [66, 38, 4.5],
        [44, 56, 5],
        [62, 62, 4.5],
      ].map(([cx, cy, r], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={r} fill="#fffdf8" stroke="#dfd3bf" strokeWidth="0.9" />
          <circle cx={cx} cy={cy} r={r * 0.35} fill="#e8d6b3" />
        </g>
      ))}
    </svg>
  );
}

function MemoryPhoto({ memory, index, shouldReduceMotion }) {
  const [hasError, setHasError] = useState(false);
  const memoryNumber = String(index + 1).padStart(2, '0');

  return (
    <div className="g2-collage-stage">
      {/* Vintage newspaper clipping partially visible behind Polaroid */}
      <div className="g2-newspaper-clipping" aria-hidden="true">
        <div className="g2-newspaper-lines">
          <span className="g2-news-head">THE DAILY CHRONICLE</span>
          <span className="g2-news-line" />
          <span className="g2-news-line g2-news-line--short" />
          <span className="g2-news-line" />
          <span className="g2-news-line" />
          <span className="g2-news-line g2-news-line--short" />
        </div>
      </div>

      {/* Straight Polaroid filling the left page */}
      <motion.figure
        className="g2-polaroid"
        initial={
          shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.15 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Wooden clip at the top */}
        <div className="g2-wooden-clip" aria-hidden="true">
          <div className="g2-wooden-clip__top" />
          <div className="g2-wooden-clip__grip" />
        </div>

        {/* Floral washi tape diagonally at top-left */}
        <span className="g2-floral-tape" aria-hidden="true" />

        <div className="g2-polaroid__frame">
          {!hasError ? (
            <img
              src={memory.photo}
              alt={memory.photoPlaceholderTitle}
              loading="lazy"
              className="g2-polaroid__img"
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="game2-polaroid__placeholder">
              <span className="game2-polaroid__icon" aria-hidden="true">
                ♡
              </span>
              <p className="game2-polaroid__ph-title">
                {memory.photoPlaceholderTitle}
              </p>
              <p className="game2-polaroid__ph-hint">
                {memory.photoPlaceholderHint}
              </p>
            </div>
          )}
        </div>

        <figcaption className="g2-polaroid__caption">
          Memory {memoryNumber} ♡
        </figcaption>

        {/* Dried white flowers + beige masking tape near bottom-left */}
        <div className="g2-flower-cluster" aria-hidden="true">
          <DriedFlowerSprig />
          <span className="g2-masking-tape" />
        </div>
      </motion.figure>
    </div>
  );
}

export default function Game2() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const totalQuestions = GAME2_MEMORIES.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const currentMemory = GAME2_MEMORIES[currentIndex];
  const selectedKey = answers[currentMemory.id] || null;

  const score = GAME2_MEMORIES.reduce(
    (acc, item) => acc + (answers[item.id] === item.correctKey ? 1 : 0),
    0
  );
  const scoreDegrees = (score / totalQuestions) * 360;

  const handleSelectOption = (key) => {
    setAnswers((prev) => ({
      ...prev,
      [currentMemory.id]: key,
    }));
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!selectedKey) return;
    if (currentIndex < totalQuestions - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    } else {
      try {
        window.localStorage.setItem(GAME2_DONE_KEY, 'true');
        window.localStorage.setItem(GAME2_SCORE_KEY, String(score));
      } catch {
        // Ignore storage errors in restricted environments
      }
      setIsFinished(true);
    }
  };

  const handleReplay = () => {
    setAnswers({});
    setDirection(-1);
    setCurrentIndex(0);
    setIsFinished(false);
  };

  const pageTurnVariants = {
    enter: (dir) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir > 0 ? 24 : -24,
            rotateY: dir > 0 ? 6 : -6,
          },
    center: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: {
        duration: shouldReduceMotion ? 0.15 : 0.42,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: (dir) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir > 0 ? -20 : 20,
            rotateY: dir > 0 ? -6 : 6,
            transition: { duration: 0.22, ease: 'easeIn' },
          },
  };

  return (
    <div className="g2-pastel-page">
      {/* Subtle botanical leaf shadows & minimal golden sparkles */}
      <BotanicalLeafShadow className="g2-leaf-shadow g2-leaf-shadow--tr" />
      <BotanicalLeafShadow className="g2-leaf-shadow g2-leaf-shadow--bl" />

      <div className="g2-bg-accents" aria-hidden="true">
        <span className="g2-bg-heart" style={{ top: '14%', left: '7%' }}>
          ♡
        </span>
        <span className="g2-bg-sparkle" style={{ top: '36%', right: '7%' }}>
          ✦
        </span>
        <span className="g2-bg-sparkle" style={{ bottom: '12%', left: '6%' }}>
          ✦
        </span>
        <span className="g2-bg-sparkle" style={{ bottom: '13%', right: '14%' }}>
          ✦
        </span>
      </div>

      <main className="g2-container">
        <div className="g2-top-nav">
          <button
            type="button"
            className="g2-back-pill"
            onClick={() => navigate('/memories')}
          >
            ← Back to Our Memories
          </button>
        </div>

        <motion.header
          className="g2-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="g2-eyebrow">GAME 2 · PHOTO MEMORY QUIZ ♡</p>
          <h1 className="g2-title">Guess the Memory</h1>
          <p className="g2-subtitle">
            Every photograph holds a little piece of our story...
          </p>
        </motion.header>

        {!isFinished ? (
          <motion.div
            className="g2-scrapbook-wrap"
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Dusty pink hardcover with golden metal corner protectors */}
            <div className="g2-hardcover">
              <span className="g2-corner g2-corner--tl" aria-hidden="true" />
              <span className="g2-corner g2-corner--tr" aria-hidden="true" />
              <span className="g2-corner g2-corner--bl" aria-hidden="true" />
              <span className="g2-corner g2-corner--br" aria-hidden="true" />

              {/* Subtle layered paper edges behind the main pages */}
              <div className="g2-paper-stack g2-paper-stack--left" aria-hidden="true" />
              <div className="g2-paper-stack g2-paper-stack--right" aria-hidden="true" />

              <section
                className="g2-book-pages"
                aria-label={`Memory ${currentIndex + 1} of ${totalQuestions}`}
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentMemory.id}
                    custom={direction}
                    variants={pageTurnVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="g2-spread"
                  >
                    {/* LEFT PAGE: Photograph Collage */}
                    <div className="g2-page g2-page--left">
                      <div className="g2-page-stitch" aria-hidden="true" />
                      <div className="g2-spine-shadow-left" aria-hidden="true" />

                      <div className="g2-ribbon-label">
                        MEMORY {currentIndex + 1} OF {totalQuestions}
                      </div>

                      <MemoryPhoto
                        memory={currentMemory}
                        index={currentIndex}
                        shouldReduceMotion={Boolean(shouldReduceMotion)}
                      />
                    </div>

                    {/* Center Binding Spine */}
                    <div className="g2-center-spine" aria-hidden="true" />

                    {/* RIGHT PAGE: Stamp, Ruled Question Paper, Torn Answer Cards */}
                    <div className="g2-page g2-page--right">
                      <div className="g2-page-stitch" aria-hidden="true" />
                      <div className="g2-spine-shadow-right" aria-hidden="true" />

                      <div className="g2-stamp-row">
                        <span className="g2-vintage-stamp">
                          GUESS THE MOMENT ♡
                        </span>
                      </div>

                      {/* Ruled Notebook Paper Question */}
                      <div className="g2-ruled-paper">
                        <span className="g2-ruled-margin" aria-hidden="true" />
                        <h2 className="g2-question-text">
                          {currentMemory.question}
                        </h2>
                        <svg
                          className="g2-question-heart"
                          viewBox="0 0 32 30"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M16 26.5C16 26.5 4 18.2 4 9.8C4 5.9 7 3 10.6 3C13 3 15 4.3 16 6.3C17 4.3 19 3 21.4 3C25 3 28 5.9 28 9.8C28 18.2 16 26.5 16 26.5Z"
                            stroke="#C78696"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>

                      {/* Vertically Stacked Torn-Paper Answer Cards */}
                      <div
                        className="g2-options-list"
                        role="radiogroup"
                        aria-label={currentMemory.question}
                      >
                        {currentMemory.options.map((opt) => {
                          const isSelected = selectedKey === opt.key;
                          return (
                            <motion.button
                              key={opt.key}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              className={`g2-torn-option ${
                                isSelected ? 'g2-torn-option--selected' : ''
                              }`}
                              onClick={() => handleSelectOption(opt.key)}
                              whileHover={
                                shouldReduceMotion ? undefined : { y: -2 }
                              }
                              whileTap={
                                shouldReduceMotion ? undefined : { scale: 0.99 }
                              }
                            >
                              {isSelected && (
                                <span
                                  className="g2-option-mini-heart"
                                  aria-hidden="true"
                                >
                                  ♥
                                </span>
                              )}
                              <span className="g2-option-badge">{opt.key}</span>
                              <span className="g2-option-label">
                                {opt.label}
                              </span>
                              {isSelected && (
                                <span
                                  className="g2-option-check"
                                  aria-hidden="true"
                                >
                                  ✓
                                </span>
                              )}
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Navigation */}
                      <div className="g2-nav-actions">
                        <button
                          type="button"
                          className="quiz-btn quiz-btn--secondary"
                          onClick={handlePrevious}
                          disabled={currentIndex === 0}
                        >
                          ← Back
                        </button>

                        <button
                          type="button"
                          className="quiz-btn quiz-btn--primary"
                          onClick={handleNext}
                          disabled={!selectedKey}
                        >
                          {currentIndex === totalQuestions - 1
                            ? 'FINISH QUIZ ♡'
                            : 'Next →'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </section>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="g2-scrapbook-wrap"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="g2-hardcover">
              <span className="g2-corner g2-corner--tl" aria-hidden="true" />
              <span className="g2-corner g2-corner--tr" aria-hidden="true" />
              <span className="g2-corner g2-corner--bl" aria-hidden="true" />
              <span className="g2-corner g2-corner--br" aria-hidden="true" />

              <section
                className="g2-results-page result-card"
                aria-label="Game 2 Completion"
              >
                <div className="g2-page-stitch" aria-hidden="true" />

                <div
                  className="result-ring"
                  style={{ '--score-deg': `${scoreDegrees}deg` }}
                  aria-label={`Your Memory Score: ${score} out of ${totalQuestions}`}
                >
                  <div className="result-ring__inner">
                    <span className="result-ring__score">
                      {score}/{totalQuestions}
                    </span>
                    <span className="result-ring__label">memories ♡</span>
                  </div>
                </div>

                <div className="game2-results-header">
                  <h2 className="result-heading">
                    EVERY PICTURE HAS A STORY...
                  </h2>
                  <p className="game2-score-banner">
                    Your Memory Score: {score} / {totalQuestions}
                  </p>
                  <p
                    className="result-supporting"
                    style={{ maxWidth: '580px', margin: '0 auto' }}
                  >
                    You&apos;ve revisited five little moments from our journey.
                    Some were easy to remember, and some needed a little
                    guessing. But every single one holds a special place in our
                    story.
                  </p>
                </div>

                <div className="result-actions">
                  <button
                    type="button"
                    className="quiz-btn quiz-btn--primary"
                    onClick={() => navigate('/reward-2')}
                  >
                    Claim Your Reward →
                  </button>
                  <button
                    type="button"
                    className="quiz-btn quiz-btn--secondary"
                    onClick={handleReplay}
                  >
                    Replay Quiz
                  </button>
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
