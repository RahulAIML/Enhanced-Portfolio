import React from 'react';
import { motion } from 'framer-motion';
import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';

const floatCard = keyframes`
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-8px); }
`;

const AboutSection = styled.section`
  padding: 100px 5%;
  background: ${theme.colors.background};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%);
    top: -100px;
    left: -100px;
    border-radius: 50%;
    pointer-events: none;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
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
`;

const SectionSub = styled(motion.p)`
  text-align: center;
  color: ${theme.colors.textSecondary};
  font-size: 0.95rem;
  margin-bottom: 4rem;
`;

const Content = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 4.5rem;
  width: 100%;

  @media (max-width: ${theme.breakpoints.lg}) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`;

const TechProfileCard = styled(motion.div)`
  flex: 1;
  max-width: 420px;
  min-width: 300px;
  background: #0d1117;
  border-radius: 14px;
  border: 1px solid rgba(124,58,237,0.3);
  overflow: hidden;
  font-family: 'Fira Code', 'Courier New', monospace;
  box-shadow: 0 0 50px rgba(124,58,237,0.12), 0 10px 40px rgba(0,0,0,0.5);
  animation: ${floatCard} 6s ease-in-out infinite;
  flex-shrink: 0;

  .card-header {
    background: #161b22;
    padding: 0.65rem 1rem;
    display: flex;
    align-items: center;
    gap: 0.45rem;
    border-bottom: 1px solid rgba(255,255,255,0.07);

    .dot { width: 12px; height: 12px; border-radius: 50%; }
    .dot-red    { background: #ff5f57; }
    .dot-yellow { background: #febc2e; }
    .dot-green  { background: #28c840; }

    .filename { color: #8b949e; font-size: 0.78rem; margin-left: 0.6rem; }
  }

  .card-body {
    padding: 1.4rem 1.6rem;
    font-size: 0.84rem;
    line-height: 2;

    p { margin: 0; }

    .ln  { color: #3d444d; margin-right: 1.2rem; user-select: none; display: inline-block; min-width: 1.4rem; text-align: right; }
    .kw  { color: #ff7b72; }
    .var { color: #79c0ff; }
    .str { color: #a5d6ff; }
    .prop{ color: #ffa657; }
    .br  { color: #f8f8f2; }
    .cmt { color: #3d444d; font-style: italic; }
  }
`;

const TextContent = styled(motion.div)`
  flex: 1;
  min-width: 0;

  @media (max-width: ${theme.breakpoints.lg}) {
    text-align: left;
    width: 100%;
  }
`;

const Para = styled(motion.p)`
  color: ${theme.colors.textSecondary};
  font-size: 1rem;
  line-height: 1.85;
  margin-bottom: 1.2rem;
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(34,197,94,0.1);
  border: 1px solid rgba(34,197,94,0.25);
  color: #22c55e;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 500;
  margin-bottom: 1.5rem;

  .dot {
    width: 8px;
    height: 8px;
    background: #22c55e;
    border-radius: 50%;
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.5; transform: scale(0.85); }
  }
`;

const SkillsList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.6rem 1rem;
  margin-top: 1.8rem;

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const SkillItem = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.88rem;
  color: ${theme.colors.textSecondary};

  &::before {
    content: '▹';
    color: ${theme.colors.primary};
    font-size: 0.75rem;
    flex-shrink: 0;
  }
`;

const About = () => {
  const skills = [
    'Python & TypeScript',
    'Multi-Agent Systems (LangGraph)',
    'Google Gemini & LLMs',
    'YOLOv8 & Computer Vision',
    'RAG & Document AI',
    'FastAPI & Django REST',
    'Docker & Render',
    'Make / Zapier Automation',
    'HubSpot & Twilio APIs',
    'Hugging Face Transformers',
    'Next.js & React',
    'PostgreSQL & SQLite',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { y: 16, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 14 } },
  };

  const codeLines = [
    { n: 1,  jsx: <><span className="kw">const</span> <span className="var">engineer</span> <span className="br">= {'{'}</span></> },
    { n: 2,  jsx: <>&nbsp;&nbsp;<span className="prop">name</span><span className="br">:</span> <span className="str">"Buddhadeb Bhattacharya"</span><span className="br">,</span></> },
    { n: 3,  jsx: <>&nbsp;&nbsp;<span className="prop">location</span><span className="br">:</span> <span className="str">"Toronto, Canada"</span><span className="br">,</span></> },
    { n: 4,  jsx: <>&nbsp;&nbsp;<span className="prop">role</span><span className="br">:</span> <span className="str">"AI Researcher @ Rolplay.ai"</span><span className="br">,</span></> },
    { n: 5,  jsx: <>&nbsp;&nbsp;<span className="prop">focus</span><span className="br">: [</span></> },
    { n: 6,  jsx: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="str">"Multi-Agent AI Systems"</span><span className="br">,</span></> },
    { n: 7,  jsx: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="str">"LLM & RAG Pipelines"</span><span className="br">,</span></> },
    { n: 8,  jsx: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="str">"Computer Vision (YOLOv8)"</span><span className="br">,</span></> },
    { n: 9,  jsx: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="str">"Workflow Automation"</span><span className="br">,</span></> },
    { n: 10, jsx: <>&nbsp;&nbsp;<span className="br">],</span></> },
    { n: 11, jsx: <>&nbsp;&nbsp;<span className="prop">stack</span><span className="br">:</span> <span className="br">[</span><span className="str">"Python"</span><span className="br">,</span> <span className="str">"LangGraph"</span><span className="br">,</span></> },
    { n: 12, jsx: <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="str">"Gemini"</span><span className="br">,</span> <span className="str">"FastAPI"</span><span className="br">,</span> <span className="str">"Docker"</span><span className="br">],</span></> },
    { n: 13, jsx: <>&nbsp;&nbsp;<span className="prop">available</span><span className="br">:</span> <span className="kw">true</span><span className="br">,</span></> },
    { n: 14, jsx: <><span className="br">{'}'}</span><span className="cmt">;</span></> },
  ];

  return (
    <AboutSection id="about">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </SectionTitle>
        <SectionSub
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          AI engineer turning research into production systems
        </SectionSub>

        <Content>
          <TechProfileCard
            initial={{ opacity: 0, x: -40, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="card-header">
              <div className="dot dot-red" />
              <div className="dot dot-yellow" />
              <div className="dot dot-green" />
              <span className="filename">profile.ts</span>
            </div>
            <div className="card-body">
              {codeLines.map((line) => (
                <p key={line.n}>
                  <span className="ln">{line.n}</span>
                  {line.jsx}
                </p>
              ))}
            </div>
          </TechProfileCard>

          <TextContent
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <StatusBadge>
              <span className="dot" />
              Open to new opportunities
            </StatusBadge>

            <Para variants={itemVariants}>
              I'm an AI Engineer based in Toronto, currently building intelligent systems at Rolplay.ai.
              My work spans multi-agent architectures, LLM-powered automation, and computer vision —
              from a final-year 11-agent LangGraph surveillance platform (AwareX) to a production
              WhatsApp AI coaching assistant used by real sales teams.
            </Para>

            <Para variants={itemVariants}>
              Previously at 99IDEAS INFOTECH, I fine-tuned Gemma on custom datasets and built production
              document processing pipelines using LayoutLM and Donut. I combine Python, Gemini,
              FastAPI, and Docker to ship real AI — not just notebooks.
            </Para>

            <Para variants={itemVariants}>
              Technologies I work with:
            </Para>

            <SkillsList>
              {skills.map((skill, i) => (
                <SkillItem key={i} variants={itemVariants} custom={i}>
                  {skill}
                </SkillItem>
              ))}
            </SkillsList>
          </TextContent>
        </Content>
      </Container>
    </AboutSection>
  );
};

export default About;
