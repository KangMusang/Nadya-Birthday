import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const attemptAutoplay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setIsPlaying(false);
      });
  };

  useEffect(() => {
    attemptAutoplay();

    const handleFirstInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        attemptAutoplay();
      }
    };

    document.addEventListener("click", handleFirstInteraction, { once: true });
    document.addEventListener("keydown", handleFirstInteraction, { once: true });
    document.addEventListener("touchstart", handleFirstInteraction, { once: true });

    return () => {
      document.removeEventListener("click", handleFirstInteraction);
      document.removeEventListener("keydown", handleFirstInteraction);
      document.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, []);

  const toggleMusic = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/lagu.mp3"
        loop
        preload="auto"
        style={{ display: "none" }}
      />

      <button
        onClick={toggleMusic}
        data-testid="button-music-toggle"
        title={isPlaying ? "Matikan musik" : "Hidupkan musik"}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          zIndex: 9999,
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          boxShadow: isPlaying
            ? "0 0 0 0 rgba(99,102,241,0.4), 0 4px 15px rgba(99,102,241,0.5)"
            : "0 4px 15px rgba(0,0,0,0.2)",
          animation: isPlaying ? "pulse-ring 2s ease-in-out infinite" : "none",
          transition: "box-shadow 0.3s ease",
          color: "white",
        }}
      >
        {isPlaying ? (
          <Music size={20} />
        ) : (
          <VolumeX size={20} />
        )}

        {isPlaying && (
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              animation: "ripple 2s ease-out infinite",
              border: "2px solid rgba(99,102,241,0.6)",
            }}
          />
        )}
      </button>

      <style>{`
        @keyframes pulse-ring {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(99,102,241,0.4), 0 4px 15px rgba(99,102,241,0.5);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(99,102,241,0), 0 4px 15px rgba(99,102,241,0.5);
          }
        }
        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
