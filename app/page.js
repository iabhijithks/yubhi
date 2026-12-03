
"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";
import AnimatedLandscape from "@/components/AnimatedLandscape";
import AudioController from "@/components/AudioController";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [theme, setTheme] = useState("day");

  // Track progress through the three-stage experience.
  useEffect(() => {
    function updateScrollProgress() {
      const height = window.innerHeight || 1;
      const progress = window.scrollY / height;

      setScrollProgress(clamp(progress, 0, 2));
    }

    updateScrollProgress();

    window.addEventListener("scroll", updateScrollProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  // Load the saved starting theme.
  useEffect(() => {
    const savedTheme = localStorage.getItem("yubhi-theme");

    if (savedTheme === "day" || savedTheme === "night") {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      setTheme(prefersDark ? "night" : "day");
    }
  }, []);

  // Scroll progress controls the reversible day/night transition.
  const scrollBlend = clamp(scrollProgress / 2, 0, 1);

  const nightProgress =
    theme === "day" ? scrollBlend : 1 - scrollBlend;

  // Control the visibility of the interface stages.
  const landingOpacity = 1 - clamp(scrollProgress / 0.8, 0, 1);

  const menuOpacity = clamp(
    (scrollProgress - 1.35) / 0.5,
    0,
    1
  );

  function toggleTheme() {
    const newTheme = theme === "day" ? "night" : "day";

    setTheme(newTheme);
    localStorage.setItem("yubhi-theme", newTheme);
  }

  function scrollToHome() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function scrollToLandscape() {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  }

  function scrollToMenu() {
    window.scrollTo({
      top: window.innerHeight * 2,
      behavior: "smooth",
    });
  }

  return (
    <main className={styles.page}>
      <div className={styles.scrollTrack}>
        <section
          className={`${styles.scene} ${
            theme === "night" ? styles.night : ""
          }`}
        >
          {/* Animated day/night landscape */}
          <AnimatedLandscape
            nightProgress={nightProgress}
            className={styles.landscapeLayer}
          />

          {/* Visual overlay */}
          <div className={styles.overlay} aria-hidden="true" />

          {/* Initial landing screen */}
          <header
            className={styles.header}
            style={{ opacity: landingOpacity }}
          >
            <button
              className={styles.brand}
              onClick={scrollToHome}
            >
              <svg
                className={styles.brandIcon}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M20.5 3.5C11 3.5 4 6.5 4 14c0 3.5 2.5 6 5.5 6 7.5 0 11-7 11-16.5Z"
                  fill="#D8ECA0"
                />
                <path
                  d="M3 21c3.5-6 8-9 13-12"
                  stroke="#D8ECA0"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              Yūbhi
            </button>

            <nav className={styles.navigation}>
              <button onClick={scrollToHome}>Home</button>
              <button onClick={scrollToMenu}>About</button>
              <button onClick={scrollToMenu}>Connect</button>

              <button
  className={styles.themeToggle}
  onClick={toggleTheme}
  aria-label={`Switch starting theme to ${
    theme === "day" ? "night" : "day"
  }`}
>
  <span className={styles.themeIcon}>
    {theme === "day" ? "☾" : "☀"}
  </span>
</button>
            </nav>
          </header>

          {/* Introductory hero */}
          <section
            className={styles.hero}
            style={{
              opacity: landingOpacity,
              transform: `translateY(${-scrollProgress * 35}px)`,
            }}
          >
            <h1>
              Just another dream
              <br />
              in a green grassland...
              <span className={styles.cursor}>|</span>
            </h1>

            <p>Explore. Feel. Breathe.</p>
          </section>

          {/* Scroll indicator */}
          <button
            className={styles.scrollIndicator}
            style={{ opacity: landingOpacity }}
            onClick={scrollToLandscape}
          >
            <span className={styles.mouseIcon}>
              <span />
            </span>

            <span>Scroll down</span>
            <span className={styles.arrow}>⌄</span>
          </button>

          {/* Final floating menu */}
          <section
  className={styles.menuPanel}
  style={{
    opacity: menuOpacity,
    transform: `translateY(${(1 - menuOpacity) * 25}px)`,
    pointerEvents: menuOpacity > 0.95 ? "auto" : "none",
  }}
>
  <h2>✧ Yūbhi</h2>

  <p className={styles.menuDescription}>
    A peaceful corner
    of the internet.
  </p>

  <div className={styles.menuDivider} />

  <div className={styles.aboutSection}>
    <h3>About Me</h3>
    <p>
      I'm a computer science student who loves exploring technology, building things, and learning along the way. Beyond code, I'm drawn to photography, filmmaking, music, and the little details that make life interesting.
    <br></br>
Yūbhi is a small reflection of that creative side — a quiet space to slow down, explore, and share a little piece of myself.
    </p>
  </div>

  <div className={styles.connectSection}>
    <h3>Let's Connect</h3>

    <div className={styles.menuLinks}>
  <a
    href="https://www.linkedin.com/in/iabhijithks"
    target="_blank"
    rel="noopener noreferrer"
  >
    <svg
  className={styles.linkedinIcon}
  viewBox="0 0 24 24"
  fill="currentColor"
  aria-hidden="true"
>
  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.814 20.452H3.861V9h2.953v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
</svg>
    LinkedIn ↗
  </a>

  <a
    href="https://github.com/iabhijithks"
    target="_blank"
    rel="noopener noreferrer"
  >
    <svg
      className={styles.githubIcon}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
    GitHub ↗
  </a>
</div>
  </div>

  
</section>
<button
  className={styles.backHome}
  onClick={scrollToHome}
  style={{
    opacity: menuOpacity,
    transform: `translateY(${(1 - menuOpacity) * 25}px)`,
    pointerEvents: menuOpacity > 0.95 ? "auto" : "none",
  }}
>
  ↑ Back to Home
</button>
                    {/* Day/night audio controller */}
          <AudioController nightProgress={nightProgress} />
        </section>
      </div>
    </main>
  );
}
