import { useNavigate } from 'react-router-dom';
import SketchHouse from '../components/SketchHouse';
import { HACKATHONS } from '../data/hackathons';
import '../styles/game1.css';
import '../styles/hackathons.css';

function BalloonCloudSvg() {
  return (
    <svg
      className="hk-balloon-cloud"
      viewBox="0 0 140 44"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22 34 C12 34 6 27 8 19 C10 12 18 9 26 12 C32 4 46 3 56 10 C64 4 78 5 85 12 C94 8 106 10 112 17 C122 15 132 21 131 29 C130 35 122 38 112 38 H28 C25 38 23 36 22 34 Z"
        fill="url(#hkCloudGrad)"
      />
      <defs>
        <linearGradient id="hkCloudGrad" x1="70" y1="4" x2="70" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffeaf0" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#e8a4b8" stopOpacity="0.72" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function CornerHudWidgets() {
  const pixelHeartRows = [
    '01100110',
    '11111111',
    '11111111',
    '11111111',
    '01111110',
    '00111100',
    '00011000',
  ];

  return (
    <div className="hk-hud-layer" aria-hidden="true">
      {/* Top-Left: Pixelated Glowing Heart Reticle */}
      <div className="hk-hud hk-hud--tl">
        <div className="hk-reticle">
          <span className="hk-reticle__corner hk-reticle__corner--tl" />
          <span className="hk-reticle__corner hk-reticle__corner--tr" />
          <span className="hk-reticle__corner hk-reticle__corner--bl" />
          <span className="hk-reticle__corner hk-reticle__corner--br" />
          <div className="hk-pixel-grid">
            {pixelHeartRows.map((row, rIdx) =>
              row.split('').map((cell, cIdx) => (
                <span
                  key={`${rIdx}-${cIdx}`}
                  className={`hk-pixel-cell ${
                    cell === '1' ? 'hk-pixel-cell--on' : ''
                  }`}
                />
              ))
            )}
          </div>
        </div>
        <div className="hk-hud-meta">
          <span>SYS // HEARTBEAT</span>
          <span>SYNC: 100% ♡</span>
        </div>
      </div>

      {/* Top-Right: Telemetry Area/Line Graph */}
      <div className="hk-hud hk-hud--tr">
        <div className="hk-telemetry-card">
          <svg viewBox="0 0 180 76" className="hk-telemetry-svg" fill="none">
            <defs>
              <linearGradient id="hkAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff8fab" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#ff8fab" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {[16, 32, 48, 64].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="180"
                y2={y}
                stroke="rgba(244, 167, 185, 0.14)"
                strokeWidth="1"
              />
            ))}
            <path
              d="M0 62 L24 52 L48 56 L72 34 L96 42 L120 20 L144 38 L168 16 L180 24 L180 74 L0 74 Z"
              fill="url(#hkAreaGrad)"
            />
            <path
              d="M0 62 L24 52 L48 56 L72 34 L96 42 L120 20 L144 38 L168 16 L180 24"
              stroke="#ffb3c6"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <div className="hk-telemetry-labels">
            <span>MEM 117798</span>
            <span>COUNT + 07</span>
          </div>
        </div>
      </div>

      {/* Bottom-Left: Mini Code Terminal Window */}
      <div className="hk-hud hk-hud--bl">
        <div className="hk-terminal">
          <div className="hk-terminal__bar">
            <span className="hk-terminal__title">memories.log</span>
            <span className="hk-terminal__dots">□ ×</span>
          </div>
          <pre className="hk-terminal__code">
{`01 const chapter = "hackathons";
02 // late nights & teamwork
03 stations.forEach(s => {
04   unlockMemory(s.id);
05 });
06 status: "ready ❤️"`}
          </pre>
        </div>
      </div>

      {/* Bottom-Right: Circular Radar Sweep */}
      <div className="hk-hud hk-hud--br">
        <div className="hk-radar">
          <div className="hk-radar__ring hk-radar__ring--1" />
          <div className="hk-radar__ring hk-radar__ring--2" />
          <div className="hk-radar__ring hk-radar__ring--3" />
          <div className="hk-radar__axis-h" />
          <div className="hk-radar__axis-v" />
          <div className="hk-radar__sweep" />
          <span className="hk-radar__blip hk-radar__blip--1" />
          <span className="hk-radar__blip hk-radar__blip--2" />
        </div>
      </div>
    </div>
  );
}

export default function HackathonsPage() {
  const navigate = useNavigate();
  const topRow = HACKATHONS.slice(0, 3);
  const middleRow = HACKATHONS.slice(3, 4);
  const bottomRow = HACKATHONS.slice(4, 7);

  const renderStationButton = (item, idx) => {
    const progressPct = 42 + ((idx * 11) % 45);
    return (
      <button
        key={item.id}
        type="button"
        className="hk-station-btn"
        style={{ '--station-delay': `${0.05 + idx * 0.08}s` }}
        onClick={() => navigate(`/hackathons/${item.id}`)}
        aria-label={`Station ${item.houseNumber} — Hackathon ${item.houseNumber}${
          item.name ? `: ${item.name}` : ''
        }`}
      >
        <div className="hk-balloon-wrap">
          <SketchHouse houseNumber={item.houseNumber} />
          <BalloonCloudSvg />
        </div>

        <span className="hk-station-card">
          <span className="hk-station-card__code">
            STATION {item.houseNumber} // HACKATHON {item.houseNumber}
          </span>
          <span className="hk-station-card__bar" aria-hidden="true">
            <span
              className="hk-station-card__bar-fill"
              style={{ width: `${progressPct}%` }}
            />
          </span>
          <span className="hk-station-card__sub">
            {item.name || 'Click to step inside ♡'}
          </span>
        </span>
      </button>
    );
  };

  return (
    <div className="hk-page page-enter">
      {/* Dreamy Starry Sky, Dusk Clouds, Sky Lanterns & Constellations */}
      <div className="hk-backdrop" aria-hidden="true">
        <div className="hk-nebula" />
        <div className="hk-constellations">
          <svg viewBox="0 0 1200 320" fill="none">
            <path
              d="M120 82 L175 115 L235 92 L280 138 L210 168"
              stroke="rgba(244, 167, 185, 0.32)"
              strokeWidth="1.2"
            />
            {[
              [120, 82],
              [175, 115],
              [235, 92],
              [280, 138],
              [210, 168],
            ].map(([cx, cy], i) => (
              <circle key={`l-${i}`} cx={cx} cy={cy} r="2.4" fill="#ffd6e0" />
            ))}
            <path
              d="M920 86 L978 68 L1035 108 L995 154 L1065 142"
              stroke="rgba(244, 167, 185, 0.32)"
              strokeWidth="1.2"
            />
            {[
              [920, 86],
              [978, 68],
              [1035, 108],
              [995, 154],
              [1065, 142],
            ].map(([cx, cy], i) => (
              <circle key={`r-${i}`} cx={cx} cy={cy} r="2.4" fill="#ffd6e0" />
            ))}
          </svg>
        </div>

        {/* Soft drifting dusk clouds */}
        <div className="hk-sky-cloud hk-sky-cloud--l1" />
        <div className="hk-sky-cloud hk-sky-cloud--r1" />
        <div className="hk-sky-cloud hk-sky-cloud--b1" />
        <div className="hk-sky-cloud hk-sky-cloud--b2" />

        {/* Tiny glowing sky lanterns */}
        <span className="hk-lantern hk-lantern--1" />
        <span className="hk-lantern hk-lantern--2" />
        <span className="hk-lantern hk-lantern--3" />
      </div>

      {/* Glowing Rose-Pink Outer Viewport Frame */}
      <div className="hk-outer-frame" aria-hidden="true" />

      {/* Corner HUD Telemetry Widgets */}
      <CornerHudWidgets />

      <main className="hk-container">
        <div className="hk-top-bar">
          <button
            type="button"
            className="hk-back-btn"
            onClick={() => navigate('/memory-train')}
          >
            ← Back to Our Memory Train
          </button>
        </div>

        <header className="hk-header">
          <div className="hk-title-row">
            <span className="hk-title-sparkle" aria-hidden="true">
              ✨
            </span>
            <h1 className="hk-title">Our Hackathon Memories</h1>
            <span className="hk-title-sparkle" aria-hidden="true">
              ✨
            </span>
          </div>
          <p className="hk-subtitle">
            Seven little chapters of late nights, ideas, teamwork, and building
            together.
            <br />
            Click any balloon to step inside.
          </p>
        </header>

        <section
          className="hk-network-stage"
          aria-label="Seven Hot Air Balloons of Hackathons"
        >
          {/* Smooth Glowing S-Curve Stardust Trail */}
          <svg
            className="hk-stardust-trail"
            viewBox="0 0 1000 540"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hkTrailGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffd6e0" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#ff9ebb" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#f4a7b9" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <path
              d="M140 125 C 290 125, 360 110, 500 118 C 660 125, 835 125, 835 170 C 835 220, 610 245, 500 265 C 365 290, 150 345, 165 405 C 180 465, 365 465, 500 455 C 655 445, 765 455, 875 495"
              stroke="url(#hkTrailGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {[
              [260, 120],
              [675, 126],
              [690, 226],
              [315, 316],
              [355, 460],
              [720, 462],
            ].map(([cx, cy], i) => (
              <text
                key={i}
                x={cx}
                y={cy}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#ffe5ec"
                fontSize="13"
              >
                ✦
              </text>
            ))}
          </svg>

          <div className="hk-row hk-row--3">
            {topRow.map((item, idx) => renderStationButton(item, idx))}
          </div>

          <div className="hk-row hk-row--1">
            {middleRow.map((item, idx) => renderStationButton(item, idx + 3))}
          </div>

          <div className="hk-row hk-row--3">
            {bottomRow.map((item, idx) => renderStationButton(item, idx + 4))}
          </div>
        </section>

        <div className="hk-footer-cta">
          <button
            type="button"
            className="hk-cta-btn"
            onClick={() => navigate('/final-surprise')}
          >
            One Last Thing For You ❤️ →
          </button>
        </div>
      </main>
    </div>
  );
}
