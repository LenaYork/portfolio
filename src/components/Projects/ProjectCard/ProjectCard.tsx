import { motion, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { ExternalLink, Github, Smartphone, Monitor, Globe } from 'lucide-react';
import type { Project } from '../../../types';
import './ProjectCard.scss';

// One place for everything that depends on status.
// `modifier` reuses your existing CSS classes (--active, --ready, --dev),
// so ProjectCard.scss keeps working without renames.
const STATUS = {
  live: { label: 'Live Demo', modifier: 'active' },
  prototype: { label: 'Prototype', modifier: 'ready' },
  'in-development': { label: 'In Development', modifier: 'dev' },
} as const;

const TYPE_ICON: Record<string, LucideIcon> = {
  mobile: Smartphone,
  desktop: Monitor,
  web: Globe,
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const reduceMotion = useReducedMotion();
  const status = STATUS[project.status];
  const TypeIcon = TYPE_ICON[project.type] ?? Globe;

  return (
    <motion.article
      className={`project-card ${project.status === 'prototype' ? 'project-card--ready' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      // index % 3: cards in lower rows don't wait for the whole grid
      transition={{ delay: (index % 3) * 0.1, duration: 0.5 }}
    >
      <div className="project-card__inner">
        {/* Image / fallback */}
        <div className="project-card__image">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt ?? `${project.title} screenshot`}
              loading="lazy"
            />
          ) : (
            <div className="project-card__image-placeholder" aria-hidden="true">
              <TypeIcon className="project-card__type-icon" />
            </div>
          )}
          <div className="project-card__status-badge">
            <span className={`project-card__status project-card__status--${status.modifier}`}>
              {status.label}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="project-card__content">
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__description">{project.description}</p>
          {project.note && <p className="project-card__note">{project.note}</p>}

          <ul className="project-card__tech" aria-label="Technologies">
            {project.techStack.map((tech) => (
              <li key={tech} className="project-card__tech-item">
                {tech}
              </li>
            ))}
          </ul>

          {(project.demoUrl || project.githubUrl) && (
            <div className="project-card__links">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card__link project-card__link--code"
                  aria-label={`${project.title}: source code (opens in a new tab)`}
                >
                  <Github className="project-card__link-icon" aria-hidden="true" />
                  Code
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card__link project-card__link--demo"
                  aria-label={`${project.title}: live demo (opens in a new tab)`}
                >
                  <ExternalLink className="project-card__link-icon" aria-hidden="true" />
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;