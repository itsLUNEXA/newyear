import { useEffect } from 'react';

function getYouTubeId(url) {
  if (!url || typeof url !== 'string') return null;
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) return shortsMatch[1];
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) return watchMatch[1];
  const shortLinkMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  return shortLinkMatch ? shortLinkMatch[1] : null;
}

export default function MemoryDetailModal({ stop, onClose }) {
  useEffect(() => {
    if (!stop) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stop, onClose]);

  if (!stop) return null;

  const youtubeId = getYouTubeId(stop.audio);

  return (
    <div
      className="memory-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-memory-title"
      onClick={onClose}
    >
      <div className="memory-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="memory-modal__close"
          onClick={onClose}
          aria-label="Close memory details"
        >
          ✕
        </button>

        <div className="memory-modal__meta">
          <span className="coach-card__badge">
            Coach {stop.coachNumber} · Memory Ticket
          </span>
          {stop.stamp && (
            <span className="coach-card__stamp">{stop.stamp}</span>
          )}
        </div>

        <div className="memory-modal__photo-wrap">
          {stop.photo ? (
            <img
              src={stop.photo}
              alt={`${stop.title} — ${stop.location}`}
              className="memory-modal__img"
            />
          ) : (
            <div className="memory-modal__empty-slot">
              <span className="coach-card__empty-icon">♡</span>
              <span className="coach-card__empty-label">
                Photo {stop.coachNumber} — {stop.location}
              </span>
            </div>
          )}
        </div>

        <h2 id="modal-memory-title" className="memory-modal__title">
          {stop.title}
        </h2>
        <p className="memory-modal__location">
          <span aria-hidden="true">✦</span> {stop.location}
        </p>
        {stop.caption && (
          <p className="memory-modal__caption">{stop.caption}</p>
        )}

        {youtubeId && (
          <iframe
            title={`Background song for Coach ${stop.coachNumber}`}
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&loop=1&playlist=${youtubeId}`}
            allow="autoplay; encrypted-media"
            style={{
              position: 'absolute',
              width: '1px',
              height: '1px',
              opacity: 0,
              pointerEvents: 'none',
              border: 0,
            }}
          />
        )}
      </div>
    </div>
  );
}
