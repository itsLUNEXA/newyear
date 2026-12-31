import {
  BOTTOM_RIGHT_FILM_FRAMES,
  INNER_RIGHT_FILM_FRAMES,
  RIGHT_FILM_FRAMES,
  TOP_LEFT_FILM_FRAMES,
} from '../data/filmstripVideos';

function FilmFrame({ frame }) {
  return (
    <div className="film-frame">
      <div className="film-frame__viewport">
        {frame.src ? (
          <video
            className="film-frame__video"
            src={frame.src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <div className="film-frame__placeholder" aria-hidden="true">
            <span className="film-frame__placeholder-dot" />
          </div>
        )}
      </div>
      {/* Golden frame border overlay kept strictly above the video */}
      <div className="film-frame__gold-border" aria-hidden="true" />
    </div>
  );
}

export default function FilmstripGallery() {
  return (
    <div className="filmstrip-layer" aria-hidden="true">
      {/* Top-Left Angled Golden Filmstrip */}
      <div className="filmstrip-reel filmstrip-reel--top-left">
        <div className="filmstrip-sprockets filmstrip-sprockets--top" />
        <div className="filmstrip-frames-row">
          {TOP_LEFT_FILM_FRAMES.map((frame) => (
            <FilmFrame key={frame.id} frame={frame} />
          ))}
        </div>
        <div className="filmstrip-sprockets filmstrip-sprockets--bottom" />
      </div>

      {/* Right-Side Diagonal Inward Golden Filmstrip */}
      <div className="filmstrip-reel filmstrip-reel--right">
        <div className="filmstrip-sprockets filmstrip-sprockets--left" />
        <div className="filmstrip-frames-col">
          {RIGHT_FILM_FRAMES.map((frame) => (
            <FilmFrame key={frame.id} frame={frame} />
          ))}
        </div>
        <div className="filmstrip-sprockets filmstrip-sprockets--right" />
      </div>

      {/* Right-Side Inner Sweeping Diagonal Filmstrip */}
      <div className="filmstrip-reel filmstrip-reel--inner-right">
        <div className="filmstrip-sprockets filmstrip-sprockets--left" />
        <div className="filmstrip-frames-col">
          {INNER_RIGHT_FILM_FRAMES.map((frame) => (
            <FilmFrame key={frame.id} frame={frame} />
          ))}
        </div>
        <div className="filmstrip-sprockets filmstrip-sprockets--right" />
      </div>

      {/* Bottom-Right Diagonal Golden Filmstrip */}
      <div className="filmstrip-reel filmstrip-reel--bottom-right">
        <div className="filmstrip-sprockets filmstrip-sprockets--top" />
        <div className="filmstrip-frames-row">
          {BOTTOM_RIGHT_FILM_FRAMES.map((frame) => (
            <FilmFrame key={frame.id} frame={frame} />
          ))}
        </div>
        <div className="filmstrip-sprockets filmstrip-sprockets--bottom" />
      </div>

      {/* Vintage Golden Spotlight at Bottom-Left */}
      <div className="landing-spotlight">
        <div className="landing-spotlight__beam" />
        <svg
          className="landing-spotlight__svg"
          viewBox="0 0 180 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Tripod Legs */}
          <path
            d="M72 118 L34 220 M78 118 L78 220 M84 118 L122 220"
            stroke="#c59c5b"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <rect x="68" y="108" width="20" height="12" rx="3" fill="#b08446" />
          {/* Spotlight Body */}
          <g transform="rotate(-12 78 86)">
            <rect
              x="24"
              y="60"
              width="78"
              height="46"
              rx="8"
              fill="#3b2028"
              stroke="#d6b272"
              strokeWidth="2.4"
            />
            <ellipse cx="102" cy="83" rx="10" ry="23" fill="#edd7aa" stroke="#b08446" strokeWidth="2" />
            <ellipse cx="102" cy="83" rx="5" ry="13" fill="#fff7e2" />
            {/* Barn Doors */}
            <path d="M104 60 L132 42 L138 60 L108 66 Z" fill="#633f32" stroke="#d6b272" strokeWidth="1.6" />
            <path d="M104 106 L132 124 L138 106 L108 100 Z" fill="#633f32" stroke="#d6b272" strokeWidth="1.6" />
            <path d="M110 68 L142 64 L142 102 L110 98 Z" fill="rgba(214, 178, 114, 0.25)" stroke="#d6b272" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}
