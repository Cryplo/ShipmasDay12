"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { SplashScreen } from "@/components/SplashScreen";
import { CursorGlow } from "@/components/CursorGlow";
import styles from "./page.module.css";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <CursorGlow />
      <div className={styles.page}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Shipmas 2026</p>
          <h1 className={styles.title}>11 Projects in 11 Days</h1>
          <p className={styles.subtitle}>
            A journey through design, code, and creativity
          </p>
        </header>

        <main className={styles.main}>
          <ProjectCarousel projects={projects} />
        </main>

        <footer className={styles.footer}>
          <p className={styles.footerText}>
            Built with care during Shipmas
          </p>
        </footer>
      </div>
    </>
  );
}
