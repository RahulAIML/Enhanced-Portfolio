import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';
import { FiGithub, FiExternalLink, FiFolder, FiCpu, FiCode } from 'react-icons/fi';

const shimmer = keyframes`
  0%   { background-position: 200% center; }
  100% { background-position: -200% center; }
`;

const ProjectsSection = styled.section`
  padding: 100px 5%;
  background: ${theme.colors.backgroundLight};
  position: relative;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${theme.colors.text};
  margin-bottom: 1rem;
  text-align: center;
  display: block;
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, ${theme.colors.primary}, #818cf8);
    border-radius: 2px;
    margin: 12px auto 0;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 2rem;
  }
`;

const SectionSub = styled(motion.p)`
  text-align: center;
  color: ${theme.colors.textSecondary};
  font-size: 0.95rem;
  margin-bottom: 2.5rem;
`;

const Filters = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 3rem;
`;

const FilterButton = styled(motion.button)`
  background: ${({ $active }) => $active
    ? 'linear-gradient(135deg, #2563eb 0%, #818cf8 100%)'
    : 'transparent'};
  border: 1px solid ${({ $active }) => $active
    ? 'transparent'
    : 'rgba(37,99,235,0.35)'};
  color: ${({ $active }) => $active ? '#fff' : theme.colors.primary};
  padding: 0.5rem 1.6rem;
  border-radius: 999px;
  font-size: 0.9rem;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.25s ease;
  box-shadow: ${({ $active }) => $active ? '0 0 18px rgba(37,99,235,0.35)' : 'none'};

  &:hover {
    background: ${({ $active }) => !$active && 'rgba(37,99,235,0.08)'};
    border-color: ${theme.colors.primary};
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 1.6rem;

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const ProjectThumb = styled.div`
  height: 150px;
  border-radius: 10px;
  background: ${({ $category }) =>
    $category === 'aiml'
      ? 'linear-gradient(135deg, #0c4a6e 0%, #0ea5e9 40%, #22c55e 100%)'
      : 'linear-gradient(135deg, #312e81 0%, #6366f1 40%, #22d3ee 100%)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.85);
  margin-bottom: 1.2rem;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;

  .icon { font-size: 2.4rem; filter: drop-shadow(0 2px 8px rgba(0,0,0,0.3)); }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%);
  }
`;

const ProjectCard = styled(motion.div)`
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.5rem;
  position: relative;
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(37,99,235,0.6), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    border-color: rgba(37,99,235,0.3);
    box-shadow: 0 20px 45px rgba(0,0,0,0.4), 0 0 25px rgba(37,99,235,0.08);
    transform: translateY(-6px);

    &::before { opacity: 1; }
  }

  .project-title {
    color: ${theme.colors.text};
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 0.65rem;
  }

  .project-description {
    color: ${theme.colors.textSecondary};
    font-size: 0.9rem;
    line-height: 1.65;
    margin-bottom: 1rem;
    flex: 1;
  }

  .project-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-bottom: 0.9rem;

    span {
      font-size: 0.72rem;
      color: #10b981;
      background: rgba(16,185,129,0.1);
      padding: 0.2rem 0.6rem;
      border-radius: 999px;
      border: 1px solid rgba(16,185,129,0.22);
    }
  }

  .project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.1rem;

    span {
      font-size: 0.75rem;
      color: ${theme.colors.primary};
      background: rgba(37,99,235,0.1);
      padding: 0.2rem 0.65rem;
      border-radius: 999px;
      border: 1px solid rgba(37,99,235,0.18);
    }
  }

  .project-links {
    display: flex;
    gap: 1rem;
    margin-top: auto;
    padding-top: 0.75rem;
    border-top: 1px solid rgba(255,255,255,0.06);

    a {
      color: ${theme.colors.textSecondary};
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.85rem;
      text-decoration: none;
      transition: all 0.25s ease;

      &:hover {
        color: ${theme.colors.primary};
        transform: translateY(-2px);
      }

      svg { font-size: 0.95rem; }
    }
  }
`;

const projectsData = [
  {
    id: 1,
    title: 'AwareX — Multi-Agent Surveillance',
    description: 'B.Tech final-year project: a memory-augmented, 11-agent LangGraph surveillance platform combining YOLOv8 object detection, Gemini reasoning, FastAPI backend, and Next.js dashboard — fully Dockerized.',
    tags: ['Python', 'YOLOv8', 'LangGraph', 'Gemini', 'FastAPI', 'Next.js', 'Docker'],
    badges: ['11-Agent System', 'Computer Vision'],
    github: 'https://github.com/RahulAIML/ATM-Surveillance--AGENT',
    demo: null,
    category: 'aiml',
  },
  {
    id: 2,
    title: 'Rolplay Sales AI Coach',
    description: 'Production WhatsApp AI coaching assistant for sales teams — uses Google Gemini and HubSpot for pre-meeting briefings, post-meeting analysis, and automated CRM updates. Deployed on Render with Twilio and Microsoft Graph webhooks.',
    tags: ['Python', 'Flask', 'Gemini', 'HubSpot', 'Twilio', 'PostgreSQL', 'Render'],
    badges: ['Production', 'WhatsApp AI'],
    github: 'https://github.com/RahulAIML/Rolplay_Sales_Simulation',
    demo: null,
    category: 'aiml',
  },
  {
    id: 3,
    title: 'CodeGen AI Assistant',
    description: 'Streamlit AI coding assistant powered by DeepSeek Coder (1.3B). Generates Python from natural language, runs automatic EDA on uploaded CSV/XLSX files, and renders Seaborn visualizations.',
    tags: ['Python', 'DeepSeek', 'Transformers', 'Streamlit', 'Pandas', 'Seaborn'],
    badges: ['LLM Code Gen', 'EDA'],
    github: 'https://github.com/RahulAIML/Codegen-ai-assistant-data-explorer',
    demo: null,
    category: 'aiml',
  },
  {
    id: 4,
    title: 'San Diego Ozone Prediction',
    description: 'Predicts ozone concentration in San Diego from ocean upwelling indices (CUTI/BEUTI) and meteorological data using Random Forest / XGBoost, served via Flask REST API, React frontend, and deployed on Render.',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'Flask', 'React', 'SQLite', 'Render'],
    badges: ['Deployed', 'ML Pipeline'],
    github: 'https://github.com/RahulAIML/San-Diego-ozone-concentration-prediction-Render-Deployment',
    demo: null,
    category: 'aiml',
  },
  {
    id: 5,
    title: 'Autonomous Drone Landing',
    description: 'Simulation of a GPS-free drone that navigates between waypoints using visual odometry and performs precision landmark landing with OpenCV and Pygame. Phases 1 & 2 complete.',
    tags: ['Python', 'OpenCV', 'Pygame', 'NumPy', 'Visual Odometry'],
    badges: ['CV', 'Robotics', 'Simulation'],
    github: 'https://github.com/RahulAIML/Drone_Project-LandingWithoutGPS',
    demo: null,
    category: 'aiml',
  },
  {
    id: 6,
    title: 'Twitter Sentiment Analysis',
    description: 'NLP pipeline that classifies tweet sentiment (positive / negative) using tokenization, stemming, TF-IDF feature extraction, and scikit-learn / TensorFlow classifiers.',
    tags: ['Python', 'TensorFlow', 'scikit-learn', 'NLP', 'TF-IDF'],
    badges: ['NLP'],
    github: 'https://github.com/RahulAIML/Twitter-Sentiment-Analysis',
    demo: null,
    category: 'aiml',
  },
  {
    id: 7,
    title: 'SmartPay Dashboard',
    description: 'Responsive payment analytics dashboard with charts, navigation, and authentication — clean UI/UX built with React and Tailwind CSS.',
    tags: ['React', 'Tailwind CSS', 'Chart.js', 'React Router'],
    badges: ['React', 'Charts'],
    github: 'https://github.com/RahulAIML/SmartPay',
    demo: null,
    category: 'frontend',
  },
  {
    id: 8,
    title: 'Recipe Finder App',
    description: 'Real-time recipe search with TheMealDB API — filter by ingredients and meal type with a clean React hooks implementation.',
    tags: ['React', 'Axios', 'TheMealDB API', 'React Hooks'],
    badges: ['REST API'],
    github: 'https://github.com/RahulAIML/recipe-finder-app',
    demo: null,
    category: 'frontend',
  },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'aiml', name: 'AI / ML' },
    { id: 'frontend', name: 'Frontend' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter);

  return (
    <ProjectsSection id="projects">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          My Projects
        </SectionTitle>
        <SectionSub
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          A selection of AI/ML systems and frontend applications
        </SectionSub>

        <Filters>
          {filters.map((filter) => (
            <FilterButton
              key={filter.id}
              $active={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {filter.name}
            </FilterButton>
          ))}
        </Filters>

        <AnimatePresence mode="wait">
          <ProjectsGrid key={activeFilter}>
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
              >
                <ProjectThumb $category={project.category}>
                  {project.category === 'aiml' ? (
                    <FiCpu className="icon" />
                  ) : (
                    <FiCode className="icon" />
                  )}
                </ProjectThumb>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                {project.badges?.length > 0 && (
                  <div className="project-badges">
                    {project.badges.map((b, i) => <span key={i}>{b}</span>)}
                  </div>
                )}

                <div className="project-tech">
                  {project.tags.map((tag, i) => <span key={i}>{tag}</span>)}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="View source on GitHub">
                      <FiGithub /> View Code
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="Open live demo">
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                </div>
              </ProjectCard>
            ))}
          </ProjectsGrid>
        </AnimatePresence>
      </Container>
    </ProjectsSection>
  );
};

export default Projects;
