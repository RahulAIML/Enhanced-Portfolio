import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import styled from 'styled-components';
import { theme } from '../../styles/theme';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 70px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5%;
  background: rgba(9, 9, 11, 0.85);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  z-index: 1000;
  transition: background 0.3s ease, box-shadow 0.3s ease;
  border-bottom: 1px solid rgba(255,255,255,0.05);
`;

const Logo = styled(motion.a)`
  font-size: 1.6rem;
  font-weight: 800;
  background: linear-gradient(135deg, #7c3aed, #a78bfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-decoration: none;
  cursor: pointer;
  letter-spacing: -1px;
`;

const DesktopLinks = styled.ul`
  display: flex;
  list-style: none;
  gap: 0.3rem;

  @media (max-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

const NavItemLink = styled.a`
  color: ${({ $active }) => ($active ? theme.colors.primary : theme.colors.textSecondary)};
  font-weight: 500;
  font-size: 0.92rem;
  position: relative;
  transition: color 0.25s ease;
  text-decoration: none;
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  display: block;
  background: ${({ $active }) => $active ? 'rgba(167,139,250,0.1)' : 'transparent'};

  &:hover {
    color: ${theme.colors.primary};
    background: rgba(167,139,250,0.08);
  }
`;

const HireMeBtn = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%);
  color: #fff;
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 0 16px rgba(167,139,250,0.3);
  transition: box-shadow 0.3s ease;
  white-space: nowrap;

  &:hover { box-shadow: 0 0 28px rgba(167,139,250,0.55); }

  @media (max-width: ${theme.breakpoints.lg}) { display: none; }
`;

const HamburgerBtn = styled.button`
  display: none;
  font-size: 1.3rem;
  color: ${theme.colors.text};
  cursor: pointer;
  z-index: 1001;
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: 8px;
  transition: background 0.2s ease;

  &:hover { background: rgba(167,139,250,0.1); color: ${theme.colors.primary}; }

  @media (max-width: ${theme.breakpoints.lg}) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const MobileOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(4px);
  z-index: 998;
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 70px;
  right: 0;
  width: min(320px, 85vw);
  height: calc(100vh - 70px);
  background: rgba(9,9,11,0.97);
  backdrop-filter: blur(20px);
  border-left: 1px solid rgba(255,255,255,0.08);
  z-index: 999;
  display: flex;
  flex-direction: column;
  padding: 2rem 1.5rem;
  gap: 0.4rem;
  overflow-y: auto;
`;

const MobileNavItem = styled(motion.a)`
  color: ${({ $active }) => ($active ? theme.colors.primary : theme.colors.text)};
  font-weight: 500;
  font-size: 1rem;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: ${({ $active }) => $active ? 'rgba(167,139,250,0.12)' : 'transparent'};
  border: 1px solid ${({ $active }) => $active ? 'rgba(167,139,250,0.2)' : 'transparent'};
  transition: all 0.2s ease;

  &:hover {
    background: rgba(167,139,250,0.1);
    color: ${theme.colors.primary};
    border-color: rgba(167,139,250,0.15);
  }

  .num {
    font-size: 0.72rem;
    color: ${theme.colors.primary};
    font-family: 'Fira Code', monospace;
    min-width: 1.6rem;
    opacity: 0.7;
  }
`;

const NAV_SECTIONS = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];

const LABELS = {
  home: 'Home',
  about: 'About',
  skills: 'Skills',
  experience: 'Experience',
  projects: 'Projects',
  contact: 'Contact',
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers = NAV_SECTIONS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <>
      <Nav style={{
        background: isScrolled ? 'rgba(9,9,11,0.97)' : 'rgba(9,9,11,0.85)',
        boxShadow: isScrolled ? '0 4px 24px rgba(0,0,0,0.25)' : 'none',
      }}>
        <Logo
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={(e) => { e.preventDefault(); scrollTo('home'); }}
        >
          BB
        </Logo>

        <DesktopLinks>
          {NAV_SECTIONS.map((id, i) => (
            <motion.li
              key={id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <NavItemLink
                href={`#${id}`}
                $active={activeSection === id}
                onClick={(e) => { e.preventDefault(); scrollTo(id); }}
              >
                {LABELS[id]}
              </NavItemLink>
            </motion.li>
          ))}
        </DesktopLinks>

        <HireMeBtn
          href="#contact"
          onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          Hire Me
        </HireMeBtn>

        <HamburgerBtn
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </HamburgerBtn>
      </Nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <MobileOverlay
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <MobileMenu
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {NAV_SECTIONS.map((id, i) => (
                <MobileNavItem
                  key={id}
                  href={`#${id}`}
                  $active={activeSection === id}
                  onClick={(e) => { e.preventDefault(); scrollTo(id); }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <span className="num">0{i + 1}</span>
                  {LABELS[id]}
                </MobileNavItem>
              ))}
            </MobileMenu>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
