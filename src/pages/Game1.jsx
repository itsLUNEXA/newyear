import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QuizCard from '../components/QuizCard';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { QUIZ_BG_PHOTOS } from '../data/quizBgPhotos';
import '../styles/game1.css';

const STORAGE_KEY = 'our-little-universe-game1';

function loadSavedQuizState() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const SAD_EMOJIS = ['😢', '🥺', '😔', '😭', '😞', '💔'];
const SMILE_EMOJIS = ['😊', '😄', '🥰', '😍', '😁', '💖'];

const EMOJI_WALL_SLOTS = [
  { top: '4%', left: '4%', size: '2.2rem', tilt: '-12deg', delay: '0s' },
  { top: '6%', left: '18%', size: '1.8rem', tilt: '10deg', delay: '0.6s' },
  { top: '5%', left: '34%', size: '2.4rem', tilt: '-8deg', delay: '1.2s' },
  { top: '7%', left: '52%', size: '1.9rem', tilt: '14deg', delay: '0.4s' },
  { top: '5%', left: '70%', size: '2.3rem', tilt: '-10deg', delay: '1.8s' },
  { top: '6%', left: '88%', size: '2.1rem', tilt: '8deg', delay: '0.9s' },
  { top: '18%', left: '9%', size: '2.5rem', tilt: '12deg', delay: '1.5s' },
  { top: '20%', left: '25%', size: '1.9rem', tilt: '-14deg', delay: '0.3s' },
  { top: '19%', left: '78%', size: '2.2rem', tilt: '11deg', delay: '1.1s' },
  { top: '17%', left: '93%', size: '2.4rem', tilt: '-9deg', delay: '2.0s' },
  { top: '32%', left: '3%', size: '2.1rem', tilt: '-6deg', delay: '0.8s' },
  { top: '34%', left: '16%', size: '2.6rem', tilt: '15deg', delay: '1.4s' },
  { top: '33%', left: '84%', size: '2.5rem', tilt: '-12deg', delay: '0.5s' },
  { top: '36%', left: '94%', size: '1.9rem', tilt: '9deg', delay: '1.7s' },
  { top: '48%', left: '7%', size: '2.4rem', tilt: '10deg', delay: '1.9s' },
  { top: '50%', left: '20%', size: '2.0rem', tilt: '-15deg', delay: '0.2s' },
  { top: '49%', left: '80%', size: '2.1rem', tilt: '13deg', delay: '1.3s' },
  { top: '52%', left: '91%', size: '2.5rem', tilt: '-7deg', delay: '0.7s' },
  { top: '64%', left: '4%', size: '2.3rem', tilt: '-11deg', delay: '1.6s' },
  { top: '66%', left: '15%', size: '1.9rem', tilt: '8deg', delay: '0.4s' },
  { top: '65%', left: '85%', size: '2.4rem', tilt: '-14deg', delay: '1.0s' },
  { top: '68%', left: '95%', size: '2.0rem', tilt: '12deg', delay: '2.2s' },
  { top: '79%', left: '9%', size: '2.5rem', tilt: '14deg', delay: '0.9s' },
  { top: '81%', left: '24%', size: '2.1rem', tilt: '-9deg', delay: '1.5s' },
  { top: '80%', left: '76%', size: '2.3rem', tilt: '10deg', delay: '0.3s' },
  { top: '82%', left: '90%', size: '2.2rem', tilt: '-13deg', delay: '1.8s' },
  { top: '91%', left: '5%', size: '2.0rem', tilt: '-8deg', delay: '1.1s' },
  { top: '93%', left: '20%', size: '2.4rem', tilt: '11deg', delay: '0.6s' },
  { top: '92%', left: '38%', size: '1.9rem', tilt: '-12deg', delay: '1.9s' },
  { top: '93%', left: '56%', size: '2.3rem', tilt: '9deg', delay: '0.5s' },
  { top: '91%', left: '72%', size: '2.1rem', tilt: '-10deg', delay: '1.4s' },
  { top: '93%', left: '88%', size: '2.5rem', tilt: '13deg', delay: '0.8s' },
];

export default function Game1() {
  const navigate = useNavigate();
  const saved = loadSavedQuizState();
  const [currentIndex, setCurrentIndex] = useState(saved?.currentIndex ?? 0);
  const [answers, setAnswers] = useState(saved?.answers ?? {});
  const [isFinished, setIsFinished] = useState(saved?.isFinished ?? false);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ currentIndex, answers, isFinished })
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [currentIndex, answers, isFinished]);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedKey = answers[currentQuestion.id] || null;

  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctKey ? 1 : 0);
  }, 0);

  const scoreDegrees = (score / totalQuestions) * 360;

  const handleSelectOption = (optionKey) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionKey,
    }));
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!selectedKey) return;
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
      setShowReview(false);
    }
  };

  const handlePlayAgain = () => {
    setAnswers({});
    setCurrentIndex(0);
    setIsFinished(false);
    setShowReview(false);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
      window.sessionStorage.removeItem(`${STORAGE_KEY}-challenge-unlocked`);
    } catch {
      // Ignore storage errors
    }
  };

  const isPassing = score >= 3;

  return (
    <div className="game1 game1--photo-wall page-enter">
      {/* Background: Photo wall during questions, Emoji wall on results */}
      {!isFinished ? (
        <div className="quiz-wall-bg" aria-hidden="true">
          {QUIZ_BG_PHOTOS.map((photo) => (
            <img
              key={photo.id}
              src={photo.src}
              alt=""
              loading="lazy"
              className="quiz-wall-bg__photo"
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
          <div className="quiz-wall-bg__tint" />
        </div>
      ) : (
        <div className="result-emoji-wall" aria-hidden="true">
          {EMOJI_WALL_SLOTS.map((slot, idx) => {
            const palette = isPassing ? SMILE_EMOJIS : SAD_EMOJIS;
            return (
              <span
                key={idx}
                className="result-emoji-wall__item"
                style={{
                  top: slot.top,
                  left: slot.left,
                  fontSize: slot.size,
                  '--e-tilt': slot.tilt,
                  animationDelay: slot.delay,
                }}
              >
                {palette[idx % palette.length]}
              </span>
            );
          })}
        </div>
      )}

      <main className="game1-container">
        <div className="game1-back-row">
          <button
            type="button"
            className="game1-back-btn"
            onClick={() => navigate('/memories')}
          >
            ← Back to Our Memories
          </button>
        </div>

        <header className="game1-header">
          <p className="game1-eyebrow">GAME 1 • MEMORY QUIZ</p>
          <h1 className="game1-title">How Well Do You Know Us? ♡</h1>
          <p className="game1-subtitle">
            Let&apos;s see how well you remember our little moments together...
          </p>
        </header>

        <div className="game1-stage">
          {!isFinished && (
            <QuizCard
              question={currentQuestion}
              questionIndex={currentIndex}
              totalQuestions={totalQuestions}
              selectedKey={selectedKey}
              onSelectOption={handleSelectOption}
              onPrevious={handlePrevious}
              onNext={handleNext}
            />
          )}

          {isFinished && !showReview && (
            <>
              <div className="quiz-card-shell">
                <section className="quiz-card result-card" aria-label="Quiz Results">
                  <span className="washi-tape washi-tape--rose washi-tape--top-center" aria-hidden="true" />

                  <div
                    className="result-ring"
                    style={{ '--score-deg': `${scoreDegrees}deg` }}
                    aria-label={`Score ${score} out of ${totalQuestions}`}
                  >
                    <div className="result-ring__inner">
                      <span className="result-ring__score">
                        {score}/{totalQuestions}
                      </span>
                      <span className="result-ring__label">memories ♡</span>
                    </div>
                  </div>

                  <h2 className="result-heading">
                    {isPassing ? 'Look at You! ♡' : 'Oops, Caught You!'}
                  </h2>
                  <p className="result-supporting">
                    {isPassing
                      ? 'You remembered so many little details about our story!'
                      : 'Looks like you forgot a few little details about us... now you have to earn your surprise! ♡'}
                  </p>

                  <div className="result-actions">
                    <button
                      type="button"
                      className="quiz-btn quiz-btn--primary"
                      onClick={() => setShowReview(true)}
                    >
                      Review Answers
                    </button>
                    <button
                      type="button"
                      className="quiz-btn quiz-btn--secondary"
                      onClick={handlePlayAgain}
                    >
                      Play Again
                    </button>
                    <button
                      type="button"
                      className="quiz-btn quiz-btn--secondary"
                      onClick={() => navigate('/memories')}
                    >
                      Return to Dashboard
                    </button>
                  </div>

                  <div className="result-next-cta">
                    <button
                      type="button"
                      className="reward-intro__btn"
                      onClick={() =>
                        navigate('/reward', { state: { score, isPassing } })
                      }
                    >
                      Let&apos;s see what we have for you now →
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}

          {isFinished && showReview && (
            <div className="quiz-card-shell">
              <section className="quiz-card review-screen" aria-label="Answer Review">
                <span className="washi-tape washi-tape--gold washi-tape--top-center" aria-hidden="true" />

                <header className="review-header">
                  <h2 className="review-header__title">Our Memory Recap ♡</h2>
                  <p className="review-header__sub">
                    Every answer is just another excuse to smile about us.
                  </p>
                </header>

                <div className="review-list">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const userKey = answers[q.id];
                    const userOpt = q.options.find((o) => o.key === userKey);
                    const correctOpt = q.options.find((o) => o.key === q.correctKey);
                    const isCorrect = userKey === q.correctKey;

                    return (
                      <article
                        key={q.id}
                        className={`review-item ${
                          isCorrect ? 'review-item--correct' : 'review-item--incorrect'
                        }`}
                      >
                        <div className="review-item__top">
                          <h3 className="review-item__question">
                            {idx + 1}. {q.question}
                          </h3>
                          <span
                            className={`review-status ${
                              isCorrect
                                ? 'review-status--correct'
                                : 'review-status--incorrect'
                            }`}
                          >
                            {isCorrect ? '✓ Remembered' : '♡ Good to revisit'}
                          </span>
                        </div>

                        <p className="review-answer-line">
                          Your answer:{' '}
                          <strong>
                            {userOpt ? `${userOpt.key}. ${userOpt.label}` : 'Not answered'}
                          </strong>
                        </p>

                        {!isCorrect && correctOpt && (
                          <p className="review-answer-line">
                            Correct answer:{' '}
                            <strong>
                              {correctOpt.key}. {correctOpt.label}
                            </strong>
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>

                <div className="review-actions">
                  <button
                    type="button"
                    className="quiz-btn quiz-btn--primary"
                    onClick={() => setShowReview(false)}
                  >
                    ← Back to Results
                  </button>
                  <button
                    type="button"
                    className="quiz-btn quiz-btn--secondary"
                    onClick={handlePlayAgain}
                  >
                    Play Again
                  </button>
                  <button
                    type="button"
                    className="quiz-btn quiz-btn--secondary"
                    onClick={() => navigate('/memories')}
                  >
                    Return to Dashboard
                  </button>
                </div>
              </section>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
