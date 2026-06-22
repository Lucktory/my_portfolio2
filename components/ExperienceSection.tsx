import styles from './ExperienceSection.module.css';

const experience = [
  {
    company: 'Taiger Pte Ltd',
    location: 'Singapore',
    role: 'Senior AI Engineer',
    period: 'Oct 2019 — Present',
    current: true,
    description:
      'Product engineering on conversational AI and document intelligence systems for enterprise clients in banking and insurance. Python for all backend and AI work, React for the frontend configuration tools.',
    highlights: [
      'Built NLP chatbot pipelines using spaCy and Hugging Face Transformers — in production for 3 enterprise clients',
      'Integrated OpenAI API with LangChain RAG approach into document Q&A product (2023)',
      'Designed FastAPI multi-tenant bot configuration platform with React frontend',
      'Set up CI/CD with GitHub Actions — automated testing and AWS deployment on merge',
    ],
  },
  {
    company: 'ViSenze Pte Ltd',
    location: 'Singapore',
    role: 'Software Engineer',
    period: 'Mar 2014 — Sep 2019',
    current: false,
    description:
      'Python engineering at a visual AI company building image search and recognition tools for e-commerce platforms. Mix of backend API work and ML pipeline maintenance.',
    highlights: [
      'Built Flask REST APIs serving image similarity results — average response under 300ms with Redis caching',
      'Maintained and retrained TensorFlow image classification models for e-commerce clients',
      'Migrated model serving from bare EC2 to Docker — cut deployment from 2 hours to under 20 minutes',
      'Wrote Python data ingestion pipelines for client product image feeds to AWS S3',
    ],
  },
  {
    company: 'Zopim Technologies Pte Ltd',
    location: 'Singapore',
    role: 'Software Engineer',
    period: 'Jun 2011 — Feb 2014',
    current: false,
    description:
      'Backend work on a live chat support platform used by small and medium businesses worldwide. Stack was Python throughout, with Django handling most of the web layer.',
    highlights: [
      'Built webhook integrations with Salesforce, Zoho, and HubSpot — queue-based delivery with retry logic',
      'Rewrote chat transcript export module in Django — fixed malformed HTML in ~1 in 20 exports',
      'Built keyword auto-response engine — first exposure to text processing in production',
    ],
  },
];

const education = [
  {
    school: 'National University of Singapore (NUS)',
    location: 'Singapore',
    degree: 'Bachelor of Computing (Computer Science)',
    period: 'Aug 2007 — May 2011',
    highlights: [
      'Final year project: rule-based FAQ chatbot for the university IT helpdesk, built in Python',
      'Electives in AI, data mining, and human-computer interaction',
      'Participated in NUS Hackers — first exposure to open-source collaboration',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <>
      {/* ── Work Experience ─────────────────────────────── */}
      <section id="experience" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Experience</span>
            <h2 className={styles.sectionTitle}>Work History</h2>
          </div>

          <div className={styles.timeline}>
            {experience.map((job, i) => (
              <div key={i} className={styles.timelineItem}>
                <div className={styles.timelineLine}>
                  <div className={`${styles.dot} ${job.current ? styles.dotActive : ''}`} />
                  {i < experience.length - 1 && <div className={styles.line} />}
                </div>
                <div className={styles.card}>
                  <div className={styles.cardTop}>
                    <div>
                      <h3 className={styles.company}>{job.company}</h3>
                      <p className={styles.location}>{job.location}</p>
                    </div>
                    {job.current && <span className={styles.currentBadge}>Current</span>}
                  </div>
                  <div className={styles.rolePeriod}>
                    <span className={styles.role}>{job.role}</span>
                    <span className={styles.period}>{job.period}</span>
                  </div>
                  <p className={styles.description}>{job.description}</p>
                  <ul className={styles.highlights}>
                    {job.highlights.map((h, j) => (
                      <li key={j} className={styles.highlight}>
                        <span className={styles.arrow}>›</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education ───────────────────────────────────── */}
      <section id="education" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Education</span>
            <h2 className={styles.sectionTitle}>Academic Background</h2>
          </div>

          <div className={styles.eduGrid}>
            {education.map((edu, i) => (
              <div key={i} className={styles.eduCard}>
                <div className={styles.eduIcon}>🎓</div>
                <div className={styles.eduBody}>
                  <h3 className={styles.eduSchool}>{edu.school}</h3>
                  <p className={styles.eduLocation}>{edu.location}</p>
                  <p className={styles.eduDegree}>{edu.degree}</p>
                  <p className={styles.eduPeriod}>{edu.period}</p>
                  <ul className={styles.highlights} style={{ marginTop: 16 }}>
                    {edu.highlights.map((h, j) => (
                      <li key={j} className={styles.highlight}>
                        <span className={styles.arrow}>›</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
