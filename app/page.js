
"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";
import AnimatedLandscape from "@/components/AnimatedLandscape";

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
                {theme === "day" ? "☾" : "☀"}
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
            <h2>✦ Yūbhi</h2>

            <p className={styles.menuDescription}>
              A peaceful corner
              <br />
              of the internet.
            </p>

            <div className={styles.menuDivider} />

            <div className={styles.menuLinks}>
              <span>About Me</span>
              <span>Let's Connect</span>
            </div>

            <p className={styles.keepExploring}>
              ✧ Keep exploring...
            </p>

            <button
              className={styles.backHome}
              onClick={scrollToHome}
            >
              ↑ Back to Home
            </button>
          </section>
        </section>
      </div>
    </main>
  );
}
