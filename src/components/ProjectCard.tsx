import { Project } from "@/types/project";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.link}
      >
        <div className={styles.imageContainer}>
          <img
            src={project.thumbnail}
            alt={project.title}
            className={styles.image}
          />
          <span className={styles.dayBadge}>Day {project.day}</span>
        </div>
        <div className={styles.content}>
          <h2 className={styles.title}>{project.title}</h2>
          <p className={styles.description}>{project.description}</p>
          <span className={styles.viewProject}>
            View Project
            <svg
              className={styles.arrow}
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 13L13 1M13 1H3M13 1V11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </a>
    </article>
  );
}
