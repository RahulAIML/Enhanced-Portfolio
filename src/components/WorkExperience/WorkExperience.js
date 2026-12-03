import React from 'react';
import { motion } from 'framer-motion';
import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';
import { FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa';
import { FiCalendar } from 'react-icons/fi';

const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 0 2px ${theme.colors.primary}, 0 0 12px rgba(37,99,235,0.5); }
  50%       { box-shadow: 0 0 0 2px ${theme.colors.primary}, 0 0 22px rgba(37,99,235,0.8); }
`;

const ExperienceSection = styled.section`
  padding: 100px 5%;
  background: ${theme.colors.background};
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
  margin-bottom: 4rem;
`;

const Timeline = styled.div`
  position: relative;
  max-width: 860px;
  margin: 0 auto;
  padding-left: 2.4rem;

  &::before {
    content: '';
    position: absolute;
    left: 8px;
    top: 18px;
    bottom: 18px;
    width: 2px;
    background: linear-gradient(to bottom, ${theme.colors.primary} 0%, rgba(37,99,235,0.15) 100%);
    border-radius: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding-left: 2rem;
  }
`;

const TimelineEntry = styled(motion.div)`
  position: relative;
  margin-bottom: 2.5rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const TimelineDot = styled.div`
  position: absolute;
  left: -2.1rem;
  top: 1.6rem;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: ${theme.colors.primary};
  border: 3px solid ${theme.colors.background};
  animation: ${pulseGlow} 3s ease-in-out infinite;
  z-index: 1;

  @media (max-width: ${theme.breakpoints.sm}) {
    left: -1.7rem;
    width: 14px;
    height: 14px;
    top: 1.8rem;
  }
`;

const EntryCard = styled.div`
  background: rgba(30, 41, 59, 0.55);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px;
  padding: 2rem;
  transition: all 0.35s ease;

  &:hover {
    border-color: rgba(37,99,235,0.3);
    box-shadow: 0 12px 35px rgba(0,0,0,0.3), 0 0 20px rgba(37,99,235,0.08);
    transform: translateY(-3px);
  }
`;

const EntryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 0.6rem;
`;

const PositionTitle = styled.h3`
  font-size: 1.35rem;
  color: ${theme.colors.text};
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: ${theme.colors.primary};
    font-size: 1rem;
    flex-shrink: 0;
  }
`;

const DateBadge = styled.div`
  background: rgba(37,99,235,0.12);
  border: 1px solid rgba(37,99,235,0.25);
  color: ${theme.colors.primary};
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  font-size: 0.82rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  white-space: nowrap;
  font-family: 'Fira Code', monospace;

  svg { font-size: 0.75rem; }
`;

const CompanyRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 0.4rem;
`;

const CompanyName = styled.span`
  font-size: 1.05rem;
  color: ${theme.colors.primary};
  font-weight: 500;
`;

const MetaBadge = styled.span`
  font-size: 0.75rem;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: rgba(148,163,184,0.1);
  color: ${theme.colors.textSecondary};
  border: 1px solid rgba(148,163,184,0.15);
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
`;

const BulletList = styled.ul`
  margin-top: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`;

const BulletItem = styled.li`
  color: ${theme.colors.textSecondary};
  font-size: 0.93rem;
  line-height: 1.65;
  padding-left: 1.3rem;
  position: relative;

  &::before {
    content: '▸';
    position: absolute;
    left: 0;
    color: ${theme.colors.primary};
    font-size: 0.75rem;
    top: 0.08em;
  }
`;

const WorkExperience = () => {
  const experiences = [
    {
      id: 1,
      position: 'AI Researcher',
      company: 'RolPlay',
      type: 'Full-time',
      mode: 'Remote',
      location: 'Mexico',
      date: 'Nov 2025 – Present',
      current: true,
      responsibilities: [
        'Building and optimizing AI-driven products across conversational AI, workflow automation, and intelligent document systems.',
        'Developing AI-powered coaching and communication platforms, language assessment applications, dashboard systems, and scalable automation workflows for business operations.',
        'Driving AI automation using Make and Zapier — integrating CRM systems, WhatsApp workflows, email automation, and webhook pipelines.',
        'Conducting in-depth research on large language models, multimodal AI systems, and avatar-based AI solutions to enhance product intelligence.',
        'Key areas: Generative AI & LLM research, conversational AI architecture, AI-powered dashboards, multi-tenant systems, and AI model evaluation.',
      ],
    },
    {
      id: 2,
      position: 'Machine Learning Engineer',
      company: '99IDEAS INFOTECH SERVICES',
      type: 'Full-time',
      mode: 'Remote',
      location: 'Pune, India',
      date: 'Mar 2025 – Nov 2025',
      current: false,
      responsibilities: [
        'Fine-tuned the Gemma language model on a custom dataset via Hugging Face APIs to build a high-accuracy document information extractor (90%+ validation accuracy).',
        'Designed and deployed a production-grade document processing system converting unstructured documents into structured JSON using NLP and transformer-based models (LayoutLM, Donut).',
        'Built and deployed RESTful APIs using Django REST Framework and Docker; validated all endpoints using Postman with comprehensive test coverage.',
        'Worked closely with frontend and backend teams to integrate AI services seamlessly into a live production environment.',
        'Followed Agile development practices using Git for version control, contributing directly to a customer-facing product.',
      ],
    },
  ];

  return (
    <ExperienceSection id="experience">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Work Experience
        </SectionTitle>
        <SectionSub
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Professional roles in AI engineering and machine learning
        </SectionSub>

        <Timeline>
          {experiences.map((exp, i) => (
            <TimelineEntry
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <TimelineDot />
              <EntryCard>
                <EntryHeader>
                  <PositionTitle>
                    <FaBriefcase />
                    {exp.position}
                  </PositionTitle>
                  <DateBadge>
                    <FiCalendar />
                    {exp.date}
                  </DateBadge>
                </EntryHeader>

                <CompanyRow>
                  <CompanyName>{exp.company}</CompanyName>
                  <MetaBadge>{exp.type}</MetaBadge>
                  <MetaBadge>{exp.mode}</MetaBadge>
                  <MetaBadge>
                    <FaMapMarkerAlt style={{ fontSize: '0.65rem' }} />
                    {exp.location}
                  </MetaBadge>
                  {exp.current && (
                    <MetaBadge style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e', borderColor: 'rgba(34,197,94,0.25)' }}>
                      ● Current
                    </MetaBadge>
                  )}
                </CompanyRow>

                <BulletList>
                  {exp.responsibilities.map((r, idx) => (
                    <BulletItem key={idx}>{r}</BulletItem>
                  ))}
                </BulletList>
              </EntryCard>
            </TimelineEntry>
          ))}
        </Timeline>
      </Container>
    </ExperienceSection>
  );
};

export default WorkExperience;
