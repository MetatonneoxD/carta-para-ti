import { useCallback, useEffect, useRef, useState } from "react";

export function SceneControls({ audioSrc }: { audioSrc: string | null }) {
  const [atmosphere, setAtmosphere] = useState<"night" | "dawn">("night");
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const resolvedAudio = audioSrc
    ? `${import.meta.env.BASE_URL}${audioSrc.replace(/^\/+/, "")}`
    : undefined;

  useEffect(() => {
    document.documentElement.dataset.atmosphere = atmosphere;
    return () => {
      delete document.documentElement.dataset.atmosphere;
    };
  }, [atmosphere]);

  const toggleAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) {
        await audio.play();
        setPlaying(true);
      } else {
        audio.pause();
        setPlaying(false);
      }
    } catch {
      setPlaying(false);
    }
  }, []);

  return (
    <div className="scene-controls" aria-label="Controles de atmósfera">
      <button
        className="atmosphere-toggle"
        type="button"
        aria-pressed={atmosphere === "dawn"}
        aria-label={atmosphere === "night" ? "Cambiar a luz de amanecer" : "Volver a la atmósfera nocturna"}
        onClick={() => setAtmosphere((current) => current === "night" ? "dawn" : "night")}
      >
        <span className="atmosphere-toggle-glyph" aria-hidden="true">{atmosphere === "night" ? "◐" : "☼"}</span>
        <span className="atmosphere-toggle-label">{atmosphere === "night" ? "NOCHE" : "AMANECER"}</span>
      </button>
      {resolvedAudio && (
        <>
          <button
            className={`ambient-toggle ${playing ? "is-playing" : ""}`}
            type="button"
            aria-pressed={playing}
            aria-label={playing ? "Pausar música ambiental" : "Reproducir música ambiental"}
            onClick={toggleAudio}
          >
            <span className="ambient-bars" aria-hidden="true"><i /><i /><i /></span>
            <span>{playing ? "PAUSAR" : "AUDIO"}</span>
          </button>
          <audio ref={audioRef} src={resolvedAudio} loop preload="none" onPause={() => setPlaying(false)} />
        </>
      )}
    </div>
  );
}
