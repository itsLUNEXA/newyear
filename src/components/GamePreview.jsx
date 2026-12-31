import { useNavigate } from 'react-router-dom';

export default function GamePreview() {
  const navigate = useNavigate();

  return (
    <section className="game-preview-wrap" aria-labelledby="game1-preview-title">
      {/* Dashed heart-loop doodle above card */}
      <svg
        className="dash-doodle dash-doodle--dashed-heart"
        viewBox="0 0 240 60"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 46 Q72 28 118 32 C126 16, 144 16, 138 32 C132 42, 118 34, 118 32 Q178 36 230 14"
          stroke="rgba(244, 224, 206, 0.55)"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
      </svg>

      {/* Burgundy Satin Ribbon Bow pinned to top-left */}
      <svg
        className="game-preview-bow"
        viewBox="0 0 140 95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M66 44 L36 82 L50 86 L68 50 Z"
          fill="#5c1324"
          stroke="#2d060f"
          strokeWidth="1.2"
        />
        <path
          d="M72 44 L104 82 L90 86 L70 50 Z"
          fill="#6f192d"
          stroke="#2d060f"
          strokeWidth="1.2"
        />
        <path
          d="M68 40 C42 12, 12 20, 18 44 C24 64, 52 52, 68 44 Z"
          fill="url(#bowGradL)"
          stroke="#2d060f"
          strokeWidth="1.2"
        />
        <path
          d="M70 40 C96 12, 126 20, 120 44 C114 64, 86 52, 70 44 Z"
          fill="url(#bowGradR)"
          stroke="#2d060f"
          strokeWidth="1.2"
        />
        <rect
          x="60"
          y="33"
          width="18"
          height="18"
          rx="6"
          fill="#7c1d34"
          stroke="#2d060f"
          strokeWidth="1.2"
        />
        <defs>
          <linearGradient id="bowGradL" x1="18" y1="20" x2="68" y2="52" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8f243d" />
            <stop offset="1" stopColor="#4c0d1c" />
          </linearGradient>
          <linearGradient id="bowGradR" x1="120" y1="20" x2="70" y2="52" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8f243d" />
            <stop offset="1" stopColor="#4c0d1c" />
          </linearGradient>
        </defs>
      </svg>

      <div className="game-preview-card">
        <div className="game-preview__content">
          <p className="game-preview__eyebrow">EK MINUTE SHIV... 👀</p>
          <h2 id="game1-preview-title" className="game-preview__title">
            Sirf Memories Revisit Kyun?
          </h2>
          <svg
            className="game-preview__heart-doodle"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 30 C18 30, 5 21, 5 12 C5 8, 8.5 5, 12.5 5 C15 5, 17 6.5, 18 8.5 C19 6.5, 21 5, 23.5 5 C27.5 5, 31 8, 31 12 C31 21, 18 30, 18 30 Z"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          <p className="game-preview__desc">
            Chalo, thoda memory test bhi ho jaaye bachu! Dekhte hain hamari itni
            saari baaton aur moments mein se tumhe kitna yaad hai. Zyada sochna
            mat, cheating allowed nahi hai! 🤭
          </p>
          <button
            type="button"
            className="game-preview__btn"
            onClick={() => navigate('/game-1')}
          >
            Chalo, Test Shuru Karein →
          </button>
        </div>

        {/* Quiz Card Illustration matching reference */}
        <div className="game-preview__illustration" aria-hidden="true">
          <svg
            className="game-preview__svg"
            viewBox="0 0 260 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Burst lines top-right */}
            <path
              d="M196 34 L204 16 M212 42 L228 28 M218 56 L236 52"
              stroke="#edd5be"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Back card */}
            <rect
              x="66"
              y="34"
              width="126"
              height="138"
              rx="10"
              transform="rotate(-8 66 34)"
              fill="#e3c5aa"
              stroke="#a88469"
              strokeWidth="1.5"
            />
            {/* Front cream quiz card */}
            <rect
              x="80"
              y="32"
              width="126"
              height="138"
              rx="10"
              transform="rotate(4 80 32)"
              fill="#f8ebdc"
              stroke="#b89578"
              strokeWidth="1.6"
            />
            {/* Question mark circle */}
            <circle
              cx="141"
              cy="76"
              r="21"
              fill="none"
              stroke="#4a121f"
              strokeWidth="2"
            />
            <text
              x="141"
              y="84"
              textAnchor="middle"
              fill="#4a121f"
              fontSize="24"
              fontFamily="Georgia, serif"
              fontWeight="bold"
            >
              ?
            </text>
            {/* Three horizontal lines */}
            <rect x="104" y="110" width="74" height="7" rx="3.5" fill="#d9baa0" />
            <rect x="104" y="124" width="60" height="7" rx="3.5" fill="#d9baa0" />
            <rect x="104" y="138" width="68" height="7" rx="3.5" fill="#d9baa0" />
            {/* Small cream heart doodles */}
            <path
              d="M36 122 C36 122, 22 110, 23 100 C24 94, 30 92, 34 97 C36 99, 36 100, 36 100 C36 100, 37 99, 39 97 C43 92, 49 94, 50 100 C51 110, 36 122, 36 122 Z"
              stroke="#edd5be"
              strokeWidth="2"
            />
            <path
              d="M226 146 C226 146, 217 139, 218 133 C219 129, 223 128, 225 131 C226 132, 226 133, 226 133 C226 133, 227 132, 228 131 C230 128, 234 129, 235 133 C236 139, 226 146, 226 146 Z"
              stroke="#edd5be"
              strokeWidth="1.8"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
