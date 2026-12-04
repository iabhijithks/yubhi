"use client";

import { useEffect, useMemo, useRef } from "react";
import styles from "./AnimatedLandscape.module.css";

const grassPositions = [
  2, 5, 7, 15, 17, 19,
  29, 32, 34,
  46, 48, 53, 56,
  67, 69, 71, 73,
  84, 87, 89, 91, 94, 97,
];

export default function AnimatedLandscape({
  nightProgress = 0,
  className = "",
}) {
  const sceneRef = useRef(null);
  const safeProgress = Math.min(1, Math.max(0, nightProgress));

  const fireflies = useMemo(() => {
    const positions = [
      // Around the swing and tree
      [70, 34], [75, 42], [80, 31], [84, 47],
      [73, 53], [88, 37], [78, 61], [68, 48],

      // Middle of the landscape
      [42, 63], [54, 44], [61, 72], [35, 48],
      [48, 78], [57, 57], [30, 69], [66, 38],

      // Scattered across the scene
      [12, 58], [20, 76], [27, 39], [39, 83],
      [50, 31], [91, 69], [16, 42], [83, 79],
      [59, 86], [7, 81], [45, 55], [95, 52],
      [24, 62], [72, 78], [33, 29], [86, 58],
      [53, 68], [14, 88], [63, 49], [77, 25],
      [37, 72], [92, 84], [5, 48], [47, 38],
    ];

    return positions.map(([left, top], i) => ({
      id: i,
      left: `${left}%`,
      top: `${top}%`,
      delay: `${-((i * 7) % 19)}s`,
      duration: `${9 + ((i * 11) % 12)}s`,
      size: `${2 + (i % 3)}px`,
    }));
  }, []);

  const pollen = useMemo(() => {
    const positions = [
      [8, 25], [17, 48], [24, 19], [32, 62],
      [39, 35], [46, 72], [53, 22], [61, 49],
      [68, 30], [75, 64], [83, 21], [91, 46],
      [13, 78], [28, 84], [43, 17], [57, 83],
      [72, 43], [88, 76], [19, 34], [64, 68],
    ];

    return positions.map(([left, top], i) => ({
      id: i,
      left: `${left}%`,
      top: `${top}%`,
      delay: `${-((i * 5) % 17)}s`,
      duration: `${12 + ((i * 7) % 12)}s`,
      size: `${2 + (i % 2)}px`,
    }));
  }, []);

  const fallingLeaves = [
    { id: 1, left: "52%", top: "5%", delay: "0s", duration: "19s", color: "#91ad52" },
    { id: 2, left: "65%", top: "12%", delay: "-7s", duration: "23s", color: "#a5bd60" },
    { id: 3, left: "76%", top: "4%", delay: "-12s", duration: "21s", color: "#789747" },
    { id: 4, left: "86%", top: "15%", delay: "-4s", duration: "25s", color: "#b1c76c" },
    { id: 5, left: "94%", top: "7%", delay: "-16s", duration: "20s", color: "#8ba64b" },
    { id: 6, left: "59%", top: "8%", delay: "-10s", duration: "24s", color: "#a0b65b" },
  ];

  const dragonflies = [
    {
      id: 1,
      left: "38%",
      top: "61%",
      delay: "-2s",
      duration: "12s",
    },
    {
      id: 2,
      left: "65%",
      top: "69%",
      delay: "-3s",
      duration: "15s",
    },
    {
      id: 3,
      left: "85%",
      top: "59%",
      delay: "-6s",
      duration: "15s",
    },
    {
      id: 4,
      left: "23%",
      top: "69%",
      delay: "-6s",
      duration: "15s",
    },
    {
      id: 5,
      left: "27%",
      top: "89%",
      delay: "-6s",
      duration: "15s",
    },
    {
      id: 6,
      left: "15%",
      top: "99%",
      delay: "-6s",
      duration: "15s",
    },
  ];

  const butterflies = [
    {
      id: 1,
      left: "35%",
      top: "48%",
      delay: "-4s",
      duration: "18s",
    },
    {
      id: 2,
      left: "58%",
      top: "57%",
      delay: "-11s",
      duration: "22s",
    },
    {
      id: 3,
      left: "79%",
      top: "46%",
      delay: "-7s",
      duration: "20s",
    },
  ];

  const grassBlades = useMemo(
    () =>
      grassPositions.map((left, i) => ({
        id: i,
        left: `${left}%`,
        delay: `${-((i * 1.73) % 7)}s`,
        duration: `${4 + ((i * 1.37) % 4)}s`,
        height: `${18 + ((i * 17) % 32)}px`,
        sway: i % 4 === 0 ? "2deg" : i % 3 === 0 ? "4deg" : "6deg",
      })),
    []
  );

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (event) => {
      const rect = scene.getBoundingClientRect();

      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 5;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.035;
      currentY += (targetY - currentY) * 0.035;

      scene.style.setProperty(
        "--parallax-x",
        `${currentX.toFixed(2)}px`
      );
      scene.style.setProperty(
        "--parallax-y",
        `${currentY.toFixed(2)}px`
      );

      frame = requestAnimationFrame(animate);
    };

    scene.addEventListener("pointermove", onPointerMove, {
      passive: true,
    });

    frame = requestAnimationFrame(animate);

    return () => {
      scene.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className={`${styles.scene} ${className}`}
      style={{ "--night-progress": safeProgress }}
      aria-hidden="true"
    >
      <div className={`${styles.artwork} ${styles.day}`} />
      <div className={`${styles.artwork} ${styles.night}`} />

      <div className={styles.dayLight} />
      <div className={styles.sunRays} />

      <div className={styles.dappledLight}>
        <span className={styles.lightPatch} />
        <span className={styles.lightPatch} />
        <span className={styles.lightPatch} />
        <span className={styles.lightPatch} />
      </div>



      <div className={styles.dayParticles}>
        {pollen.map((particle) => (
          <span
            key={particle.id}
            className={styles.pollen}
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              width: particle.size,
              height: particle.size,
            }}
          />
        ))}
      </div>

      <div className={styles.dayLeaves}>
        {fallingLeaves.map((leaf) => (
          <span
            key={leaf.id}
            className={styles.leaf}
            style={{
              left: leaf.left,
              top: leaf.top,
              animationDelay: leaf.delay,
              animationDuration: leaf.duration,
              "--leaf-color": leaf.color,
            }}
          >
            <svg viewBox="0 0 32 20" aria-hidden="true">
              <path
                d="M2 15 C6 3, 19 -2, 30 4 C27 15, 13 21, 2 15Z"
                fill={leaf.color}
              />
              <path
                d="M3 15 Q16 11 29 4"
                fill="none"
                stroke="#536d36"
                strokeWidth="0.8"
                opacity="0.65"
              />
              <path
                d="M13 11 Q12 7 10 6 M19 9 Q20 6 23 5"
                fill="none"
                stroke="#e1e9ad"
                strokeWidth="0.6"
                opacity="0.6"
              />
            </svg>
          </span>
        ))}
      </div>

      <div className={styles.dayDragonflies}>
        {dragonflies.map((dragonfly) => (
          <span
            key={dragonfly.id}
            className={styles.dragonfly}
            style={{
              left: dragonfly.left,
              top: dragonfly.top,
              animationDelay: dragonfly.delay,
              animationDuration: dragonfly.duration,
            }}
          >
            <svg viewBox="0 0 40 30" aria-hidden="true">
              {/* Upper wings */}
              <path
                className={styles.wing}
                d="M19 14 Q7 -1 3 9 Q7 17 19 16Z"
              />
              <path
                className={styles.wing}
                d="M21 14 Q33 -1 37 9 Q33 17 21 16Z"
              />

              {/* Lower wings */}
              <path
                className={styles.wing}
                d="M19 16 Q7 12 7 24 Q13 27 19 17Z"
              />
              <path
                className={styles.wing}
                d="M21 16 Q33 12 33 24 Q27 27 21 17Z"
              />

              {/* Body */}
              <path
                d="M20 10 Q19 17 20 25"
                fill="none"
                stroke="#526d50"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Head */}
              <circle cx="20" cy="9" r="2.2" fill="#637e50" />
            </svg>
          </span>
        ))}
      </div>

      <div className={styles.dayButterflies}>
        {butterflies.map((butterfly) => (
          <span
            key={butterfly.id}
            className={styles.butterfly}
            style={{
              left: butterfly.left,
              top: butterfly.top,
              animationDelay: butterfly.delay,
              animationDuration: butterfly.duration,
            }}
          >
            <svg viewBox="0 0 40 30" aria-hidden="true">
              <path
                className={styles.butterflyWing}
                d="M19 14 C13 0 2 3 5 14 C8 21 15 19 19 16Z"
              />
              <path
                className={styles.butterflyWing}
                d="M21 14 C27 0 38 3 35 14 C32 21 25 19 21 16Z"
              />
              <path
                className={styles.butterflyWing}
                d="M19 16 C10 13 7 24 15 25 C18 24 19 20 19 16Z"
              />
              <path
                className={styles.butterflyWing}
                d="M21 16 C30 13 33 24 25 25 C22 24 21 20 21 16Z"
              />
              <path
                d="M20 12 Q19 18 20 23"
                fill="none"
                stroke="#665b43"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        ))}
      </div>


      <div className={styles.nightGlow} />
      <div className={styles.shootingStar} />

      <div className={styles.fireflies}>
        {fireflies.map((firefly) => (
          <span
            key={firefly.id}
            className={styles.firefly}
            style={{
              left: firefly.left,
              top: firefly.top,
              animationDelay: firefly.delay,
              animationDuration: firefly.duration,
              width: firefly.size,
              height: firefly.size,
            }}
          />
        ))}
      </div>

      <div className={styles.grassAtmosphere}>
        {grassBlades.map((blade) => (
          <span
            key={blade.id}
            className={styles.blade}
            style={{
              left: blade.left,
              animationDelay: blade.delay,
              animationDuration: blade.duration,
              height: blade.height,
              "--sway": blade.sway,
            }}
          />
        ))}
      </div>
    </div>
  );
}
