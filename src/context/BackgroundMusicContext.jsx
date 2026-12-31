import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const BackgroundMusicContext = createContext({
  isMuted: false,
  toggleMute: () => {},
  pauseForCoach: () => {},
  resumeFromCoach: () => {},
});

const SITE_BGM_SRC = '/audio/site-bgm.m4a';

export function BackgroundMusicProvider({ children }) {
  const audioRef = useRef(null);
  const pausedByCoachRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = new window.Audio(SITE_BGM_SRC);
    audio.loop = true;
    audio.volume = 0.55;
    audioRef.current = audio;

    let unlocked = false;
    const tryPlay = () => {
      if (pausedByCoachRef.current) return;
      audio
        .play()
        .then(() => {
          unlocked = true;
        })
        .catch(() => {
          // Will start on first user interaction
        });
    };

    tryPlay();

    const handleFirstInteraction = () => {
      if (!unlocked && !pausedByCoachRef.current && audioRef.current && !audioRef.current.muted) {
        tryPlay();
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
    };
  }, []);

  const pauseForCoach = useCallback(() => {
    pausedByCoachRef.current = true;
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
  }, []);

  const resumeFromCoach = useCallback(() => {
    pausedByCoachRef.current = false;
    if (audioRef.current && !audioRef.current.muted && audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return;
    setIsMuted((prev) => {
      const next = !prev;
      audioRef.current.muted = next;
      if (!next && !pausedByCoachRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(() => {});
      }
      return next;
    });
  }, []);

  return (
    <BackgroundMusicContext.Provider
      value={{ isMuted, toggleMute, pauseForCoach, resumeFromCoach }}
    >
      {children}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
        title={isMuted ? 'Unmute music' : 'Mute music'}
        style={{
          position: 'fixed',
          bottom: '16px',
          left: '16px',
          zIndex: 55,
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '1px solid rgba(244, 220, 173, 0.55)',
          background: 'rgba(72, 16, 31, 0.85)',
          backdropFilter: 'blur(8px)',
          color: '#fff7eb',
          fontSize: '1rem',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.32)',
          cursor: 'pointer',
        }}
      >
        {isMuted ? '🔇' : '🔊'}
      </button>
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic() {
  return useContext(BackgroundMusicContext);
}
