import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Day 12</p>
        <h1 className={styles.title}>A Gallery of My First 11 Projects</h1>
        <p className={styles.subtitle}>
          A reflection on the journey so far — each project a stepping stone,
          each day a lesson learned.
        </p>
      </header>

      <main className={styles.main}>
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Built with care during Shipmas 2024
        </p>
      </footer>
    </div>
  );
}
