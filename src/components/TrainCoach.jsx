export default function TrainCoach({ stop, index, onSelect }) {
  return (
    <button
      type="button"
      className="coach-card"
      style={{ '--coach-delay': `${0.08 + index * 0.05}s` }}
      onClick={() => onSelect(stop)}
      aria-label={`Open memory: ${stop.title} — ${stop.location}`}
    >
      <span className="coach-card__top-pill">COACH {stop.coachNumber}</span>

      <div className="coach-card__inner-stitch">
        {stop.stamp && (
          <span className="coach-card__stamp">{stop.stamp}</span>
        )}

        <div className="coach-card__photo-frame">
          {stop.photo ? (
            <img
              src={stop.photo}
              alt={`${stop.title} — ${stop.location}`}
              loading="lazy"
              className="coach-card__img"
            />
          ) : (
            <div className="coach-card__empty-slot" aria-hidden="true">
              <svg
                className="coach-card__empty-heart"
                viewBox="0 0 36 36"
                fill="none"
              >
                <path
                  d="M18 30 C18 30, 5 21, 5 12 C5 8, 8.5 5, 12.5 5 C15 5, 17 6.5, 18 8.5 C19 6.5, 21 5, 23.5 5 C27.5 5, 31 8, 31 12 C31 21, 18 30, 18 30 Z"
                  fill="#f6cdd6"
                  stroke="#5d1323"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>

        <h2 className="coach-card__title">{stop.title}</h2>
        <p className="coach-card__location-sub">
          <span className="coach-card__location-dot" aria-hidden="true">
            ✦
          </span>{' '}
          {stop.location}
        </p>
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
  );
}
