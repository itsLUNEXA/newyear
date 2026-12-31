import { useState } from 'react';

export default function Polaroid({
  src,
  alt,
  caption,
  tilt = '0deg',
  aspect = '4 / 3',
  objectPosition = 'center center',
  rotate = '0deg',
  tapeVariant = 'default',
  tapePosition = 'top-center',
}) {
  const [hasError, setHasError] = useState(false);

  const tapeClass = [
    'washi-tape',
    tapeVariant !== 'default' ? `washi-tape--${tapeVariant}` : '',
    `washi-tape--${tapePosition}`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <figure
      className="polaroid"
      style={{ '--tilt': tilt, '--aspect': aspect }}
    >
      <span className={tapeClass} aria-hidden="true" />
      <div className="polaroid__photo-frame">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="polaroid__img"
            style={{ objectPosition, transform: `rotate(${rotate})` }}
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="polaroid__fallback">
            <span>♡</span>
            <span>Our Memory</span>
          </div>
        )}
      </div>
      {caption && <figcaption className="polaroid__caption">{caption}</figcaption>}
    </figure>
  );
}
