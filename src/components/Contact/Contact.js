import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styled, { keyframes } from 'styled-components';
import emailjs from '@emailjs/browser';
import { theme } from '../../styles/theme';
import { FaPaperPlane, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

const EMAILJS_SERVICE_ID  = 'service_92v6j7w';
const EMAILJS_TEMPLATE_ID = 'template_r8aii01';
const EMAILJS_PUBLIC_KEY  = 'p6-GidjVuNheSN9Xb';

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(37,99,235,0.4); }
  50%       { box-shadow: 0 0 0 8px rgba(37,99,235,0); }
`;

const EMAILJS_SERVICE_ID  = 'service_92v6j7w';
const EMAILJS_TEMPLATE_ID = 'template_r8aii01';
const EMAILJS_PUBLIC_KEY  = 'p6-GidjVuNheSN9Xb';

const ContactSection = styled.section`
  padding: 100px 5%;
  background: ${theme.colors.backgroundLight};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(37,99,235,0.07), transparent 70%);
    bottom: -200px;
    right: -100px;
    border-radius: 50%;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(129,140,248,0.06), transparent 70%);
    top: -100px;
    left: -50px;
    border-radius: 50%;
    pointer-events: none;
  }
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
`;

const SectionSub = styled(motion.p)`
  text-align: center;
  color: ${theme.colors.textSecondary};
  font-size: 0.95rem;
  margin-bottom: 4rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 4rem;
  align-items: start;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const InfoSide = styled(motion.div)``;

const BigLine = styled.h3`
  font-size: 1.9rem;
  font-weight: 700;
  color: ${theme.colors.text};
  line-height: 1.25;
  margin-bottom: 1.2rem;

  span {
    background: linear-gradient(135deg, ${theme.colors.primary}, #818cf8);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: 1.5rem;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 2rem;
  }
`;

const InfoText = styled.p`
  color: ${theme.colors.textSecondary};
  font-size: 1rem;
  line-height: 1.8;
  margin-bottom: 2.5rem;
`;

const ContactMethods = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

const ContactMethod = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1.1rem;

  .icon-wrap {
    width: 48px;
    height: 48px;
    background: rgba(37,99,235,0.1);
    border: 1px solid rgba(37,99,235,0.25);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${theme.colors.primary};
    font-size: 1.1rem;
    flex-shrink: 0;
    animation: ${pulse} 3s ease-in-out infinite;
  }

  .details {
    h4 {
      color: ${theme.colors.text};
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 0.2rem;
    }

    a, span {
      color: ${theme.colors.textSecondary};
      text-decoration: none;
      font-size: 0.88rem;
      transition: color 0.25s ease;
      display: block;

      &:hover { color: ${theme.colors.primary}; }
    }
  }
`;

const ContactForm = styled(motion.form)`
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 18px;
  padding: 2.5rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(37,99,235,0.6), transparent);
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem;

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.3rem;

  label {
    display: block;
    color: ${theme.colors.textSecondary};
    margin-bottom: 0.5rem;
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: 0.03em;
    text-transform: uppercase;
  }

  input,
  textarea {
    width: 100%;
    padding: 0.8rem 1rem;
    background: rgba(30, 41, 59, 0.6);
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 10px;
    color: ${theme.colors.text};
    font-family: inherit;
    font-size: 0.95rem;
    transition: all 0.25s ease;
    box-sizing: border-box;

    &:focus {
      outline: none;
      border-color: ${theme.colors.primary};
      box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
      background: rgba(30, 41, 59, 0.9);
    }

    &::placeholder {
      color: ${theme.colors.textSecondary};
      opacity: 0.5;
    }
  }

  textarea {
    min-height: 140px;
    resize: vertical;
  }
`;

const SubmitBtn = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  background: linear-gradient(135deg, ${theme.colors.primary} 0%, #818cf8 100%);
  color: white;
  border: none;
  padding: 0.9rem 2.2rem;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  box-shadow: 0 0 25px rgba(37,99,235,0.35);
  transition: box-shadow 0.3s ease;
  width: 100%;

  &:hover:not(:disabled) {
    box-shadow: 0 0 40px rgba(37,99,235,0.55);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const FormMessage = styled(motion.div)`
  margin-top: 1rem;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  font-size: 0.88rem;
  text-align: center;

  &.success {
    background: rgba(34,197,94,0.1);
    color: #22c55e;
    border: 1px solid rgba(34,197,94,0.2);
  }

  &.error {
    background: rgba(239,68,68,0.1);
    color: #ef4444;
    border: 1px solid rgba(239,68,68,0.2);
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, success: null, message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ submitting: false, success: false, message: 'Please fill in all required fields.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ submitting: false, success: false, message: 'Please enter a valid email address.' });
      return;
    }

    setStatus({ submitting: true, success: null, message: '' });

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || 'Portfolio Contact',
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus({ submitting: false, success: true, message: "Message sent! I'll get back to you soon." });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({ submitting: false, success: false, message: 'Something went wrong. Please try again.' });
    }
  };

  return (
    <ContactSection id="contact">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Get In Touch
        </SectionTitle>
        <SectionSub
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Open to AI engineering roles, automation projects, and collaborations
        </SectionSub>

        <Grid>
          <InfoSide
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <BigLine>
              Let's build something<br />
              <span>intelligent together.</span>
            </BigLine>
            <InfoText>
              Whether you have a product idea, a technical challenge, or just want
              to connect — feel free to reach out. I typically respond within 24 hours.
            </InfoText>

            <ContactMethods>
              <ContactMethod
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="icon-wrap"><FaMapMarkerAlt /></div>
                <div className="details">
                  <h4>Location</h4>
                  <span>Kolkata, West Bengal, India</span>
                </div>
              </ContactMethod>

              <ContactMethod
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="icon-wrap"><FaEnvelope /></div>
                <div className="details">
                  <h4>Email</h4>
                  <a href="mailto:bhattacharyabuddhadeb147@gmail.com">bhattacharyabuddhadeb147@gmail.com</a>
                </div>
              </ContactMethod>

              <ContactMethod
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="icon-wrap"><FaPhone /></div>
                <div className="details">
                  <h4>Phone</h4>
                  <a href="tel:+918927349484">+91 8927349484</a>
                </div>
              </ContactMethod>
            </ContactMethods>
          </InfoSide>

          <ContactForm
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <FormRow>
              <FormGroup>
                <label>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </FormGroup>
              <FormGroup>
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </FormGroup>
            </FormRow>

            <FormGroup>
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What's this about?"
              />
            </FormGroup>

            <FormGroup>
              <label>Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                required
              />
            </FormGroup>

            <SubmitBtn
              type="submit"
              disabled={status.submitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {status.submitting ? (
                'Sending...'
              ) : (
                <>
                  Send Message <FiArrowRight />
                </>
              )}
            </SubmitBtn>

            {status.message && (
              <FormMessage
                className={status.success ? 'success' : 'error'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {status.message}
              </FormMessage>
            )}
          </ContactForm>
        </Grid>
      </Container>
    </ContactSection>
  );
};

export default Contact;
