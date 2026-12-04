"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./AudioController.module.css";

export default function AudioController({ nightProgress = 0 }) {
  const morningRef = useRef(null);
  const nightRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);

  // Crossfade the two tracks according to the landscape's day/night progress.
  useEffect(() => {
    const progress = Math.min(1, Math.max(0, nightProgress));

    // Equal-power crossfade.
    const dayGain = Math.cos((progress * Math.PI) / 2);
    const nightGain = Math.sin((progress * Math.PI) / 2);

    if (morningRef.current) {
      morningRef.current.volume = volume * dayGain;
    }

    if (nightRef.current) {
      nightRef.current.volume = volume * nightGain;
    }
  }, [nightProgress, volume]);

  // Start or pause both tracks together.
  async function togglePlayback() {
    const morning = morningRef.current;
    const night = nightRef.current;

    if (!morning || !night) return;

    if (isPlaying) {
      morning.pause();
      night.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await Promise.all([morning.play(), night.play()]);
      setIsPlaying(true);
    } catch (error) {
      morning.pause();
      night.pause();
      setIsPlaying(false);
      console.error("Unable to start Yūbhi audio:", error);
    }
  }

  return (
    <>
      <audio
        ref={morningRef}
        src="/audio/morning.mp3"
        loop
        preload="auto"
      />

      <audio
        ref={nightRef}
        src="/audio/night.mp3"
        loop
        preload="auto"
      />

      <div className={styles.audioControl}>
        <button
          className={styles.playButton}
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          aria-pressed={isPlaying}
        >
          <span className={isPlaying ? styles.pauseIcon : styles.playIcon}>
            {isPlaying ? "| |" : "▶"}
          </span>
        </button>

        <div className={styles.audioInfo}>
          <span className={styles.audioLabel}>
            {isPlaying ? "Now Playing: Yūbhi" : "SOUND OFF"}
          </span>

          <input
            className={styles.volumeSlider}
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(event) =>
              setVolume(Number(event.target.value))
            }
            aria-label="Music volume"
          />
        </div>
      </div>
    </>
  );
}
