export default function FinalEndingScreen() {
  return (
    <div className="ending-screen" aria-label="Final Ending">
      {/* Subtle floating champagne-gold sparkles */}
      <div className="ending-sparkles" aria-hidden="true">
        <span className="ending-sparkle" style={{ top: '18%', left: '16%', animationDelay: '0s' }}>
          ✦
        </span>
        <span className="ending-sparkle" style={{ top: '24%', right: '18%', animationDelay: '1.2s' }}>
          ★
        </span>
        <span className="ending-sparkle" style={{ bottom: '22%', left: '22%', animationDelay: '2.1s' }}>
          ✦
        </span>
        <span className="ending-sparkle" style={{ bottom: '18%', right: '20%', animationDelay: '0.8s' }}>
          ✦
        </span>
      </div>

      <div className="ending-content">
        <div className="ending-heart" aria-hidden="true">
          ❤️
        </div>

        <h1 className="ending-line ending-line--1">
          And that&apos;s our little universe. ❤️
        </h1>

        <p className="ending-line ending-line--2">
          Every memory, every adventure, every little moment — all ours.
        </p>

        <div className="ending-divider" aria-hidden="true" />

        <p className="ending-line ending-line--3">To be continued...</p>
      </div>
    </div>
  );
}
