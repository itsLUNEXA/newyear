import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ChapterTwoDiary from '../components/ChapterTwoDiary';
import { REWARD_LETTER } from '../data/letter';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import '../styles/game1.css';
import '../styles/reward.css';

const GAME1_STORAGE_KEY = 'our-little-universe-game1';
const CHALLENGE_UNLOCKED_KEY = `${GAME1_STORAGE_KEY}-challenge-unlocked`;

function getGame1Score(locationState) {
  if (typeof locationState?.score === 'number') {
    return locationState.score;
  }
  try {
    const raw = window.sessionStorage.getItem(GAME1_STORAGE_KEY);
    if (!raw) return 5;
    const saved = JSON.parse(raw);
    const answers = saved?.answers ?? {};
    return QUIZ_QUESTIONS.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctKey ? 1 : 0),
      0
    );
  } catch {
    return 5;
  }
}

function isChallengeAlreadyUnlocked() {
  try {
    return window.sessionStorage.getItem(CHALLENGE_UNLOCKED_KEY) === 'true';
  } catch {
    return false;
  }
}

export default function RewardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const sequenceTimersRef = useRef([]);

  const score = getGame1Score(location.state);
  const isPassing = score >= 3;

  const [challengeUnlocked, setChallengeUnlocked] = useState(
    () => isPassing || isChallengeAlreadyUnlocked()
  );
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

  /**
   * Study room sequence stages:
   * 'table' | 'lifted' | 'letter' | 'letter-closing' | 'envelope-returning'
   * | 'diary-table' | 'diary-focus' | 'diary-opening' | 'diary-open'
   */
  const [sceneStage, setSceneStage] = useState(() =>
    shouldReduceMotion ? 'lifted' : 'table'
  );
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const [cameFromChallenge, setCameFromChallenge] = useState(false);

  const clearSequenceTimers = () => {
    sequenceTimersRef.current.forEach((id) => window.clearTimeout(id));
    sequenceTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearSequenceTimers();
  }, []);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setChallengeUnlocked(true);
          try {
            window.sessionStorage.setItem(CHALLENGE_UNLOCKED_KEY, 'true');
          } catch {
            // Ignore storage errors
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Lift envelope from wooden table to center after a short delay
  useEffect(() => {
    if (!challengeUnlocked) return undefined;
    if (shouldReduceMotion) {
      if (sceneStage === 'table') setSceneStage('lifted');
      return undefined;
    }
    if (sceneStage !== 'table') return undefined;

    const timer = window.setTimeout(() => {
      setSceneStage('lifted');
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [challengeUnlocked, shouldReduceMotion, sceneStage]);

  const handleResetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft(60);
  };

  const formattedTimer = `${String(Math.floor(secondsLeft / 60)).padStart(
    2,
    '0'
  )}:${String(secondsLeft % 60).padStart(2, '0')}`;

  const handleEnvelopeClick = () => {
    if (envelopeOpening || sceneStage !== 'lifted') {
      if (sceneStage === 'table') setSceneStage('lifted');
      return;
    }
    setEnvelopeOpening(true);
    const delay = shouldReduceMotion ? 120 : 680;
    const id = window.setTimeout(() => {
      setSceneStage('letter');
      setEnvelopeOpening(false);
    }, delay);
    sequenceTimersRef.current.push(id);
  };

  const handleCloseLetter = () => {
    clearSequenceTimers();
    setEnvelopeOpening(false);
    setSceneStage('table');
  };

  const scheduleStep = (fn, delayMs) => {
    const id = window.setTimeout(fn, delayMs);
    sequenceTimersRef.current.push(id);
  };

  const handleContinueFromLetter = () => {
    clearSequenceTimers();
    setCameFromChallenge(false);
    if (shouldReduceMotion) {
      setSceneStage('diary-open');
      return;
    }

    // 1. Slide letter back into envelope & close flap
    setSceneStage('letter-closing');
    scheduleStep(() => {
      // 2. Envelope returns to the wooden table
      setSceneStage('envelope-returning');
    }, 550);
    scheduleStep(() => {
      // 3. Camera pans gently towards the closed burgundy diary on the table
      setSceneStage('diary-table');
    }, 1350);
    scheduleStep(() => {
      // 4. Diary lifts into center focus showing "Chapter 02"
      setSceneStage('diary-focus');
    }, 2200);
    scheduleStep(() => {
      // 5. Diary cover opens smoothly in 3D
      setSceneStage('diary-opening');
    }, 3150);
    scheduleStep(() => {
      // 6. Game 2 introduction fades in
      setSceneStage('diary-open');
    }, 3850);
  };

  const handleContinueFromChallenge = () => {
    clearSequenceTimers();
    setCameFromChallenge(true);
    setChallengeUnlocked(true);
    if (shouldReduceMotion) {
      setSceneStage('diary-open');
      return;
    }
    setSceneStage('diary-table');
    scheduleStep(() => setSceneStage('diary-focus'), 650);
    scheduleStep(() => setSceneStage('diary-opening'), 1550);
    scheduleStep(() => setSceneStage('diary-open'), 2200);
  };

  const handleGoBackFromDiary = () => {
    clearSequenceTimers();
    if (cameFromChallenge) {
      setChallengeUnlocked(false);
      setSceneStage('table');
      return;
    }
    setSceneStage('letter');
  };

  const handleStartGame2 = () => {
    clearSequenceTimers();
    setSceneStage('diary-entering');
    const delay = shouldReduceMotion ? 160 : 820;
    scheduleStep(() => navigate('/game-2'), delay);
  };

  const isDiaryPhase = sceneStage.startsWith('diary-');
  const isEnvelopeVisible =
    sceneStage === 'table' ||
    sceneStage === 'lifted' ||
    sceneStage === 'letter-closing' ||
    sceneStage === 'envelope-returning';

  const isFocused =
    !challengeUnlocked ||
    (sceneStage !== 'table' && sceneStage !== 'diary-table');

  // Subtle camera pan towards the left side of the study table for the burgundy diary
  const bgAnimate = shouldReduceMotion
    ? {
        scale: 1,
        x: '0%',
        filter: isFocused ? 'blur(4px)' : 'blur(0px)',
      }
    : sceneStage === 'diary-table'
    ? {
        scale: 1.07,
        x: '3.5%',
        filter: 'blur(1.5px)',
      }
    : {
        scale: isFocused ? 1.06 : 1,
        x: isDiaryPhase ? '2.5%' : '0%',
        filter: isFocused ? 'blur(6px)' : 'blur(0px)',
      };

  const diaryStageMap = {
    'diary-table': 'table',
    'diary-focus': 'focus',
    'diary-opening': 'opening',
    'diary-open': 'open',
    'diary-entering': 'entering',
  };

  return (
    <div className="study-reward-page">
      {/* Study Room Background (envelope-free) with camera pan, zoom & soft blur */}
      <motion.div
        className="study-room-bg"
        aria-hidden="true"
        animate={bgAnimate}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Soft dim overlay when focused */}
      <motion.div
        className="study-room-dim"
        aria-hidden="true"
        animate={{ opacity: isFocused ? 1 : 0.08 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      />

      <main className="study-reward-main">
        <div className="reward-top-bar">
          <button
            type="button"
            className="game1-back-btn study-back-btn"
            onClick={() => navigate('/game-1')}
          >
            ← Back to Quiz Results
          </button>
        </div>

        {!challengeUnlocked ? (
          <div className="study-center-stage">
            <section
              className="reward-intro-card reward-intro-card--challenge"
              aria-labelledby="challenge-title"
            >
              <p className="reward-intro__eyebrow">
                OOPS... A LITTLE CHALLENGE FIRST! ♡
              </p>
              <h1 id="challenge-title" className="reward-intro__title">
                Say Something Straight For 1 Minute About Me!
              </h1>
              <p className="reward-intro__desc">
                Looks like you missed a few memories! To unlock your little
                surprise, speak non-stop for 60 seconds about me — no pauses, no
                cheating! ♡
              </p>

              <div className="challenge-timer" aria-live="polite">
                {formattedTimer}
              </div>

              <div className="challenge-controls">
                <button
                  type="button"
                  className="reward-intro__btn"
                  onClick={() => setTimerRunning((prev) => !prev)}
                >
                  {timerRunning
                    ? 'Pause Timer'
                    : secondsLeft < 60
                    ? 'Resume Timer'
                    : 'Start 1-Minute Timer ♡'}
                </button>
                <button
                  type="button"
                  className="challenge-btn-ghost"
                  onClick={handleResetTimer}
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="challenge-btn-ghost"
                  onClick={handleContinueFromChallenge}
                >
                  Continue Our Story →
                </button>
              </div>
            </section>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {isEnvelopeVisible && (
              <motion.section
                key="envelope-scene"
                className="study-envelope-scene"
                aria-label="Study Desk Envelope"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.3 } }}
              >
                {/* Header fades in when envelope is lifted */}
                <motion.header
                  className="study-reward-header"
                  initial={false}
                  animate={{
                    opacity: sceneStage === 'lifted' ? 1 : 0,
                    y: sceneStage === 'lifted' ? 0 : -12,
                  }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="study-reward-eyebrow">A LITTLE REWARD FOR YOU ♡</p>
                  <h1 className="study-reward-title">
                    Because You Are My Favourite Memory...
                  </h1>
                </motion.header>

                {/* Interactive Blush Pink Envelope */}
                <motion.div
                  className="study-envelope-anchor"
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          y: '27vh',
                          scale: 0.42,
                          rotateX: 28,
                        }
                  }
                  animate={
                    sceneStage === 'table' || sceneStage === 'envelope-returning'
                      ? {
                          y: '27vh',
                          scale: 0.42,
                          rotateX: 28,
                        }
                      : {
                          y: '0vh',
                          scale: 1,
                          rotateX: 0,
                        }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : {
                          type: 'spring',
                          stiffness: 105,
                          damping: 19,
                          mass: 0.95,
                        }
                  }
                >
                  <button
                    type="button"
                    className={`study-envelope-btn ${
                      envelopeOpening ? 'study-envelope-btn--opening' : ''
                    }`}
                    onClick={handleEnvelopeClick}
                    aria-label={
                      sceneStage === 'table'
                        ? 'Lift envelope from study table'
                        : 'Click the burgundy heart wax seal to open your letter'
                    }
                  >
                    <div className="study-envelope">
                      {/* Soft inner letter peeking up as flap opens / slides back */}
                      <motion.div
                        className="study-envelope__letter-peek"
                        aria-hidden="true"
                        animate={
                          envelopeOpening
                            ? { y: -42, opacity: 1 }
                            : sceneStage === 'letter-closing'
                            ? { y: 0, opacity: 0.95 }
                            : { y: 0, opacity: 0.92 }
                        }
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <span className="study-envelope__peek-text">
                          For You, Shiv ♡
                        </span>
                      </motion.div>

                      {/* Envelope pocket */}
                      <div className="study-envelope__pocket" aria-hidden="true" />

                      {/* Animated 3D Flap */}
                      <motion.div
                        className="study-envelope__flap-wrap"
                        aria-hidden="true"
                        initial={false}
                        animate={{
                          rotateX:
                            envelopeOpening || sceneStage === 'letter-closing'
                              ? envelopeOpening
                                ? 175
                                : 0
                              : 0,
                        }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="study-envelope__flap" />
                      </motion.div>

                      {/* Burgundy Heart-Shaped Wax Seal */}
                      <motion.span
                        className="study-wax-seal"
                        aria-hidden="true"
                        animate={
                          envelopeOpening
                            ? { scale: 0.6, opacity: 0 }
                            : { scale: 1, opacity: 1 }
                        }
                        whileHover={
                          sceneStage === 'lifted' && !shouldReduceMotion
                            ? { scale: 1.08 }
                            : undefined
                        }
                        transition={{ duration: 0.3 }}
                      >
                        <svg
                          viewBox="0 0 64 64"
                          className="study-wax-seal__svg"
                          fill="none"
                        >
                          <path
                            d="M32 4C39 4 44 7 49 10C54 13 59 18 60 25C61 32 58 38 56 44C54 50 49 56 42 58C36 60 29 61 23 58C16 56 10 51 7 44C4 37 4 29 6 22C8 15 14 10 21 7C25 5 28 4 32 4Z"
                            fill="url(#waxGrad)"
                            stroke="rgba(237, 215, 170, 0.72)"
                            strokeWidth="1.6"
                          />
                          <circle
                            cx="32"
                            cy="32"
                            r="20"
                            stroke="rgba(255, 240, 232, 0.25)"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M32 43.5C32 43.5 20.5 35.6 20.5 27.6C20.5 23.8 23.4 21 26.9 21C29.1 21 31 22.1 32 23.9C33 22.1 34.9 21 37.1 21C40.6 21 43.5 23.8 43.5 27.6C43.5 35.6 32 43.5 32 43.5Z"
                            fill="#f8e6ea"
                            stroke="rgba(237, 215, 170, 0.75)"
                            strokeWidth="1"
                          />
                          <defs>
                            <radialGradient
                              id="waxGrad"
                              cx="0"
                              cy="0"
                              r="1"
                              gradientUnits="userSpaceOnUse"
                              gradientTransform="translate(24 22) rotate(52) scale(42)"
                            >
                              <stop stopColor="#942b46" />
                              <stop offset="0.65" stopColor="#6a1d30" />
                              <stop offset="1" stopColor="#48101f" />
                            </radialGradient>
                          </defs>
                        </svg>
                      </motion.span>
                    </div>
                  </button>

                  {/* Soft table shadow */}
                  <motion.div
                    className="study-envelope-shadow"
                    aria-hidden="true"
                    animate={{
                      opacity:
                        sceneStage === 'table' ||
                        sceneStage === 'envelope-returning'
                          ? 0.55
                          : 0.25,
                      scale:
                        sceneStage === 'table' ||
                        sceneStage === 'envelope-returning'
                          ? 1
                          : 0.88,
                    }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.div>

                <motion.p
                  className="study-envelope-hint"
                  animate={{ opacity: sceneStage === 'lifted' ? 1 : 0 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                >
                  {envelopeOpening
                    ? 'Opening your little surprise...'
                    : 'Click the burgundy heart seal to open your letter ♡'}
                </motion.p>
              </motion.section>
            )}

            {sceneStage === 'letter' && (
              <motion.section
                key="letter-scene"
                className="study-letter-stage"
                aria-label="Personal Digital Letter"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 54, scale: 0.94 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 60, scale: 0.82 }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="letter-wrap study-letter-wrap">
                  <div className="letter-backing" aria-hidden="true" />
                  <div className="letter-stationery">
                    <span
                      className="washi-tape washi-tape--gold washi-tape--top-center"
                      aria-hidden="true"
                    />

                    <button
                      type="button"
                      className="study-letter-close"
                      onClick={handleCloseLetter}
                      aria-label="Close letter and return to study room"
                    >
                      ✕ Close
                    </button>

                    <div className="letter-body">
                      {REWARD_LETTER.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </article>

                <section
                  className="letter-next study-letter-next"
                  aria-label="Continue Our Story"
                >
                  <p className="letter-next__teaser">
                    {REWARD_LETTER.nextTeaser}
                  </p>
                  <div className="letter-next__actions">
                    <button
                      type="button"
                      className="quiz-btn quiz-btn--secondary"
                      onClick={handleCloseLetter}
                    >
                      Return to Study Room
                    </button>
                    <button
                      type="button"
                      className="quiz-btn quiz-btn--primary"
                      onClick={handleContinueFromLetter}
                    >
                      Continue Our Story →
                    </button>
                  </div>
                </section>
              </motion.section>
            )}

            {isDiaryPhase && (
              <ChapterTwoDiary
                key="diary-scene"
                stage={diaryStageMap[sceneStage]}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
                onGoBack={handleGoBackFromDiary}
                onStartGame2={handleStartGame2}
              />
            )}
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
