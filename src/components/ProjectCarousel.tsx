"use client";

import { useState, useEffect } from "react";
import { Project } from "@/types/project";
import styles from "./ProjectCarousel.module.css";

interface ProjectCarouselProps {
  projects: Project[];
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showNavigation, setShowNavigation] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const currentProject = projects[currentIndex];

  const goToNext = () => {
    setDirection("right");
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const goToPrevious = () => {
    setDirection("left");
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToProject = (index: number) => {
    setDirection(index > currentIndex ? "right" : "left");
    setCurrentIndex(index);
    setShowNavigation(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        goToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  return (
    <div className={styles.carousel}>
      <div className={styles.container}>
        <button
          onClick={goToPrevious}
          className={styles.navButton}
          aria-label="Previous project"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className={styles.mainContent}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageContainer}>
              <div
                className={styles.imageTrack}
                key={currentIndex}
                data-direction={direction}
              >
                <img
                  src={currentProject.thumbnail}
                  alt={currentProject.title}
                  className={styles.image}
                />
              </div>
            </div>
          </div>

          <div className={styles.content} key={`content-${currentIndex}`}>
            <div className={styles.header}>
              <span className={styles.dayBadge}>Day {currentProject.day}</span>
              <span className={styles.counter}>
                {currentIndex + 1} / {projects.length}
              </span>
            </div>

            <h2 className={styles.title}>{currentProject.title}</h2>
            <p className={styles.description}>{currentProject.description}</p>

            <a
              href={currentProject.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.viewButton}
            >
              View Project
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 15L15 1M15 1H5M15 1V11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <button
          onClick={goToNext}
          className={styles.navButton}
          aria-label="Next project"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div
        className={styles.thumbnailNavWrapper}
        onMouseEnter={() => setShowNavigation(true)}
        onMouseLeave={() => setShowNavigation(false)}
      >
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${((currentIndex + 1) / projects.length) * 100}%` }}
          />
        </div>

        {showNavigation && (
          <div className={styles.thumbnailNav}>
            {projects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => goToProject(index)}
                className={`${styles.thumbnailButton} ${
                  index === currentIndex ? styles.thumbnailButtonActive : ""
                }`}
                aria-label={`Go to ${project.title}`}
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className={styles.thumbnailImage}
                />
                <span className={styles.thumbnailDay}>Day {project.day}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
