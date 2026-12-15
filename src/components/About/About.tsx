import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Users, Globe, Heart, Mic, Cpu, Settings } from 'lucide-react';
import './About.scss';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const techStack = [
    'TypeScript', 'React', 'JavaScript', 'Node.js', 'React Native',
    'Zustand', 'REST API', 'SCSS', 'Git'
  ];

  const alsoWorkingWith = ['Next.js', 'Tailwind CSS', 'Jest', 'PostgreSQL'];

  const highlights = [
    {
      icon: Users,
      text: 'Team Lead',
      description: 'I lead the people side of a small engineering team together with our Tech Lead: hiring, onboarding materials and team communication.'
    },
    {
      icon: Mic,
      text: 'Hiring & Interviews',
      description: 'Screened applications and interviewed candidates in English for frontend, backend and QA roles. Recommended 3 hires in my previous team.'
    },
    {
      icon: Heart,
      text: 'Mentoring',
      description: 'Mentor at The Rolling Scopes School: 12 students across 5 courses, plus code reviews and day-to-day support for junior developers.'
    },
    {
      icon: Code2,
      text: 'Frontend, end to end',
      description: 'Responsive interfaces in React and TypeScript, a cross-platform app in React Native, REST API integration, features from design to deployment.'
    },
    {
      icon: Globe,
      text: 'Clear communication',
      description: 'English C1–C2 and a teaching background, so I can explain technical decisions to developers and to non-technical colleagues.'
    },
    {
      icon: Settings,
      text: 'Team workflow',
      description: 'Introduced a pull request template (task link, what changed, blockers, how to test, screenshots) and Git hooks with Husky that stop stray console logs and failing builds. Made sure the team used them.'
    },
    {
      icon: Cpu,
      text: 'AI tools, with review',
      description: 'I use ChatGPT and Claude for boilerplate, refactoring and first drafts. I make the design decisions and review everything myself. I teach students to debug AI-generated code critically.'
    },
  ];

  return (
    <section id="about" className="about">
      <div className="container about__container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="about__content"
        >
          {/* Header */}
          <div className="about__header">
            <h2 className="about__title">
              <span className="gradient-text">Hi! I'm Helen</span>
            </h2>
            <div className="about__badge">
              <Code2 className="about__badge-icon" />
              <span>Team Lead • Frontend Engineer • Mentor</span>
            </div>
          </div>

          {/* Photo + Bio Row */}
          <div className="about__row">
            {/* Photo */}
            <motion.div
              className="about__photo-wrapper"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="about__photo-glow">
                <img
                  src="./images/profile.png"
                  alt="Helen, Team Lead and Frontend Engineer"
                  className="about__photo"
                />
              </div>
            </motion.div>

            {/* Bio */}
            <div className="about__bio">
              <p className="about__text">
                <strong>Team Lead & Frontend Engineer</strong> with <strong>4+ years of React</strong>,
                building web apps since 2019. I went from web development into React and TypeScript,
                then into team lead roles: first in an international team of 10, now in a small
                healthtech startup building software for medical clinics, where I build the web app
                and lead the people side of the team.
              </p>
              <p className="about__text">
                I have interviewed candidates for frontend, backend, full-stack and QA roles
                (technical and soft-skills rounds), and I mentor students at The Rolling Scopes School.
              </p>
              <p className="about__text about__text--highlight">
                I have a degree in psychology and English language teaching, plus professional
                retraining in software engineering. It shows in how I explain things, review code
                and work with people. I like teams that keep a sustainable pace.
              </p>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="about__highlights">
            {highlights.map((item, index) => (
              <motion.div
                key={item.text}
                className="about__highlight"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <item.icon className="about__highlight-icon" />
                <div>
                  <h4 className="about__highlight-title">{item.text}</h4>
                  <p className="about__highlight-description">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="about__tech">
            <h3 className="about__tech-title">Core Tech Stack</h3>
            <div className="about__tech-grid">
              {techStack.map((tech, index) => (
                <motion.span
                  key={tech}
                  className="about__tech-item"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.05 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            <h4 className="about__tech-subtitle">Also working with</h4>
            <div className="about__tech-grid">
              {alsoWorkingWith.map((tech) => (
                <span key={tech} className="about__tech-item about__tech-item--secondary">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;