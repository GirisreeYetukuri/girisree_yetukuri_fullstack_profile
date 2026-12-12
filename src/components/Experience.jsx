import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Full-Stack React Developer',
      company: 'Freddie Mac',
      location: 'Virginia / Enterprise environment',
      period: 'July 2026 — Present',
      summary: 'Enterprise workflow platform for financial forecasting and modeling, covering scenario setup, scheduling, execution tracking, and reporting.',
      achievements: [
        'Built contract-first REST APIs with backend developers, defining endpoints, schemas, status codes, and errors for parallel mock-server validation.',
        'Integrated Axios interceptors with authentication headers and consistent loading and error handling for scenario and execution workflows.',
        'Managed Redux actions, reducers, selectors, and async states while keeping scenarios, executions, calendars, and filters consistent.',
        'Built conditional multi-step Material UI forms and AG Grid/calendar views with memoization and lazy loading for responsive data-heavy screens.',
        'Implemented state-driven execution progress bars and React Big Calendar drag-and-drop scheduling with legends, filtering, and date navigation.',
        'Designed responsive Figma prototypes and reusable components, and achieved 85% Jest/RTL coverage through test-driven development.',
        'Ran integration tests with FitNesse and automated Jenkins builds, Docker packaging, environment-based configuration, and AI-assisted changes validated before merge.',
      ],
    },
    {
      title: 'Frontend Developer',
      company: 'Health Recovery Solutions',
      location: 'Hoboken, New Jersey · Remote',
      period: 'November 2023 — June 2026',
      summary: 'Cross-platform remote patient monitoring for medical device logistics across healthcare facilities.',
      achievements: [
        'Built React and React Native workflows with shared Redux Toolkit state and TypeScript interfaces, slices, thunks, and reusable components.',
        'Created accessible MUI, Tailwind CSS, and React Native Paper components to WCAG 2.1 with ARIA, keyboard navigation, and screen reader testing.',
        'Published shared npm UI components and custom hooks, and improved responsiveness 40% with Recharts, React Table, memo, lazy loading, and React Query.',
        'Led Webpack Module Federation and Nx architecture, cutting build times 60%, and deployed Azure solutions with OAuth, GitHub Actions, and Azure DevOps.',
      ],
    },
    {
      title: 'Associate Software Engineer',
      company: 'Accenture',
      location: 'Bengaluru, India',
      period: 'August 2022 — August 2023',
      summary: 'Enterprise talent allocation platform for consultant assignments, availability, and resource utilization.',
      achievements: [
        'Built a modular React and TypeScript SPA with JWT authentication for profiles, assignments, availability, and analytics.',
        'Published a reusable Storybook component library and implemented drag-and-drop conflict detection for talent allocation.',
        'Maintained GraphQL search queries and reduced initial load time 30% through memoization, lazy loading, and code splitting.',
      ],
    },
    {
      title: 'Junior React Developer',
      company: 'Nextbrain',
      location: 'Bengaluru, India',
      period: 'August 2021 — June 2022',
      summary: 'Internal request management SPA for workflow tracking, role-based operations, and real-time status updates.',
      achievements: [
        'Built responsive React interfaces with Hooks, Context API, and React Router.',
        'Integrated REST APIs and implemented validated role-based workflows.',
        'Contributed feature branch work across sprint planning and QA coordination in an Agile team.',
      ],
    },
    {
      title: 'Frontend Intern',
      company: 'Terex Soft',
      location: 'Bengaluru, India',
      period: 'January 2021 — July 2021',
      summary: 'Learning management platform for courses, quizzes, assessments, and progress tracking.',
      achievements: [
        'Built course, quiz, and assignment experiences with React and Axios.',
        'Implemented dynamic course progress and form validation.',
        'Applied lazy loading and code splitting to improve page load times.',
      ],
    },
  ];

  return (
    <section className="experience section" id="experience">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-subtitle">03 / Experience</p>
          <h2 className="section-title">From interfaces to systems.</h2>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.title}`}
              className="experience-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: Math.min(index * 0.06, 0.18) }}
            >
              <div className="experience-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="experience-content">
                <header className="experience-header">
                  <div>
                    <p className="experience-company">{exp.company}</p>
                    <h3 className="experience-title">{exp.title}</h3>
                    <p className="experience-location">{exp.location}</p>
                  </div>
                  <p className="experience-period">{exp.period}</p>
                </header>

                <p className="experience-description">{exp.summary}</p>

                <ul className="experience-achievements">
                  {exp.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
