import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import Reveal from '../../components/Reveal/Reveal';
import { projects } from '../../data/projects';
import styles from './Projects.module.scss';

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle title="My projects" />
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.12} y={60}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;