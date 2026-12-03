import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';
import { FiGithub, FiLinkedin, FiArrowRight, FiTerminal } from 'react-icons/fi';

const floatOrb1 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%       { transform: translate(-40px, 60px) scale(1.05); }
  66%       { transform: translate(60px, -30px) scale(0.95); }
`;

const floatOrb2 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%       { transform: translate(50px, -70px) scale(1.1); }
`;

const floatOrb3 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%       { transform: translate(40px, 20px) scale(0.9); }
  66%       { transform: translate(-30px, -40px) scale(1.05); }
`;

const blink = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
`;

const bounceChev = keyframes`
  0%, 100% { transform: rotate(45deg) translateY(0); opacity: 0.9; }
  50%       { transform: rotate(45deg) translateY(7px); opacity: 0.4; }
`;

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 100px 5% 60px;
  position: relative;
  overflow: hidden;
  background: ${theme.colors.background};
  background-image: radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 32px 32px;
`;

const Orb = styled.div`
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  pointer-events: none;
`;

const Orb1 = styled(Orb)`
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(37,99,235,0.22), transparent 70%);
  top: -150px;
  right: -80px;
  animation: ${floatOrb1} 22s ease-in-out infinite;
`;

const Orb2 = styled(Orb)`
  width: 480px;
  height: 480px;
  background: radial-gradient(circle, rgba(129,140,248,0.18), transparent 70%);
  bottom: -80px;
  left: -60px;
  animation: ${floatOrb2} 28s ease-in-out infinite;
`;

const Orb3 = styled(Orb)`
  width: 340px;
  height: 340px;
  background: radial-gradient(circle, rgba(6,182,212,0.14), transparent 70%);
  top: 38%;
  left: 44%;
  animation: ${floatOrb3} 18s ease-in-out infinite;
`;

const ScrollIndicator = styled(motion.div)`
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  z-index: 2;

  span {
    color: ${theme.colors.textSecondary};
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .chevron {
    width: 22px;
    height: 22px;
    border-right: 2px solid ${theme.colors.primary};
    border-bottom: 2px solid ${theme.colors.primary};
    transform: rotate(45deg);
    animation: bounce 1.6s ease-in-out infinite;
  }

  @keyframes bounce {
    0%, 100% { transform: rotate(45deg) translateY(0); opacity: 1; }
    50%       { transform: rotate(45deg) translateY(7px); opacity: 0.5; }
  }

  @media (max-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  position: relative;
  z-index: 1;
`;

const GreetingBadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(37,99,235,0.1);
  border: 1px solid rgba(37,99,235,0.3);
  color: ${theme.colors.primary};
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-family: 'Fira Code', monospace;
  width: fit-content;

  svg { font-size: 0.8rem; }
`;

const Name = styled(motion.h1)`
  font-size: 5rem;
  font-weight: 800;
  margin: 0;
  line-height: 1.05;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #f8fafc 25%, #93c5fd 55%, #818cf8 85%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: ${theme.breakpoints.md}) { font-size: 3.5rem; }
  @media (max-width: ${theme.breakpoints.sm}) { font-size: 2.4rem; }
`;

const TitleRow = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1.7rem;
  font-weight: 500;
  color: ${theme.colors.textSecondary};
  min-height: 2.6rem;

  @media (max-width: ${theme.breakpoints.md}) { font-size: 1.3rem; }
  @media (max-width: ${theme.breakpoints.sm}) { font-size: 1rem; }
`;

const TypedText = styled.span`
  color: ${theme.colors.text};
`;

const Cursor = styled.span`
  display: inline-block;
  width: 2px;
  height: 1.1em;
  background: ${theme.colors.primary};
  margin-left: 2px;
  vertical-align: middle;
  animation: ${blink} 0.9s step-start infinite;
`;

const Description = styled(motion.p)`
  max-width: 580px;
  font-size: 1.08rem;
  line-height: 1.8;
  color: ${theme.colors.textSecondary};
`;

const ButtonRow = styled(motion.div)`
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 0.4rem;
`;

const CTAButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, ${theme.colors.primary} 0%, #818cf8 100%);
  color: white;
  padding: 0.85rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  box-shadow: 0 0 25px rgba(37,99,235,0.35), 0 4px 15px rgba(0,0,0,0.3);
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 0 40px rgba(37,99,235,0.6), 0 8px 25px rgba(0,0,0,0.4);
  }

  svg { font-size: 1rem; }
`;

const GhostButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: transparent;
  color: ${theme.colors.text};
  padding: 0.85rem 2rem;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.95rem;
  text-decoration: none;
  border: 1px solid rgba(255,255,255,0.14);
  transition: all 0.3s ease;

  &:hover {
    border-color: ${theme.colors.primary};
    color: ${theme.colors.primary};
    background: rgba(37,99,235,0.08);
  }

  svg { font-size: 1rem; }
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  gap: 0.75rem;
  margin-top: 0.5rem;
`;

const SocialLink = styled(motion.a)`
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.12);
  color: ${theme.colors.textSecondary};
  font-size: 1.1rem;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${theme.colors.primary};
    color: ${theme.colors.primary};
    background: rgba(37,99,235,0.1);
    box-shadow: 0 0 14px rgba(37,99,235,0.35);
  }
`;

const StatsRow = styled(motion.div)`
  display: flex;
  gap: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255,255,255,0.07);
  margin-top: 0.5rem;

  @media (max-width: ${theme.breakpoints.sm}) { gap: 1.6rem; }
`;

const StatItem = styled.div`
  h3 {
    font-size: 1.75rem;
    font-weight: 700;
    background: linear-gradient(135deg, #fff 0%, #60a5fa 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;

    @media (max-width: ${theme.breakpoints.sm}) { font-size: 1.35rem; }
  }

  p {
    font-size: 0.7rem;
    color: ${theme.colors.textSecondary};
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-top: 0.3rem;
  }
`;

const ScrollIndicator = styled(motion.button)`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  cursor: pointer;
  z-index: 2;
  background: none;
  border: none;
  padding: 0.5rem;

  span {
    color: ${theme.colors.textSecondary};
    font-size: 0.68rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  .chevron {
    width: 18px;
    height: 18px;
    border-right: 2px solid ${theme.colors.primary};
    border-bottom: 2px solid ${theme.colors.primary};
    transform: rotate(45deg);
    animation: ${bounceChev} 1.6s ease-in-out infinite;
  }

  @media (max-width: ${theme.breakpoints.md}) { display: none; }
`;

const TYPED_TITLES = [
  'AI & Automation Engineer',
  'LLM Systems Builder',
  'RAG & Document AI Expert',
  'Backend AI Architect',
];

function useTypewriter(texts, typeSpeed = 70, deleteSpeed = 35, pauseMs = 2200) {
  const [displayText, setDisplayText] = useState('');
  const [phase, setPhase] = useState('typing');
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const current = texts[idx];

    if (phase === 'typing') {
      if (displayText.length < current.length) {
        const t = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), typeSpeed);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase('deleting'), pauseMs);
      return () => clearTimeout(t);
    }

    if (phase === 'deleting') {
      if (displayText.length > 0) {
        const t = setTimeout(() => setDisplayText(displayText.slice(0, -1)), deleteSpeed);
        return () => clearTimeout(t);
      }
      setPhase('typing');
      setIdx((prev) => (prev + 1) % texts.length);
    }
  }, [displayText, phase, idx, texts, typeSpeed, deleteSpeed, pauseMs]);

  return displayText;
}

const item = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 14 } },
};

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const Hero = () => {
  const typedTitle = useTypewriter(TYPED_TITLES);

  return (
    <HeroSection id="home">
      <Orb1 />
      <Orb2 />
      <Orb3 />

      <HeroContent>
        <motion.div variants={container} initial="hidden" animate="visible">
          <GreetingBadge variants={item}>
            <FiTerminal />
            hello, world — Buddhadeb here
          </GreetingBadge>

          <Name variants={item}>Buddhadeb Bhattacharya</Name>

          <TitleRow variants={item}>
            <TypedText>{typedTitle}</TypedText>
            <Cursor />
          </TitleRow>

          <Description variants={item}>
            AI Engineer based in Toronto — I build multi-agent systems, LLM-powered automation,
            and intelligent backends that move beyond experimentation into production.
            Combining Generative AI, NLP, and computer vision to solve real operational problems.
          </Description>

          <ButtonRow variants={item}>
            <CTAButton
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch <FiArrowRight />
            </CTAButton>
            <GhostButton
              href="https://github.com/RahulAIML"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FiGithub /> GitHub
            </GhostButton>
          </ButtonRow>

          <SocialLinks variants={item}>
            <SocialLink
              href="https://github.com/RahulAIML"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{ y: -3 }}
            >
              <FiGithub />
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/buddhadeb-bhattacharya-005768299/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              whileHover={{ y: -3 }}
            >
              <FiLinkedin />
            </SocialLink>
          </SocialLinks>

          <StatsRow variants={item}>
            <StatItem>
              <h3>2+</h3>
              <p>Years Experience</p>
            </StatItem>
            <StatItem>
              <h3>15+</h3>
              <p>AI Projects</p>
            </StatItem>
            <StatItem>
              <h3>2</h3>
              <p>Production Roles</p>
            </StatItem>
          </StatsRow>
        </motion.div>
      </HeroContent>

      <ScrollIndicator
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll to about"
      >
        <span>Scroll</span>
        <div className="chevron" />
      </ScrollIndicator>
    </HeroSection>
  );
};

export default Hero;
