import React from 'react';
import { motion } from 'framer-motion';
import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';
import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';

const heartbeat = keyframes`
  0%, 100% { transform: scale(1); }
  25%       { transform: scale(1.25); }
  40%       { transform: scale(1); }
  60%       { transform: scale(1.15); }
`;

const FooterContainer = styled.footer`
  background: ${theme.colors.background};
  padding: 3.5rem 5% 2.5rem;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(255,255,255,0.06);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(37,99,235,0.5), rgba(129,140,248,0.5), transparent);
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.8rem;
`;

const Logo = styled.a`
  font-size: 1.9rem;
  font-weight: 800;
  background: linear-gradient(135deg, ${theme.colors.primary}, #818cf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-decoration: none;
  letter-spacing: -1px;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const SocialLink = styled(motion.a)`
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.1);
  color: ${theme.colors.textSecondary};
  font-size: 1.1rem;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${theme.colors.primary};
    color: ${theme.colors.primary};
    background: rgba(37,99,235,0.1);
    box-shadow: 0 0 14px rgba(37,99,235,0.3);
  }
`;

const NavLinks = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.3rem;
  list-style: none;
`;

const NavLinkItem = styled.li`
  a {
    color: ${theme.colors.textSecondary};
    font-size: 0.88rem;
    font-weight: 500;
    padding: 0.4rem 0.8rem;
    border-radius: 8px;
    transition: all 0.25s ease;
    display: block;
    text-decoration: none;

    &:hover {
      color: ${theme.colors.primary};
      background: rgba(37,99,235,0.08);
    }
  }
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: rgba(255,255,255,0.06);
`;

const Copyright = styled.p`
  color: ${theme.colors.textSecondary};
  font-size: 0.85rem;
  text-align: center;

  a {
    color: ${theme.colors.primary};
    text-decoration: none;
    font-weight: 500;
    transition: color 0.25s ease;
    &:hover { color: #818cf8; }
  }

  .heart {
    color: #ef4444;
    display: inline-block;
    margin: 0 0.3rem;
    animation: ${heartbeat} 2s ease-in-out infinite;
  }
`;

const BackToTop = styled(motion.button)`
  position: fixed;
  bottom: 28px;
  right: 28px;
  width: 46px;
  height: 46px;
  background: linear-gradient(135deg, ${theme.colors.primary}, #818cf8);
  color: white;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  cursor: pointer;
  box-shadow: 0 0 20px rgba(37,99,235,0.4), 0 4px 15px rgba(0,0,0,0.3);
  z-index: 100;

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 40px;
    height: 40px;
    bottom: 20px;
    right: 20px;
    font-size: 1rem;
  }
`;

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
];

const socials = [
  { icon: <FaGithub />, url: 'https://github.com/RahulAIML', label: 'GitHub' },
  { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/buddhadeb-bhattacharya-005768299/', label: 'LinkedIn' },
  { icon: <FaInstagram />, url: 'https://www.instagram.com/rahul.bhattacharya.355?igsh=MW4xOXExbXIxNHY5aA==', label: 'Instagram' },
];

const Footer = () => {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <FooterContainer>
        <FooterContent>
          <Logo href="#" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>BB</Logo>

          <SocialLinks>
            {socials.map((s) => (
              <SocialLink
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.9 }}
              >
                {s.icon}
              </SocialLink>
            ))}
          </SocialLinks>

          <NavLinks>
            {navLinks.map((link) => (
              <NavLinkItem key={link.id}>
                <a href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollTo(link.id); }}>
                  {link.name}
                </a>
              </NavLinkItem>
            ))}
          </NavLinks>

          <Divider />

          <Copyright>
            &copy; {new Date().getFullYear()} Made with <span className="heart"><FaHeart /></span> by{' '}
            <a href="https://github.com/RahulAIML" target="_blank" rel="noopener noreferrer">
              Buddhadeb Bhattacharya
            </a>
          </Copyright>
        </FooterContent>
      </FooterContainer>

      {visible && (
        <BackToTop
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Back to top"
        >
          <FiArrowUp />
        </BackToTop>
      )}
    </>
  );
};

export default Footer;
