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
        'Built contract-first REST APIs and integrated them with Redux and Axios across scenario setup, scheduling, and execution tracking.',
        'Created responsive Material UI forms, AG Grid views, and drag-and-drop calendar workflows for complex enterprise planning.',
        'Optimized data-heavy screens with lazy loading and memoization, and delivered accessible Figma-based components.',
        'Achieved 85% Jest/RTL coverage and automated Jenkins, Docker, and FitNesse validation across environments.',
      ],
    },
    {
      title: 'Frontend Developer',
      company: 'Health Recovery Solutions',
      location: 'Hoboken, New Jersey · Remote',
      period: 'November 2023 — June 2026',
      summary: 'Cross-platform remote patient monitoring for medical device logistics across healthcare facilities.',
      achievements: [
        'Built React and React Native workflows with shared Redux Toolkit and TypeScript for web and field operations.',
        'Delivered accessible MUI, Tailwind CSS, and React Native Paper components that meet WCAG 2.1 standards.',
        'Improved responsiveness 40% and reduced build times 60% through shared npm components, React optimization, and microfrontends.',
      ],
    },
    {
      title: 'Associate Software Engineer',
      company: 'Accenture',
      location: 'Bengaluru, India',
      period: 'August 2022 — August 2023',
      summary: 'Enterprise talent allocation platform for consultant assignments, availability, and resource utilization.',
      achievements: [
        'Built a modular React and TypeScript SPA with JWT authentication for profiles, assignments, and availability.',
        'Published a reusable Storybook component library and drag-and-drop tools with real-time conflict detection.',
        'Reduced initial load time 30% with memoization and code splitting while maintaining GraphQL search capabilities.',
      ],
    },
    {
      title: 'Junior React Developer',
      company: 'Nextbrain',
      location: 'Bengaluru, India',
      period: 'August 2021 — June 2022',
      summary: 'Internal request management SPA for workflow tracking, role-based operations, and real-time status updates.',
      achievements: [
        'Built responsive role-based React interfaces with Hooks, Context API, React Router, and validated workflows.',
        'Integrated REST APIs for file uploads and multi-stage request tracking in a modular single-page application.',
      ],
    },
    {
      title: 'Frontend Intern',
      company: 'Terex Soft',
      location: 'Bengaluru, India',
      period: 'January 2021 — July 2021',
      summary: 'Learning management platform for courses, quizzes, assessments, and progress tracking.',
      achievements: [
        'Built course, quiz, and progress experiences with React and REST API integration.',
        'Applied lazy loading and code splitting to improve page load performance.',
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
