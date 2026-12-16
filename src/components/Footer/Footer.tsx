import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { contactLinks } from '../../data/contacts';
import './Footer.scss';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const showToast = (text: string) => {
    window.clearTimeout(timer.current);
    setToast(text);
    timer.current = window.setTimeout(() => setToast(null), 2500);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Email copied to clipboard');
    } catch {
      showToast(`Could not copy. Email: ${text}`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Left column */}
        <div className="footer__info">
          <h3 className="footer__title">Let's Connect</h3>
          <p className="footer__description">Open to remote roles in the EU</p>
          <button type="button" onClick={scrollToTop} className="footer__back-to-top">
            ↑ Back to top
          </button>
        </div>

        {/* Right column: contacts */}
        <div className="footer__social">
          {contactLinks.map((link, index) => {
            const motionProps = {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: index * 0.1 },
              whileHover: { y: -5, scale: 1.1 },
            };

            const content = (
              <>
                <link.icon className="footer__social-icon" aria-hidden="true" />
                <span className="footer__social-label">{link.label}</span>
              </>
            );

            return 'href' in link ? (
              <motion.a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                {...motionProps}
              >
                {content}
              </motion.a>
            ) : (
              <motion.button
                key={link.id}
                type="button"
                className="footer__social-link footer__social-link--button"
                onClick={() => copyToClipboard(link.copyText)}
                aria-label="Copy email address"
                {...motionProps}
              >
                {content}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Live region: always in the DOM so screen readers announce the toast */}
      <div className="footer__toast-region" aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.div
              className="footer__toast"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-container">
          <p className="footer__copyright">
            © {currentYear} Helen. Built with React, TypeScript & SCSS
          </p>
          <p className="footer__credits">Frontend Engineer Portfolio</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;