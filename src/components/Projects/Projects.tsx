import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ProjectCard from './ProjectCard/ProjectCard';
import { projects } from '../../data/projects';
import './Projects.scss';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="container projects__container">
        < motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }
          }
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="projects__header"
        >
          <h2 className="projects__title" id="projects-title">
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="projects__subtitle">
            Personal projects: what each one does, what it's built with, and where to try it.
          </p>
        </motion.div >

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div >
    </section >
  );
};

export default Projects;