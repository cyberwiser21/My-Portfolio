import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { personalInfo } from '../data/portfolioData';
import { EASE_OUT, buttonTap, useCanHover } from '../animations/motionVariants';
import './Header.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const canHover = useCanHover();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  // Sync active indicator with route on subpages, or scroll position on Home
  useEffect(() => {
    const path = location.pathname;
    if (path !== '/') {
      if (path.startsWith('/projects')) setActiveSection('projects');
      else if (path.startsWith('/about')) setActiveSection('about');
      else if (path.startsWith('/contact')) setActiveSection('contact');
      else setActiveSection('');
      return;
    }

    let rafId = null;
    const updateActiveFromScroll = () => {
      rafId = null;
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 16);

      if (scrollTop < 120) {
        setActiveSection('home');
        return;
      }

      if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const offset = 150;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  // Track subtle header border elevation on subpages too
  useEffect(() => {
    if (location.pathname === '/') return;
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Close mobile menu on Escape key press or desktop resize
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        closeMenu();
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 920 && mobileMenuOpen) {
        closeMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    closeMenu();

    if (location.pathname === '/') {
      setActiveSection(sectionId);
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.replaceState(null, '', '/');
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${sectionId}`);
      }
    } else {
      navigate(sectionId === 'home' ? '/' : `/#${sectionId}`);
    }
  };

  return (
    <>
      <motion.header
        className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
      >
        <div className="container header-inner">
          <Link
            to="/"
            className="brand-logo"
            onClick={(e) => handleNavClick(e, 'home')}
          >
            <span className="brand-avatar-wrap" aria-hidden="true">
              {!avatarError ? (
                <img
                  src={personalInfo.avatarUrl || '/Tejas_Patil.jpeg'}
                  alt=""
                  width={32}
                  height={32}
                  className="brand-avatar-img"
                  onError={() => setAvatarError(true)}
                />
              ) : (
                <span className="brand-avatar-fallback">TP</span>
              )}
            </span>
            <span className="brand-name">
              <span>Tejas</span><span className="brand-highlight">Patil.</span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="nav-menu">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.id === 'home' ? '/' : `/#${item.id}`}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavIndicator"
                          className="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="nav-link-label">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <div className="header-social-links" aria-label="Social Profiles">
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="header-social-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                whileHover={canHover ? { y: -2, scale: 1.06 } : undefined}
                whileTap={buttonTap}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </motion.a>
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="header-social-btn"
                aria-label="GitHub Profile"
                title="GitHub"
                whileHover={canHover ? { y: -2, scale: 1.06 } : undefined}
                whileTap={buttonTap}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </motion.a>
            </div>

            <motion.button
              type="button"
              className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              whileTap={buttonTap}
            >
              <span className="hamburger-bar"></span>
              <span className="hamburger-bar"></span>
              <span className="hamburger-bar"></span>
            </motion.button>
          </div>
        </div>

        {/* Scroll Progress Indicator */}
        <motion.div
          className="scroll-progress-bar"
          style={{ scaleX }}
          aria-hidden="true"
        />
      </motion.header>

      {/* Mobile Navigation Drawer & Backdrop via AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-backdrop"
              onClick={closeMenu}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.nav
              className="mobile-nav-drawer"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
            >
              <ul className="mobile-nav-list">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.035, ease: EASE_OUT }}
                    >
                      <a
                        href={item.id === 'home' ? '/' : `/#${item.id}`}
                        className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {item.label}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
