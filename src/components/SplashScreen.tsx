"use client";

import { useEffect, useState } from "react";
import styles from "./SplashScreen.module.css";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<"loading" | "complete" | "fadeOut">("loading");

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 3;
      });
    }, 20);

    const completeTimeout = setTimeout(() => {
      setStage("complete");
    }, 1800);

    const fadeTimeout = setTimeout(() => {
      setStage("fadeOut");
    }, 2200);

    const completeTimeout2 = setTimeout(() => {
      onComplete();
    }, 2700);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(completeTimeout);
      clearTimeout(fadeTimeout);
      clearTimeout(completeTimeout2);
    };
  }, [onComplete]);

  return (
    <div className={`${styles.splash} ${styles[stage]}`}>
      <div className={styles.background}>
        <div className={styles.orb1}></div>
        <div className={styles.orb2}></div>
        <div className={styles.noise}></div>
      </div>

      <div className={styles.content}>
        <div className={styles.logoMark}>
          <div className={styles.circle}></div>
          <div className={styles.bar} style={{ width: `${progress}%` }}></div>
        </div>

        <div className={styles.textContent}>
          <h1 className={styles.title}>Shipmas</h1>
          <p className={styles.year}>2026</p>
        </div>
      </div>
    </div>
  );
}
