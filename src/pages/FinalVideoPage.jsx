import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FinalEndingScreen from '../components/FinalEndingScreen';
import { useBackgroundMusic } from '../context/BackgroundMusicContext';
import { FINAL_VIDEO } from '../data/finalVideo';
import '../styles/game1.css';
import '../styles/finalVideo.css';

export default function FinalVideoPage() {
  const navigate = useNavigate();
  const { pauseForCoach, resumeFromCoach } = useBackgroundMusic();
  const [showEnding, setShowEnding] = useState(false);

  // Keep this final video page free of global background music
  useEffect(() => {
    pauseForCoach();
    return () => {
      resumeFromCoach();
    };
  }, [pauseForCoach, resumeFromCoach]);

  if (showEnding) {
    return <FinalEndingScreen />;
  }

  return (
    <div className="scrapbook-paper final-video-page page-enter">
      {/* Subtle floating scrapbook hearts & stars */}
      <div className="floating-decor" aria-hidden="true">
        <span className="floating-item" style={{ top: '14%', left: '7%', fontSize: '1.15rem' }}>
          ♡
        </span>
        <span
          className="floating-item floating-item--gold"
          style={{ top: '26%', right: '8%', fontSize: '1.2rem', animationDelay: '1.5s' }}
        >
          ✦
        </span>
        <span
          className="floating-item"
          style={{ top: '76%', left: '6%', fontSize: '1rem', animationDelay: '2.7s' }}
        >
          ♡
        </span>
      </div>

      <main className="final-video-container">
        <div className="final-video-top-bar">
          <button
            type="button"
            className="game1-back-btn"
            onClick={() => navigate('/hackathons')}
          >
            ← Back to Our Hackathon Memories
          </button>
        </div>

        <header className="final-video-header">
          <h1 className="final-video-title">A Little Something For You ❤️</h1>
          <p className="final-video-subtitle">
            And after all these memories, here&apos;s something I wanted you to
            see...
          </p>
        </header>

        <div className="final-video-frame-wrap">
          <div className="final-video-backing" aria-hidden="true" />
          <div className="final-video-frame">
            <span
              className="washi-tape washi-tape--gold washi-tape--top-center"
              aria-hidden="true"
            />
            <div className="final-video-box">
              {FINAL_VIDEO.videoSrc ? (
                <video
                  className="final-video-player"
                  src={FINAL_VIDEO.videoSrc}
                  controls
                  playsInline
                  preload="metadata"
                  onEnded={() => setShowEnding(true)}
                />
              ) : (
                <div className="final-video-placeholder">
                  <span className="final-video-placeholder__icon" aria-hidden="true">
                    ▶
                  </span>
                  <p className="final-video-placeholder__title">
                    Personal Video Recording
                  </p>
                  <p className="final-video-placeholder__hint">
                    Your video will appear right here once uploaded ♡
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="final-video-closing">Made with love, just for you. ❤️</p>
      </main>
    </div>
  );
}
