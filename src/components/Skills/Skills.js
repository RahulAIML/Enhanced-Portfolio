import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { FaCode, FaServer, FaDatabase, FaLaptopCode, FaTools, FaGithub, FaDocker, FaRobot, FaPlug } from 'react-icons/fa';
import { DiPython, DiJava, DiJavascript, DiHtml5, DiCss3, DiVisualstudio } from 'react-icons/di';
import { SiDjango, SiFlask, SiStreamlit, SiGit, SiPostman, SiJupyter, SiPandas, SiNumpy, SiTensorflow, SiPytorch, SiZapier, SiGooglegemini, SiNextdotjs, SiFastapi, SiTypescript } from 'react-icons/si';
import { AiOutlineConsoleSql } from 'react-icons/ai';

const SkillsSection = styled.section`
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
    background: linear-gradient(90deg, #7c3aed, #a78bfa);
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
  margin-bottom: 3.5rem;
`;

const SkillsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const SkillCategory = styled(motion.div)`
  background: rgba(18,18,21,0.65);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px;
  padding: 1.8rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, #7c3aed, #a78bfa);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    border-color: rgba(167,139,250,0.25);
    box-shadow: 0 12px 30px rgba(0,0,0,0.3), 0 0 18px rgba(167,139,250,0.08);
    transform: translateY(-4px);

    &::before { opacity: 1; }
  }

  h3 {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: ${theme.colors.primary};
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 1.4rem;

    svg { font-size: 1.3rem; flex-shrink: 0; }
  }
`;

const SkillsList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

const SkillItem = styled(motion.li)`
  display: flex;
  align-items: center;
  gap: 0.85rem;

  .icon {
    font-size: 1.5rem;
    color: ${theme.colors.primary};
    min-width: 26px;
    display: flex;
    justify-content: center;
    flex-shrink: 0;
    opacity: 0.85;
  }

  .skill-info {
    flex: 1;
    min-width: 0;

    h4 {
      color: ${theme.colors.text};
      font-size: 0.9rem;
      font-weight: 500;
      margin-bottom: 0.4rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .skill-track {
      height: 4px;
      background: rgba(255,255,255,0.08);
      border-radius: 999px;
      overflow: hidden;
    }
  }
`;

const SkillBar = styled(motion.div)`
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #7c3aed 0%, #a78bfa 55%, #34d399 100%);
  box-shadow: 0 0 6px rgba(167,139,250,0.4);
`;

const skillsData = [
  {
    title: 'LLM & Generative AI',
    icon: <FaRobot />,
    skills: [
      { name: 'Google Gemini API', level: 90, icon: <SiGooglegemini /> },
      { name: 'Large Language Models (LLM)', level: 88, icon: <FaRobot /> },
      { name: 'LangGraph (Multi-Agent)', level: 85, icon: <FaRobot /> },
      { name: 'RAG Systems', level: 85, icon: <FaRobot /> },
      { name: 'LayoutLM / Donut', level: 78, icon: <FaCode /> },
      { name: 'Prompt Engineering', level: 87, icon: <FaRobot /> },
    ],
  },
  {
    title: 'Automation & Integration',
    icon: <FaPlug />,
    skills: [
      { name: 'Make (Integromat)', level: 82, icon: <FaPlug /> },
      { name: 'Zapier', level: 80, icon: <SiZapier /> },
      { name: 'Twilio (WhatsApp API)', level: 78, icon: <FaPlug /> },
      { name: 'HubSpot CRM API', level: 75, icon: <FaPlug /> },
      { name: 'Webhook Pipelines', level: 80, icon: <FaPlug /> },
    ],
  },
  {
    title: 'Programming Languages',
    icon: <FaCode />,
    skills: [
      { name: 'Python', level: 90, icon: <DiPython /> },
      { name: 'TypeScript', level: 78, icon: <SiTypescript /> },
      { name: 'JavaScript', level: 78, icon: <DiJavascript /> },
      { name: 'Java', level: 75, icon: <DiJava /> },
    ],
  },
  {
    title: 'Database & Query Language',
    icon: <FaDatabase />,
    skills: [
      { name: 'PostgreSQL', level: 80, icon: <AiOutlineConsoleSql /> },
      { name: 'MySQL', level: 80, icon: <AiOutlineConsoleSql /> },
      { name: 'SQLite', level: 78, icon: <AiOutlineConsoleSql /> },
    ],
  },
  {
    title: 'Frameworks & Backend',
    icon: <FaLaptopCode />,
    skills: [
      { name: 'FastAPI', level: 82, icon: <SiFastapi /> },
      { name: 'Django REST Framework', level: 82, icon: <SiDjango /> },
      { name: 'Flask', level: 78, icon: <SiFlask /> },
      { name: 'Streamlit', level: 80, icon: <SiStreamlit /> },
    ],
  },
  {
    title: 'Web & Frontend',
    icon: <FaCode />,
    skills: [
      { name: 'Next.js', level: 75, icon: <SiNextdotjs /> },
      { name: 'React', level: 80, icon: <FaCode /> },
      { name: 'HTML5', level: 85, icon: <DiHtml5 /> },
      { name: 'CSS3', level: 80, icon: <DiCss3 /> },
    ],
  },
  {
    title: 'Tools & IDEs',
    icon: <FaTools />,
    skills: [
      { name: 'Git', level: 85, icon: <SiGit /> },
      { name: 'GitHub', level: 85, icon: <FaGithub /> },
      { name: 'VS Code', level: 90, icon: <DiVisualstudio /> },
      { name: 'Docker', level: 70, icon: <FaDocker /> },
      { name: 'Postman', level: 80, icon: <SiPostman /> },
      { name: 'Jupyter Notebook', level: 85, icon: <SiJupyter /> },
    ],
  },
  {
    title: 'Data Science & ML',
    icon: <FaLaptopCode />,
    skills: [
      { name: 'NumPy', level: 85, icon: <SiNumpy /> },
      { name: 'Pandas', level: 90, icon: <SiPandas /> },
      { name: 'Matplotlib', level: 80, icon: <SiPandas /> },
      { name: 'Seaborn', level: 80, icon: <SiPandas /> },
      { name: 'Machine Learning', level: 82, icon: <SiTensorflow /> },
      { name: 'Deep Learning', level: 80, icon: <SiPytorch /> },
      { name: 'Hugging Face', level: 75, icon: <SiPytorch /> },
      { name: 'LangChain', level: 70, icon: <SiTensorflow /> },
      { name: 'OpenCV', level: 70, icon: <FaCode /> },
    ],
  },
  {
    title: 'Course Work',
    icon: <FaTools />,
    skills: [
      { name: 'Data Structures & Algorithms', level: 85, icon: <FaCode /> },
      { name: 'Object-Oriented Programming', level: 88, icon: <FaCode /> },
      { name: 'Computer Networks', level: 80, icon: <FaServer /> },
      { name: 'Operating Systems', level: 82, icon: <FaLaptopCode /> },
      { name: 'Data Mining', level: 80, icon: <FaDatabase /> },
      { name: 'Neural Networks', level: 78, icon: <SiTensorflow /> },
      { name: 'Linear Algebra', level: 85, icon: <SiNumpy /> },
      { name: 'Calculus', level: 83, icon: <SiNumpy /> },
      { name: 'Statistics', level: 85, icon: <SiPandas /> },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const categoryVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 14 } },
};

const Skills = () => (
  <SkillsSection id="skills">
    <Container>
      <SectionTitle
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        My Skills
      </SectionTitle>
      <SectionSub
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        Technologies and tools I work with
      </SectionSub>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <SkillsContainer>
          {skillsData.map((category, ci) => (
            <SkillCategory key={ci} variants={categoryVariants}>
              <h3>
                {category.icon}
                {category.title}
              </h3>
              <SkillsList>
                {category.skills.map((skill, si) => (
                  <SkillItem
                    key={si}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 * si }}
                  >
                    <div className="icon">{skill.icon}</div>
                    <div className="skill-info">
                      <h4>{skill.name}</h4>
                      <div className="skill-track">
                        <SkillBar
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, delay: 0.15 + si * 0.07, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  </SkillItem>
                ))}
              </SkillsList>
            </SkillCategory>
          ))}
        </SkillsContainer>
      </motion.div>
    </Container>
  </SkillsSection>
);

export default Skills;
