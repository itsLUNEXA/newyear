export default function QuizCard({
  question,
  questionIndex,
  totalQuestions,
  selectedKey,
  onSelectOption,
  onPrevious,
  onNext,
}) {
  const isFirst = questionIndex === 0;
  const isLast = questionIndex === totalQuestions - 1;
  const progressPercent = ((questionIndex + 1) / totalQuestions) * 100;

  return (
    <div className="love-letter-shell">
      {/* Stacked aged parchment sheets behind */}
      <div className="love-letter-stack love-letter-stack--back" aria-hidden="true" />
      <div className="love-letter-stack love-letter-stack--mid" aria-hidden="true" />

      <section
        className="love-letter-card"
        aria-label={`Question ${questionIndex + 1} of ${totalQuestions}`}
      >
        {/* Center fold crease & subtle coffee/ink stains */}
        <div className="love-letter-crease" aria-hidden="true" />
        <div className="love-letter-stains" aria-hidden="true" />

        {/* Ornate Corner Filigrees */}
        {['tl', 'tr', 'bl', 'br'].map((corner) => (
          <svg
            key={corner}
            className={`love-letter-filigree love-letter-filigree--${corner}`}
            viewBox="0 0 44 44"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 36 C4 18, 18 4, 36 4 M10 26 C10 15, 15 10, 26 10 M6 14 C12 14, 14 12, 14 6"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <circle cx="8" cy="8" r="1.6" fill="currentColor" />
          </svg>
        ))}

        {/* Vintage Postage Stamp & Postmark in Top-Right */}
        <div className="love-letter-stamp-area" aria-hidden="true">
          <div className="love-letter-postage">
            <div className="love-letter-postage__inner">
              <span className="love-letter-postage__heart">♡</span>
              <span className="love-letter-postage__year">2027</span>
            </div>
          </div>

          <svg className="love-letter-postmark" viewBox="0 0 110 64" fill="none">
            <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="32" cy="32" r="17" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2" />
            <text x="32" y="14" textAnchor="middle" fontSize="6" fill="currentColor" letterSpacing="1.2">
              MEMORIES
            </text>
            <text x="32" y="34" textAnchor="middle" fontSize="7" fontWeight="700" fill="currentColor">
              1998
            </text>
            <text x="32" y="52" textAnchor="middle" fontSize="5.5" fill="currentColor" letterSpacing="1.4">
              POST
            </text>
            <path
              d="M54 20 Q 66 15, 78 20 T 104 20 M56 28 Q 68 23, 80 28 T 106 28 M56 36 Q 68 31, 80 36 T 106 36 M54 44 Q 66 39, 78 44 T 104 44"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.75"
            />
          </svg>
        </div>

        {/* Meta Header */}
        <div className="love-letter-meta">
          <span className="love-letter-count">
            Question {questionIndex + 1} of {totalQuestions}
          </span>
          <span className="love-letter-script">our little memories ♡</span>
        </div>

        {/* Progress Bar with Maroon Heart Marker */}
        <div
          className="love-letter-progress"
          role="progressbar"
          aria-valuenow={questionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
        >
          <div
            className="love-letter-progress__fill"
            style={{ width: `${progressPercent}%` }}
          >
            <span className="love-letter-progress__heart" aria-hidden="true">
              ♥
            </span>
          </div>
        </div>

        {/* Question + Botanical Divider + Options */}
        <div key={question.id} className="quiz-question-panel love-letter-body">
          <h2 className="love-letter-question">{question.question}</h2>

          {/* Small Botanical Divider */}
          <svg
            className="love-letter-botanical"
            viewBox="0 0 180 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 14 Q 54 12, 86 15 M162 14 Q 126 12, 94 15"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M44 13 C48 6, 56 6, 58 12 C52 14, 48 14, 44 13 Z M62 13 C66 7, 73 7, 75 13 C69 14, 65 14, 62 13 Z"
              stroke="currentColor"
              strokeWidth="1"
              fill="rgba(90, 56, 36, 0.08)"
            />
            <path
              d="M136 13 C132 6, 124 6, 122 12 C128 14, 132 14, 136 13 Z M118 13 C114 7, 107 7, 105 13 C111 14, 115 14, 118 13 Z"
              stroke="currentColor"
              strokeWidth="1"
              fill="rgba(90, 56, 36, 0.08)"
            />
            <circle cx="90" cy="15" r="2" fill="currentColor" />
          </svg>

          <div
            className="love-letter-options"
            role="radiogroup"
            aria-label={question.question}
          >
            {question.options.map((opt) => {
              const isSelected = selectedKey === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`love-letter-option ${
                    isSelected ? 'love-letter-option--selected' : ''
                  }`}
                  onClick={() => onSelectOption(opt.key)}
                >
                  <span className="love-letter-option__text">
                    <strong>{opt.key}.</strong> {opt.label}
                  </span>
                  {isSelected && (
                    <span className="love-letter-option__heart" aria-hidden="true">
                      ♥
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Actions: Taped Previous + Wax-Seal Next */}
        <div className="love-letter-actions">
          <button
            type="button"
            className="love-letter-prev-btn"
            onClick={onPrevious}
            disabled={isFirst}
          >
            <span className="love-letter-prev-btn__tape" aria-hidden="true" />
            ← Previous
          </button>

          <div className="love-letter-next-wrap">
            <svg
              className="love-letter-footer-postmark"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="32" cy="32" r="17" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
              <text x="32" y="16" textAnchor="middle" fontSize="5.5" fill="currentColor">
                POSTMARK
              </text>
            </svg>

            <button
              type="button"
              className="love-letter-wax-btn"
              onClick={onNext}
              disabled={!selectedKey}
            >
              {isLast ? 'Finish Quiz ♡' : 'Next →'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
