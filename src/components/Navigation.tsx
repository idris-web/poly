import { useEffect, useState } from 'react';
import styles from './Navigation.module.css';
import { useLanguage } from '../i18n/LanguageContext';

const RESERVE_URL = 'https://reserve.poligamia.eu';

type NavigationMode = 'landing' | 'legal';

interface NavigationProps {
  mode?: NavigationMode;
}

export default function Navigation({ mode = 'landing' }: NavigationProps) {
  const { language, setLanguage, t } = useLanguage();
  const isLegal = mode === 'legal';
  const [scrolled, setScrolled] = useState(isLegal);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isLegal) {
      setScrolled(true);
      return;
    }
    const handleScroll = () => {
      // The bar gets slightly slimmer once the page has moved
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLegal]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close the menu with Escape, or when the screen turns wide (phone rotated)
  useEffect(() => {
    if (!menuOpen) return;
    const wide = window.matchMedia('(min-width: 769px)');
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [menuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  const linkPrefix = isLegal ? '/' : '';
  const logoHref = isLegal ? '/' : '#';
  const onSectionLinkClick = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isLegal) {
      setMenuOpen(false);
      return;
    }
    scrollToSection(e, id);
  };

  return (
    <>
      <nav
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''} ${
          menuOpen ? styles.menuOpen : ''
        }`}
      >
        <div className={styles.container}>
          {/* Logo */}
          <a href={logoHref} onClick={() => setMenuOpen(false)} className={styles.logo}>
            <img src="/poligamia-logo-icon.svg" alt="Poligamia" className={styles.logoIcon} />
          </a>

          {/* Nav Links (Desktop) */}
          <div className={styles.links}>
            <a
              href={`${linkPrefix}#manifest`}
              onClick={onSectionLinkClick('manifest')}
              className={styles.link}
            >
              {t.nav.manifest}
            </a>
            <a
              href={`${linkPrefix}#exordium`}
              onClick={onSectionLinkClick('exordium')}
              className={styles.link}
            >
              {t.nav.exordium}
            </a>
            <a
              href={`${linkPrefix}#access`}
              onClick={onSectionLinkClick('access')}
              className={styles.link}
            >
              {t.nav.access}
            </a>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.langSwitch}
              onClick={() => setLanguage(language === 'de' ? 'en' : 'de')}
              aria-label="Switch language"
            >
              {language === 'de' ? 'EN' : 'DE'}
            </button>

            {/* Login (Desktop) */}
            <a href={RESERVE_URL} className={styles.login}>
              {t.nav.login}
            </a>

          </div>

          {/* Hamburger Menu (Mobile) */}
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>
        </div>
      </nav>

      {/* Mobile menu: full screen, same frosted glass as the bar */}
      <div id="mobile-menu" className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.drawerContent}>
          <a
            href={`${linkPrefix}#manifest`}
            onClick={onSectionLinkClick('manifest')}
            className={styles.drawerLink}
          >
            {t.nav.manifest}
          </a>
          <a
            href={`${linkPrefix}#exordium`}
            onClick={onSectionLinkClick('exordium')}
            className={styles.drawerLink}
          >
            {t.nav.exordium}
          </a>
          <a
            href={`${linkPrefix}#access`}
            onClick={onSectionLinkClick('access')}
            className={styles.drawerLink}
          >
            {t.nav.access}
          </a>
          <div className={styles.drawerFooter}>
            <a href={RESERVE_URL} className={styles.drawerLogin}>
              {t.nav.login}
            </a>
            <div className={styles.drawerLang}>
              <button
                className={styles.drawerLangSwitch}
                onClick={() => setLanguage('de')}
                aria-pressed={language === 'de'}
              >
                Deutsch
              </button>
              <button
                className={styles.drawerLangSwitch}
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
