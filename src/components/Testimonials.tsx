import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './Testimonials.module.css';

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  quote: string;
  author: string;
  title: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    quote: 'Dieser Duft vermittelt Sicherheit, Seriösität und maskuline Stärke! Er ist Herb gleichzeitig umgibt er die Umgebung von einer wohlen süßen Aura. Not for everyone!',
    author: 'Elvis Z.',
    title: 'Physiotherapeut aus Nürnberg',
    rating: 5,
  },
  {
    quote: 'Poligamija je dozvoljena i eskluziva samo za odabrane muškarce! Miris koji čovjeka čini pravim muškarcem.',
    author: 'Arben Jakupi',
    title: 'Unternehmer und Investor aus Montenegro, Rožaje',
    rating: 5,
  },
  {
    quote: 'Mit über zehn Jahren Erfahrung im Verkauf orientalischer Düfte bewerte ich Poligamia als einen markanten, kompromisslosen und bewusst polarisierenden Duft jenseits des Mainstreams – eine klare Empfehlung für Liebhaber charakterstarker Parfumkunst.',
    author: 'Hakija A.',
    title: 'Unternehmer aus Bosnien, Sarajevo',
    rating: 5,
  },
  {
    quote: 'Honest opinion, I love it. It\'s unique, the notes are well thought out. The sillage is great.',
    author: 'Sajid M.',
    title: 'Entrepreneur and Investor from UAE',
    rating: 5,
  },
  {
    quote: 'Poligamia ist ein außergewöhnlich angenehmer Duft mit warmer, eleganter Ausstrahlung. Dezent im Auftreten, aber spürbar präsent. Er zieht Aufmerksamkeit an, ohne aufdringlich zu sein. Ein Parfum, das im Gedächtnis bleibt – und wirkt.',
    author: 'Faruq al Itali',
    title: 'Unternehmer aus Marokko, Marrakesh',
    rating: 5,
  },
  {
    quote: 'Poligamia steht für ruhige, selbstverständliche Männlichkeit. Keine Süße, kein Lärm. Nur Klarheit und Tiefe. Der Auftakt ist klar und geordnet, doch schnell übernimmt eine souveräne, maskuline Struktur. Zurück bleibt eine holzig-warme, leicht harzige Basis, nah an der Haut, stabil und beständig. Ein Duft für Haltung, nicht für Selbstdarstellung.',
    author: 'Meris C.',
    title: 'IT Security aus Deutschland, Frankfurt a.M.',
    rating: 5,
  },
  {
    quote: 'EXORDIUM ist nicht einfach ein Parfüm – es ist eine Erklärung. Wer es trägt, wird nicht übersehen.',
    author: 'Marcus V.',
    title: 'Unternehmer',
    rating: 5,
  },
  {
    quote: 'Die Komplexität dieses Duftes ist beeindruckend. Er entwickelt sich über Stunden und bleibt einzigartig.',
    author: 'Elena K.',
    title: 'Kunstsammlerin',
    rating: 5,
  },
  {
    quote: 'Endlich ein Duft, der so kompromisslos ist wie ich. POLIGAMIA versteht seine Zielgruppe.',
    author: 'David R.',
    title: 'Kreativdirektor',
    rating: 5,
  },
  {
    quote: 'Die Verarbeitung der Verpackung, der Flasche sowie der goldenen Karte ist einzigartig und absolut überragend. Man merkt sofort, dass hier viel Wert auf Details und Qualität gelegt wurde. Der Duft ist kraftvoll, aber keinesfalls aufdringlich und strahlt Stärke, Eleganz und Selbstbewusstsein aus. Wie der Slogan bereits sagt dieses Parfüm ist wirklich not for Everybody',
    author: 'Adrian D.',
    title: 'Management in Logistik',
    rating: 5,
  },
  {
    quote: 'Seit einigen Wochen begleitet mich dieser Duft im Alltag und hat meine bisherigen Parfums nahezu vollständig ersetzt. Besonders überzeugt mich die perfekte Balance zwischen Präsenz und Zurückhaltung. Der Duft ist deutlich wahrnehmbar, ohne jemals aufdringlich zu wirken oder in der Nase zu stechen. Der Gesamteindruck ist edel, maskulin und äußerst harmonisch. Auch die Haltbarkeit über den gesamten Tag hinweg ist hervorragend und ich habe bereits mehrfach positives Feedback aus meinem Umfeld erhalten. Insgesamt ein Duft, zu dem ich immer wieder gerne zurückkehre.',
    author: 'Egemen U.',
    title: 'Meine Erfahrung mit Poligamia',
    rating: 5,
  },
  {
    quote: 'Ich durfte das Parfüm von Poligamia testen und muss ehrlich sagen, schon die Verpackung macht einen außergewöhnlich hochwertigen Eindruck. Die Box ist edel verarbeitet und jedes Detail wirkt durchdacht. Besonders die goldene Karte verleiht dem gesamten Unboxing-Erlebnis eine exklusive Note. Der Duft selbst hat mich wirklich überrascht. Er ist komplex, aber dennoch angenehm zu tragen und besitzt einen ganz eigenen Charakter, ohne dabei aufdringlich zu sein. Ich freue mich schon jetzt auf das nächste Parfum von Poligamia.',
    author: 'Raua O.',
    title: 'Ein Duft, der von Anfang bis Ende überzeugt',
    rating: 5,
  },
  {
    quote: 'Ich habe lange nach einem Parfum gesucht, das genau meinen Geschmack trifft und dieses hat es geschafft. Für mich vereint es die schönsten Eigenschaften meiner Lieblingsdüfte und schafft dadurch eine perfekte Balance. Besonders beeindruckt hat mich auch das Design. Die Verpackung ist elegant, seriös und vermittelt bereits beim ersten Blick einen exklusiven Eindruck. Auch der Flakon unterstreicht die hohe Qualität und den luxuriösen Charakter des Parfums. Insgesamt ein rundum gelungenes Gesamtpaket, das ich mit bestem Gewissen weiterempfehlen kann.',
    author: 'Suheil M.',
    title: 'Perfekte Balance und zeitloses Design',
    rating: 5,
  },
  {
    quote: 'Als jemand, der seit Jahren eine große Leidenschaft für hochwertige Parfums hat und sehr wählerisch ist, begeistert mich nur selten ein Duft auf Anhieb. Dieser hat es geschafft. Schon das Unboxing vermittelt ein echtes Luxusgefühl: die hochwertige Verpackung, die personalisierte Goldkarte mit eingraviertem Duftnamen und der hervorragend verarbeitete Flakon. Der Duft spielt qualitativ ganz klar in der Liga hochwertiger Nischenparfums, wirkt elegant, modern und charakterstark und hinterlässt einen bleibenden Eindruck, ohne jemals aufdringlich zu wirken. Für mich kann Poligamia problemlos mit deutlich teureren Nischenmarken mithalten. Eine klare Empfehlung.',
    author: 'Emrullah Görsoy',
    title: 'Premium bis ins kleinste Detail',
    rating: 5,
  },
  {
    quote: 'Die Verpackung ist schon auf den ersten Blick ein absoluter Eyecatcher. Besonders überrascht hat mich die kleine goldene Karte, dadurch fühlt man sich sofort wertgeschätzt. Auch der Flakon überzeugt auf ganzer Linie, vor allem der schwere, goldene Deckel vermittelt sofort das Gefühl, ein echtes Premiumprodukt in den Händen zu halten. Und dann der Duft: angenehm süß, aber niemals zu süß, wodurch seine elegante und seriöse Ausstrahlung vollständig erhalten bleibt. Nicht zu würzig, nicht zu süß, sondern genau die perfekte goldene Mitte. Die Maskulinität wurde perfekt getroffen.',
    author: 'Egzon R.',
    title: 'Liebe zum Detail auf höchstem Niveau',
    rating: 5,
  },
  {
    quote: 'Wer geschäftlich viel unterwegs ist, braucht einen Duft, der in jeder Situation überzeugt. Poligamia schafft den Spagat zwischen fruchtig-süßen Noten, angenehmer Frische und einer maskulinen, holzigen Basis perfekt. Dadurch wirkt der Duft sowohl elegant als auch vielseitig. Ich bin mehr als zufrieden und trage ihn mittlerweile nahezu täglich, weltweit. Eine klare Kaufempfehlung.',
    author: 'Kadir K.',
    title: 'Der perfekte Begleiter für den Geschäftsalltag',
    rating: 5,
  },
];

// Single row for the floating effect
const row1 = testimonials;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className={styles.stars}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= rating ? styles.starFilled : styles.starEmpty}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  moreLabel,
  lessLabel,
}: {
  testimonial: Testimonial;
  moreLabel: string;
  lessLabel: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const quoteRef = useRef<HTMLQuoteElement>(null);

  // Show the toggle + fade only when the quote is actually longer than the
  // clamped height. Recomputed on resize since card width changes per breakpoint.
  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;

    const measure = () => {
      // Only meaningful while collapsed (max-height clamp active).
      if (el.style.maxHeight && el.style.maxHeight !== '') return;
      setOverflowing(el.scrollHeight > el.clientHeight + 1);
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [testimonial.quote]);

  const toggle = () => {
    const el = quoteRef.current;
    if (!el) return;

    if (expanded) {
      // Collapse: pin to the current (full) height, then transition down to the clamp.
      el.style.maxHeight = `${el.scrollHeight}px`;
      // Force reflow so the browser registers the starting height before the change.
      void el.offsetHeight;
      el.style.maxHeight = '';
      setExpanded(false);
    } else {
      // Expand: transition from the clamp up to the full content height.
      el.style.maxHeight = `${el.scrollHeight}px`;
      setExpanded(true);
    }
  };

  const handleTransitionEnd = (e: React.TransitionEvent) => {
    if (e.propertyName !== 'max-height') return;
    // Once fully expanded, release the cap so re-flows (resize) aren't clipped.
    if (expanded && quoteRef.current) {
      quoteRef.current.style.maxHeight = 'none';
    }
  };

  return (
    <div className={styles.card}>
      <StarRating rating={testimonial.rating} />
      <div className={styles.quoteWrap}>
        <blockquote
          ref={quoteRef}
          className={styles.quote}
          data-expanded={expanded}
          onTransitionEnd={handleTransitionEnd}
        >
          "{testimonial.quote}"
        </blockquote>
        {overflowing && (
          <span
            className={`${styles.fade} ${expanded ? styles.fadeHidden : ''}`}
            aria-hidden="true"
          />
        )}
      </div>
      <div className={styles.readMoreSlot}>
        {overflowing && (
          <button
            type="button"
            className={styles.readMore}
            onClick={toggle}
            aria-expanded={expanded}
          >
            {expanded ? lessLabel : moreLabel}
          </button>
        )}
      </div>
      <div className={styles.author}>
        <div className={styles.authorInfo}>
          <span className={styles.authorName}>{testimonial.author}</span>
          <span className={styles.authorTitle}>{testimonial.title}</span>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  // Localized title
  const titleText = {
    de: { prefix: 'Was', highlight: 'Auserwählte', suffix: 'sagen' },
    en: { prefix: 'What the', highlight: 'Chosen', suffix: 'say' },
  };

  // Localized "Read more" / "Read less" labels
  const readLabels = {
    de: { more: 'Mehr lesen', less: 'Weniger anzeigen' },
    en: { more: 'Read more', less: 'Show less' },
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.testimonial-header',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.testimonials}>
      {/* Header */}
      <div className={`${styles.header} testimonial-header`}>
        <span className={styles.overline}>{t.testimonials.overline}</span>
        <h2 className={styles.title}>
          {titleText[language].prefix} <span className={styles.titleHighlight}>{titleText[language].highlight}</span> {titleText[language].suffix}
        </h2>
      </div>

      {/* Floating Rows */}
      <div className={styles.rowsWrapper}>
        {/* Row 1 - moves left */}
        <div className={styles.row}>
          <div className={styles.rowTrack} data-direction="left">
            {[...row1, ...row1].map((testimonial, index) => (
              <TestimonialCard
                key={index}
                testimonial={testimonial}
                moreLabel={readLabels[language].more}
                lessLabel={readLabels[language].less}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
