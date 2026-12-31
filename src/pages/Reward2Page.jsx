import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import '../styles/game1.css';
import '../styles/wishes.css';

const GAME2_DONE_KEY = 'our-little-universe-game2-completed';
const GAME2_SCORE_KEY = 'our-little-universe-game2-score';
const WISHES_STORAGE_KEY = 'our-little-universe-reward2-wishes';

const TICKETS = [
  {
    id: 'wish-1',
    label: 'WISH 01',
    tone: 'rose',
    icon: 'wand',
    placeholder: 'Write your first wish here...',
  },
  {
    id: 'wish-2',
    label: 'WISH 02',
    tone: 'dusty',
    icon: 'heart',
    placeholder: 'Write your second wish here...',
  },
  {
    id: 'wish-3',
    label: 'WISH 03',
    tone: 'peach',
    icon: 'star',
    placeholder: 'Write your third wish here...',
  },
];

function getGame2State() {
  try {
    const completed = window.localStorage.getItem(GAME2_DONE_KEY) === 'true';
    const rawScore = window.localStorage.getItem(GAME2_SCORE_KEY);
    const parsedScore = rawScore !== null ? Number(rawScore) : null;
    const validScore =
      Number.isInteger(parsedScore) && parsedScore >= 0 && parsedScore <= 5
        ? parsedScore
        : null;

    return { completed: completed && validScore !== null, score: validScore };
  } catch {
    return { completed: false, score: null };
  }
}

function loadSavedWishes() {
  try {
    const raw = window.localStorage.getItem(WISHES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function CozyBedroomBackdrop() {
  return (
    <div className="r2-bedroom-bg" aria-hidden="true">
      {/* Night-sky window on the left */}
      <div className="r2-window">
        <div className="r2-window__sky">
          <span className="r2-window__star" style={{ top: '18%', left: '24%' }} />
          <span className="r2-window__star" style={{ top: '32%', left: '68%' }} />
          <span className="r2-window__star" style={{ top: '55%', left: '40%' }} />
          <span className="r2-window__glow" />
        </div>
        <div className="r2-window__pane-h" />
        <div className="r2-window__pane-v" />
      </div>
      <div className="r2-curtain" />

      {/* Warm fairy lights along ceiling */}
      <svg className="r2-fairy-lights" viewBox="0 0 1200 180" fill="none">
        <path
          d="M0 35 Q 240 125 520 55 T 1020 72 T 1200 28"
          stroke="rgba(255, 226, 178, 0.45)"
          strokeWidth="2"
        />
        {[
          [90, 68],
          [185, 89],
          [285, 92],
          [395, 76],
          [510, 56],
          [635, 58],
          [750, 74],
          [875, 82],
          [995, 72],
          [1110, 48],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="14" fill="rgba(255, 214, 145, 0.22)" />
            <circle cx={cx} cy={cy} r="4.5" fill="#ffe7ba" />
          </g>
        ))}
      </svg>

      {/* Right shelf & trailing pothos plant */}
      <div className="r2-shelf">
        <div className="r2-shelf-books" />
        <svg className="r2-pothos" viewBox="0 0 120 220" fill="none">
          <path d="M58 26 C42 75 28 135 22 195" stroke="#4d6846" strokeWidth="2.4" />
          <path d="M72 30 C82 88 86 142 76 202" stroke="#4d6846" strokeWidth="2.2" />
          {[
            [45, 42],
            [35, 74],
            [26, 114],
            [22, 155],
            [74, 54],
            [82, 92],
            [80, 134],
            [74, 172],
          ].map(([cx, cy], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="12"
              ry="8"
              transform={`rotate(${i % 2 === 0 ? -24 : 22} ${cx} ${cy})`}
              fill={i % 2 === 0 ? '#5b7c50' : '#4a6840'}
            />
          ))}
        </svg>
      </div>

      {/* Nightstand candles left & right */}
      <div className="r2-candle r2-candle--left">
        <span className="r2-candle__flame" />
      </div>
      <div className="r2-candle r2-candle--right">
        <span className="r2-candle__flame" />
      </div>

      {/* Soft blush bedding silhouette */}
      <div className="r2-bedding" />
      <div className="r2-vignette" />
    </div>
  );
}

function TinyTrainSvg({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 130 56" fill="none" aria-hidden="true">
      {/* Dotted track */}
      <path
        d="M4 46 Q 64 52 124 42"
        stroke="#b69a61"
        strokeWidth="1.6"
        strokeDasharray="3 4"
      />
      {/* Coach 1 */}
      <rect x="12" y="25" width="24" height="15" rx="3" fill="#e9bcc4" stroke="#642039" strokeWidth="1.4" />
      <rect x="16" y="29" width="6" height="5" rx="1" fill="#fff9ee" />
      <rect x="25" y="29" width="6" height="5" rx="1" fill="#fff9ee" />
      <circle cx="18" cy="42" r="3" fill="#642039" />
      <circle cx="30" cy="42" r="3" fill="#642039" />
      {/* Coach 2 */}
      <rect x="41" y="24" width="25" height="15" rx="3" fill="#f3d6db" stroke="#642039" strokeWidth="1.4" />
      <rect x="45" y="28" width="6" height="5" rx="1" fill="#fff9ee" />
      <rect x="55" y="28" width="6" height="5" rx="1" fill="#fff9ee" />
      <circle cx="47" cy="41" r="3" fill="#642039" />
      <circle cx="60" cy="41" r="3" fill="#642039" />
      {/* Engine */}
      <rect x="71" y="20" width="32" height="18" rx="4" fill="#c78696" stroke="#642039" strokeWidth="1.5" />
      <rect x="88" y="12" width="6" height="8" rx="1.5" fill="#642039" />
      <circle cx="91" cy="7" r="3.5" fill="#fff9ee" opacity="0.85" />
      <circle cx="78" cy="39" r="3.5" fill="#642039" />
      <circle cx="95" cy="39" r="4" fill="#642039" />
    </svg>
  );
}

function WingedLetterSvg() {
  return (
    <svg className="r2-winged-letter" viewBox="0 0 84 48" fill="none" aria-hidden="true">
      {/* Left wing */}
      <path d="M24 24 C14 14 4 16 4 22 C10 24 14 27 22 28 Z" fill="#fff9ee" stroke="#b69a61" strokeWidth="1.2" />
      {/* Right wing */}
      <path d="M60 24 C70 14 80 16 80 22 C74 24 70 27 62 28 Z" fill="#fff9ee" stroke="#b69a61" strokeWidth="1.2" />
      {/* Envelope */}
      <rect x="24" y="14" width="36" height="24" rx="3" fill="#f6e6e7" stroke="#642039" strokeWidth="1.4" />
      <path d="M24 15 L42 27 L60 15" stroke="#642039" strokeWidth="1.3" fill="none" />
      <path
        d="M42 28 C42 28 37.5 24.5 37.5 21.8 C37.5 20.2 38.8 19 40.3 19 C41.2 19 41.8 19.5 42 20.2 C42.2 19.5 42.8 19 43.7 19 C45.2 19 46.5 20.2 46.5 21.8 C46.5 24.5 42 28 42 28 Z"
        fill="#a3334e"
      />
    </svg>
  );
}

function TicketIcon({ type }) {
  if (type === 'wand') {
    return (
      <svg viewBox="0 0 32 32" className="r2-ticket__svg" fill="none" aria-hidden="true">
        <path d="M7 25 L20 12" stroke="#642039" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M21 5 L22.5 9 L26.5 10.5 L22.5 12 L21 16 L19.5 12 L15.5 10.5 L19.5 9 Z"
          fill="#fff9ee"
          stroke="#642039"
          strokeWidth="1.4"
        />
      </svg>
    );
  }
  if (type === 'heart') {
    return (
      <svg viewBox="0 0 32 32" className="r2-ticket__svg" fill="none" aria-hidden="true">
        <path
          d="M16 26 C16 26 6 18.8 6 11.8 C6 8.3 8.8 5.8 12 5.8 C14 5.8 15.4 6.8 16 8.2 C16.6 6.8 18 5.8 20 5.8 C23.2 5.8 26 8.3 26 11.8 C26 18.8 16 26 16 26 Z"
          fill="#d97c8e"
          stroke="#642039"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className="r2-ticket__svg" fill="none" aria-hidden="true">
      <path
        d="M16 4 L19.3 11.4 L27.4 12.2 L21.2 17.6 L23 25.5 L16 21.3 L9 25.5 L10.8 17.6 L4.6 12.2 L12.7 11.4 Z"
        fill="#f2c46d"
        stroke="#642039"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Reward2Page() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { completed, score } = getGame2State();

  const [wishes, setWishes] = useState(loadSavedWishes);
  const [activeTicketId, setActiveTicketId] = useState(null);
  const [draftWish, setDraftWish] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage errors
    }
  }, [wishes]);

  if (!completed) {
    return (
      <div className="r2-page">
        <CozyBedroomBackdrop />
        <main className="r2-container">
          <div className="r2-top-bar">
            <button
              type="button"
              className="r2-back-pill"
              onClick={() => navigate('/memories')}
            >
              ← Back to Our Memories
            </button>
          </div>

          <section
            className="wishes-locked-card r2-locked-card"
            aria-labelledby="locked-reward-title"
          >
            <p className="wishes-locked-card__eyebrow">
              A LITTLE SURPRISE AHEAD ♡
            </p>
            <h1 id="locked-reward-title" className="wishes-locked-card__title">
              Complete Game 2 First!
            </h1>
            <p className="wishes-locked-card__desc">
              Finish all five questions in Game 2 — Guess the Memory to unlock
              your reward card.
            </p>
            <button
              type="button"
              className="quiz-btn quiz-btn--primary"
              onClick={() => navigate('/game-2')}
            >
              Go to Game 2 →
            </button>
          </section>
        </main>
      </div>
    );
  }

  const heWins = score >= 3;
  const activeTicket = TICKETS.find((t) => t.id === activeTicketId) || null;

  const openTicket = (ticket) => {
    setActiveTicketId(ticket.id);
    setDraftWish(wishes[ticket.id] || '');
  };

  const handleSaveWish = (e) => {
    e.preventDefault();
    if (!activeTicket) return;
    setWishes((prev) => ({
      ...prev,
      [activeTicket.id]: draftWish.trim(),
    }));
    setActiveTicketId(null);
  };

  return (
    <div className="r2-page">
      <CozyBedroomBackdrop />

      <main className="r2-container">
        <div className="r2-top-bar">
          <button
            type="button"
            className="r2-back-pill"
            onClick={() => navigate('/game-2')}
          >
            ← Back to Game 2
          </button>
        </div>

        <motion.section
          className="r2-voucher-stage"
          aria-label="Reward Keepsake Voucher"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Offset cream envelope backplate behind voucher */}
          <div className="r2-envelope-backdrop" aria-hidden="true" />

          <article className="r2-voucher-card">
            {/* Gold double-line filigree inner frame */}
            <div className="r2-filigree-frame" aria-hidden="true" />

            {/* Eyebrow */}
            <p className="r2-eyebrow">
              <span className="r2-sparkle">✦</span> OUR LITTLE UNIVERSE ♡{' '}
              <span className="r2-sparkle">✦</span>
            </p>

            {/* Headline with tiny gold crown above the 3 */}
            <h1 className="r2-headline">
              {heWins ? (
                <>
                  YOU GOT{' '}
                  <span className="r2-crowned-three">
                    <span className="r2-crown" aria-hidden="true">
                      👑
                    </span>
                    3
                  </span>{' '}
                  WISHES!
                </>
              ) : (
                <>
                  MAHEEN GOT{' '}
                  <span className="r2-crowned-three">
                    <span className="r2-crown" aria-hidden="true">
                      👑
                    </span>
                    3
                  </span>{' '}
                  WISHES!
                </>
              )}
            </h1>

            {/* Ribbon banner flanked by tiny train & winged heart letter */}
            <div className="r2-banner-row">
              <TinyTrainSvg className="r2-banner-train" />
              <div className="r2-ribbon-banner">
                {heWins ? 'VICTORY FOR YOU! 🎉' : 'VICTORY FOR MAHEEN! 🎉'}
              </div>
              <WingedLetterSvg />
            </div>

            {/* Soft blush-bordered inset message box */}
            <div className="r2-message-box">
              <span className="r2-msg-heart r2-msg-heart--tl" aria-hidden="true">
                ♥
              </span>
              <span className="r2-msg-heart r2-msg-heart--br" aria-hidden="true">
                ♥
              </span>
              <p>
                {heWins
                  ? '“Congratulations! You remembered our little memories and earned your reward. Now you get to ask Maheen for any three wishes! ♡”'
                  : "“Oops! Looks like you couldn't remember enough! Now Maheen gets to make three wishes, and you have to fulfil them! ♡”"}
              </p>
            </div>

            {/* Three Interactive Perforated Wish Tickets */}
            <div className="r2-tickets-grid">
              {TICKETS.map((ticket) => {
                const savedText = wishes[ticket.id];
                const isSaved = Boolean(savedText);
                return (
                  <button
                    key={ticket.id}
                    type="button"
                    className={`r2-ticket r2-ticket--${ticket.tone} ${
                      isSaved ? 'r2-ticket--saved' : ''
                    }`}
                    onClick={() => openTicket(ticket)}
                    aria-label={`${ticket.label}${
                      isSaved ? `: ${savedText}` : ' — Click to write wish'
                    }`}
                  >
                    <span className="r2-ticket__stub r2-ticket__stub--left" aria-hidden="true">
                      WISH
                    </span>
                    <span className="r2-ticket__body">
                      <span className="r2-ticket__title">{ticket.label}</span>
                      <TicketIcon type={ticket.icon} />
                      {isSaved && (
                        <span className="r2-ticket__saved-dot">✓ Saved</span>
                      )}
                    </span>
                    <span className="r2-ticket__stub r2-ticket__stub--right" aria-hidden="true">
                      TICKET
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Inline Wish Editor Modal when a ticket is clicked */}
            <AnimatePresence>
              {activeTicket && (
                <motion.form
                  className="r2-wish-editor"
                  onSubmit={handleSaveWish}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.22 }}
                >
                  <label htmlFor="r2-wish-input" className="r2-wish-editor__label">
                    {activeTicket.label} ♡
                  </label>
                  <textarea
                    id="r2-wish-input"
                    rows={2}
                    className="r2-wish-editor__input"
                    value={draftWish}
                    onChange={(e) => setDraftWish(e.target.value)}
                    placeholder={activeTicket.placeholder}
                    autoFocus
                  />
                  <div className="r2-wish-editor__actions">
                    <button
                      type="button"
                      className="quiz-btn quiz-btn--secondary"
                      onClick={() => setActiveTicketId(null)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="quiz-btn quiz-btn--primary">
                      Save Wish ♡
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Status Pill */}
            <div className="r2-status-pill">✦ 3 WISHES UNLOCKED ✦</div>

            {/* Footer Metadata Row */}
            <div className="r2-footer-row">
              <span className="r2-issued-text">
                {heWins
                  ? 'Valid for three wishes — New Year 2027'
                  : 'Issued to Maheen — New Year 2027'}
              </span>

              <svg className="r2-track-divider" viewBox="0 0 110 22" fill="none" aria-hidden="true">
                <path
                  d="M4 13 Q 55 4 106 14"
                  stroke="#c7b29c"
                  strokeWidth="1.4"
                />
                <path
                  d="M4 18 Q 55 9 106 19"
                  stroke="#c7b29c"
                  strokeWidth="1.4"
                />
                {[12, 24, 36, 48, 60, 72, 84, 96].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1={10}
                    x2={x - 1}
                    y2={20}
                    stroke="#c7b29c"
                    strokeWidth="1.4"
                  />
                ))}
              </svg>

              <span className="r2-winner-stamp">
                {heWins ? 'WINNER ♡' : 'MAHEEN WINS ♡'}
              </span>
            </div>
          </article>
        </motion.section>

        {/* Primary CTA Below Card + Tiny Illustrated Train */}
        <div className="r2-cta-row">
          <button
            type="button"
            className="r2-board-btn"
            onClick={() => navigate('/memory-train')}
          >
            Board Our Memory Train →
          </button>
          <TinyTrainSvg className="r2-cta-train" />
        </div>
      </main>
    </div>
  );
}
