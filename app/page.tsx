import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectCard from '@/components/ProjectCard';
import { projects, skills } from '@/data/projects';
import styles from './page.module.css';

export default function Home() {
  const professional = projects.filter((p) => p.type === 'professional');
  const personal     = projects.filter((p) => p.type === 'personal');

  return (
    <>
      <Navbar />

      <HeroSection />

      {/* ── About ──────────────────────────────────────────── */}
      <section id="about" className={styles.section}>
        <div className={styles.container}>
          <SectionHeader label="About" title="Who I Am" />
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <p>
                Based in Singapore, I have been working in software development since 2011.
                The first few years were backend Python work on web products. Over time the
                focus shifted toward machine learning and NLP, and for the past several years
                most of my work has been conversational AI — building bots, NLP pipelines,
                and integrating large language models into products used by enterprise clients.
              </p>
              <p>
                My primary language is Python throughout — FastAPI and Flask on the backend,
                spaCy and Hugging Face Transformers for NLP, LangChain and the OpenAI API
                for LLM-based features. Most infrastructure work has been on AWS with Docker
                as standard and PostgreSQL for most database needs.
              </p>
              <p>
                The bulk of my career has been at small Singapore tech companies, usually on
                product teams of four to eight people. I am used to owning features end to end,
                from data pipeline to API to frontend integration. On the side, I build
                personal tools around Telegram bots and document Q&A — one of them ended up
                being used internally at a previous company.
              </p>
            </div>
            <div className={styles.aboutCards}>
              <InfoCard icon="🏢" label="Current" value="Taiger Pte Ltd" sub="Senior AI Engineer" />
              <InfoCard icon="📍" label="Location" value="Singapore" sub="Remote-friendly" />
              <InfoCard icon="🗣️" label="Languages" value="English" sub="Primary working language" />
              <InfoCard icon="🤝" label="Platforms" value="Upwork · LinkedIn" sub="Available now" />
            </div>
          </div>
        </div>
      </section>

      <ExperienceSection />

      {/* ── Projects ───────────────────────────────────────── */}
      <section id="projects" className={styles.section}>
        <div className={styles.container}>
          <SectionHeader label="Projects" title="What I Have Built" />

          <h3 className={styles.subheading}>
            <span className={styles.subDot} style={{ background: '#06b6d4' }} />
            Professional Projects
          </h3>
          <div className={styles.projectGrid}>
            {professional.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>

          <h3 className={styles.subheading} style={{ marginTop: 56 }}>
            <span className={styles.subDot} style={{ background: '#8b5cf6' }} />
            Personal Projects
          </h3>
          <div className={styles.projectGrid}>
            {personal.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills ─────────────────────────────────────────── */}
      <section id="skills" className={styles.section}>
        <div className={styles.container}>
          <SectionHeader label="Skills" title="Technical Stack" />
          <div className={styles.skillsGrid}>
            <SkillGroup label="Languages" items={skills.languages} color="#06b6d4" />
            <SkillGroup label="Frameworks" items={skills.frameworks} color="#10b981" />
            <SkillGroup label="AI / ML" items={skills.aiMl} color="#8b5cf6" />
            <SkillGroup label="Infrastructure" items={skills.infrastructure} color="#f59e0b" />
            <SkillGroup label="Databases" items={skills.databases} color="#ef4444" />
            <SkillGroup label="Practices" items={skills.practices} color="#06b6d4" />
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────── */}
      <section id="contact" className={styles.section}>
        <div className={styles.container}>
          <SectionHeader label="Contact" title="Get in Touch" />
          <div className={styles.contactBox}>
            <p className={styles.contactText}>
              Open to part-time or full-time remote contracts involving chatbot development,
              LLM integration, or Python backend work. I work well async and can join a
              project mid-stream.
            </p>
            <div className={styles.contactLinks}>
              <ContactItem label="Platform" value="Upwork" />
              <ContactItem label="Platform" value="LinkedIn" />
              <ContactItem label="Location" value="Singapore (UTC+8)" />
              <ContactItem label="Response" value="Within 24 hours" />
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Marcus Wong · Singapore · Python Engineer & AI Specialist</p>
      </footer>
    </>
  );
}

/* ── helpers ──────────────────────────────────────────────── */

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className={styles.sectionHeader}>
      <span className={styles.sectionLabel}>{label}</span>
      <h2 className={styles.sectionTitle}>{title}</h2>
    </div>
  );
}

function InfoCard({ icon, label, value, sub }: { icon: string; label: string; value: string; sub: string }) {
  return (
    <div className={styles.infoCard}>
      <span className={styles.infoIcon}>{icon}</span>
      <div>
        <div className={styles.infoLabel}>{label}</div>
        <div className={styles.infoValue}>{value}</div>
        <div className={styles.infoSub}>{sub}</div>
      </div>
    </div>
  );
}

function SkillGroup({ label, items, color }: { label: string; items: string[]; color: string }) {
  return (
    <div className={styles.skillGroup}>
      <h4 className={styles.skillLabel} style={{ color }}>{label}</h4>
      <div className={styles.skillTags}>
        {items.map((item) => (
          <span key={item} className={styles.skillTag}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function ContactItem({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.contactItem}>
      <span className={styles.contactLabel}>{label}</span>
      <span className={styles.contactValue}>{value}</span>
    </div>
  );
}
