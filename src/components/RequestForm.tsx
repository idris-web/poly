import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './RequestForm.module.css';

gsap.registerPlugin(ScrollTrigger);

const INVITATION_URL = 'https://reserve.poligamia.eu/invitation';

export default function RequestForm() {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.teaser-element',
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const teaserText = {
    de: {
      overline: 'Nur mit Einladung',
      title: 'Der Zugang wird gewährt.',
      titleHighlight: 'Nicht gesucht.',
      subtitle: 'EXORDIUM wählt seine Träger. Reserviert wird ausschließlich mit Einladung.',
      cta: 'Einladung einlösen',
      hint: 'Ohne Einladung kein Kauf.',
    },
    en: {
      overline: 'By Invitation Only',
      title: 'Access will be granted.',
      titleHighlight: 'Not sought.',
      subtitle: 'EXORDIUM chooses its wearers. Reservations by invitation only.',
      cta: 'Redeem an invitation',
      hint: 'No invitation, no purchase.',
    },
  };

  return (
    <section ref={sectionRef} id="request" className={styles.request}>
      <div className={styles.container}>
        <div className={styles.teaserWrapper}>
          <span className={`${styles.overline} teaser-element`}>
            {teaserText[language].overline}
          </span>

          <h2 className={`${styles.teaserTitle} teaser-element`}>
            {teaserText[language].title}<br />
            <span className={styles.titleHighlight}>{teaserText[language].titleHighlight}</span>
          </h2>

          <p className={`${styles.teaserSubtitle} teaser-element`}>
            {teaserText[language].subtitle}
          </p>

          <a
            href={INVITATION_URL}
            className={`${styles.reserveButton} teaser-element`}
          >
            {teaserText[language].cta}
            <span className={styles.reserveArrow} aria-hidden="true">&rarr;</span>
          </a>

          <p className={`${styles.teaserHint} teaser-element`}>
            {teaserText[language].hint}
          </p>
        </div>
      </div>
    </section>
  );
}
