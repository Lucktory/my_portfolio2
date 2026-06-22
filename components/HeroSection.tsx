import Image from 'next/image';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>

        <div className={styles.text}>
          <div className={styles.badge}>
            <span className={styles.dot} />
            Available for remote contracts
          </div>
          <h1 className={styles.name}>Marcus Wong</h1>
          <p className={styles.role}>
            Python Engineer &amp;{' '}
            <span className={styles.accent}>AI Specialist</span>
          </p>
          <p className={styles.tagline}>
            15 years building backend systems, NLP pipelines, and conversational AI
            for enterprise clients across Singapore and Southeast Asia.
          </p>
          <div className={styles.stack}>
            {['Python', 'FastAPI', 'LangChain', 'OpenAI', 'spaCy', 'React', 'AWS'].map((s) => (
              <span key={s} className={styles.tag}>{s}</span>
            ))}
          </div>
          <div className={styles.actions}>
            <a href="#projects" className={styles.btnPrimary}>View Projects</a>
            <a href="#contact" className={styles.btnSecondary}>Get in Touch</a>
          </div>
        </div>

        <div className={styles.photoWrap}>
          <div className={styles.glow} />
          <div className={styles.photoRing} />
          <div className={styles.photoRingInner} />
          <Image
            src="/marcus-wong.png"
            alt="Marcus Wong"
            width={280}
            height={280}
            className={styles.photo}
            priority
          />
        </div>

      </div>

      <div className={styles.stats}>
        <Stat value="15" label="Years Experience" />
        <Stat value="9"  label="Projects Shipped" />
        <Stat value="3"  label="Companies" />
        <Stat value="SG" label="Based in Singapore" />
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statValue}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}
