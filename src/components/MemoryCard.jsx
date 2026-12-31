import { useState } from 'react';

export default function MemoryCard({ memory }) {
  const [hasError, setHasError] = useState(false);

  const tapeClass = [
    'washi-tape',
    memory.tapeVariant !== 'default' ? `washi-tape--${memory.tapeVariant}` : '',
    `washi-tape--${memory.tapePosition}`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      className="memory-card"
      style={{ '--card-tilt': memory.tilt }}
    >
      <span className={tapeClass} aria-hidden="true" />
      <div className="memory-card__photo">
        {!hasError ? (
          <img
            src={memory.image}
            alt={memory.alt}
            loading="lazy"
            className="memory-card__img"
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="polaroid__fallback">
            <span>{memory.accent}</span>
            <span>{memory.year}</span>
          </div>
        )}
      </div>

      <div className="memory-card__year-row">
        <span className="memory-card__year">{memory.year}</span>
        <span className="memory-card__accent" aria-hidden="true">
          {memory.accent}
        </span>
      </div>

      <h3 className="memory-card__title">{memory.title}</h3>
      <p className="memory-card__desc">{memory.description}</p>
    </article>
  );
}
