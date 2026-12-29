/// <reference types="vite/client" />
import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Braces,
  PanelsTopLeft,
  Database,
  Wrench,
  BrainCircuit,
  Network,
  BookOpen,
  Plane,
  Award,
  Camera,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { SocialIcon } from './components/SocialIcon';
import { Studio, Rosette } from './components/Studio';
import { Exhibit } from './components/Exhibits';
import { Journey } from './components/Journey';
import { ProjectVisual } from './components/ProjectVisuals';
import { ResumeContent } from './components/ResumeContent';
import { ProjectPage } from './pages/ProjectPage';
import {
  AWARDS,
  EDUCATION,
  JOURNEY,
  PROFILE,
  PROJECTS,
  PUBLICATION,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
  getProjectBySlug,
  sitePath,
  projectPath,
  type ProjectSlug,
  type ProjectCaseStudy,
} from './data/portfolio';

const strengths: { title: string; text: string; link: string; slug: ProjectSlug }[] = [
  {
    title: 'Full-Stack Apps',
    text: 'I built Kalam AI from the writing interface to the API, authentication and MongoDB chat history.',
    slug: 'kalam-ai',
    link: 'Kalam AI',
  },
  {
    title: 'Applied AI & ML',
    text: 'I connected TensorFlow and Spleeter to a Flask app so users can isolate vocals and inspect each track.',
    slug: 'intelligent-audio-separation',
    link: 'Audio Engineering',
  },
  {
    title: 'Campus Research',
    text: `I co-authored a navigation study. On our test route, A* explored ${PUBLICATION.benchmarks.fewerCellsPct} fewer cells than Dijkstra at the same cost.`,
    slug: 'institution-map-navigation',
    link: 'CampusNav',
  },
];

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="name">
      <div className="identity">
        <div className="meta">
          <span className="available">Open to internships</span>
          <span className="location">
            <MapPin size={15} />
            {PROFILE.location}
          </span>
        </div>
        <h1 id="name">
          Agam <em>Singh</em>
          <span>.</span>
        </h1>
        <p className="role">{PROFILE.titleLine}</p>
        <p className="degree-line">
          <GraduationCap size={20} aria-hidden="true" />
          {PROFILE.degree} <span>·</span> <span className="sr-only">Expected</span>{' '}
          {PROFILE.expectedGraduation}
        </p>
        <div className="actions">
          <a href="#projects" className="btn primary">
            View Projects <ArrowDown size={18} />
          </a>
          <a href="#skills" className="skill-action">
            Technical Skills <ArrowDown size={16} />
          </a>
        </div>
      </div>
      <Studio />
    </section>
  );
}

function WhyMe() {
  return (
    <section id="why-me" className="wrap why">
      <h2>
        Why Should We Hire{' '}
        <em>
          Agam Singh?
          <svg viewBox="0 0 240 15" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M2 11 Q104 -3 238 7 Q128 4 4 14 Z M19 14 Q118 3 216 11 Q128 7 19 14"
              fill="currentColor"
            />
          </svg>
        </em>
      </h2>
      <div className="trio">
        {strengths.map(({ title, text, link, slug }) => (
          <article className="strength" key={slug}>
            <div>
              <span className="sketch" aria-hidden="true" />
              <h3>{title}</h3>
            </div>
            <p>{text}</p>
            <div className="strength-links">
              <a className="text-link" href={projectPath(slug)}>
                {link} <ArrowUpRight size={17} />
              </a>
              {getProjectBySlug(slug)?.hasPaper && (
                <a className="text-link" href={PUBLICATION.pdf} target="_blank" rel="noreferrer">
                  Paper (PDF) <ArrowUpRight size={17} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectEntry({ project: p, index }: { project: ProjectCaseStudy; index: number }) {
  const isLead = index === 0;
  const layout = isLead ? 'lead-project' : index <= 2 ? 'spread' : 'catalogue';
  return (
    <article className={'feature ' + layout}>
      <div className="project-art">
        {index <= 2 ? <Exhibit slug={p.slug} /> : <ProjectVisual slug={p.slug} />}
      </div>
      <div className="feature-info">
        <div className="eyebrow">
          <span>{p.index}</span>
          {isLead ? 'Solo project · Research' : p.domain}
        </div>
        <h3>
          <a href={projectPath(p.slug)}>
            {p.shortTitle ?? p.title}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </h3>
        <p>{p.tagline}</p>
        {isLead && (
          <div className="finding">
            <strong>{PUBLICATION.benchmarks.fewerCellsPct}</strong>
            <span>fewer cells explored by A* on the benchmark route</span>
          </div>
        )}
        <ul className="tags" aria-label="Core technologies">
          {p.stack
            .filter((t) => !['HTML', 'CSS', 'Networking', 'Traffic Analysis'].includes(t))
            .slice(0, isLead ? 5 : 4)
            .map((t) => (
              <li key={t}>{t}</li>
            ))}
        </ul>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="wrap block-section">
      <div className="section-row">
        <h2>Projects</h2>
        <span className="eyebrow">
          <Rosette /> {String(PROJECTS.length).padStart(2, '0')} case studies
        </span>
      </div>
      <div className="gallery">
        {PROJECTS.map((project, index) => (
          <ProjectEntry key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

const icons = {
  languages: Braces,
  web: PanelsTopLeft,
  databases: Database,
  tools: Wrench,
  ai: BrainCircuit,
  cs: Network,
};
function Skills() {
  return (
    <section id="skills" className="tinted">
      <div className="wrap block-section">
        <h2>
          Technical <em>Skills</em>
        </h2>
        <div className="skill-list">
          {SKILL_CATEGORIES.map((group) => {
            const Icon = icons[group.id];
            return (
              <div key={group.id}>
                <h3>
                  <Icon size={23} />
                  {group.title}
                </h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="wrap block-section" id="experience">
      <div className="section-row">
        <h2>Experience</h2>
        <span className="eyebrow">Internships</span>
      </div>
      <ol className="timeline">
        {JOURNEY.filter((j) => j.type === 'Internship').map((j) => (
          <li key={j.index}>
            <div className="timeline-date">
              <strong>{j.period}</strong>
              <span>{j.mode}</span>
            </div>
            <article>
              <h3>{j.title}</h3>
              <strong>{j.organization}</strong>
              <p>{j.description}</p>
              <a
                href={j.repo}
                className="text-link"
                target="_blank"
                rel="noreferrer"
                aria-label={'Internship work on GitHub for ' + j.title}
              >
                Internship work <ArrowUpRight size={16} />
              </a>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="wrap block-section">
      <h2>Education</h2>
      <div className="academic">
        {EDUCATION.map((e, i) => (
          <article key={e.id}>
            <div className="eyebrow">
              <GraduationCap size={22} />
              {['Graduation', 'Class 12th', 'Class 10th'][i]}
            </div>
            <h3>{e.degree}</h3>
            <p>
              {e.institution}, {e.location}
            </p>
            <strong>{e.current ? 'Expected ' + PROFILE.expectedGraduation : e.period}</strong>
            <p>
              {e.board && e.board + ' · '}
              {e.score}
            </p>
            <p>{e.highlights[0]}</p>
          </article>
        ))}
      </div>
      <div className="coursework">
        <h3>Undergraduate coursework</h3>
        {EDUCATION[0].courseGroups.map((group) => (
          <p key={group.title}>
            <strong>{group.title}</strong>
            {group.items.join(', ')}
          </p>
        ))}
      </div>
    </section>
  );
}
function Training() {
  const activities = [
    ...JOURNEY.filter((item) => item.type !== 'Internship').map((item) => ({
      ...item,
      icon: item.type === 'Workshop' ? BookOpen : Plane,
    })),
    ...AWARDS.filter((item) => ['Participation', 'Winner'].includes(item.type)).map((item) => ({
      ...item,
      organization: item.issuer,
      icon: item.type === 'Winner' ? Camera : Award,
    })),
  ];
  return (
    <section id="training" className="wrap block-section">
      <h2>
        Training &amp; <em>Recognition</em>
      </h2>
      <div className="activities">
        {activities.map(({ title, type, organization, period, icon: Icon }) => (
          <article key={title}>
            <span className="activity-icon">
              <Icon size={23} aria-hidden="true" />
            </span>
            <div>
              <span className="eyebrow">
                {type} · {period}
              </span>
              <h3>{title}</h3>
              <p>{organization}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [feedback, setFeedback] = useState('');
  const timeout = useRef<number>();
  useEffect(() => () => window.clearTimeout(timeout.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setFeedback('Copied');
    } catch {
      setFeedback('Select the address to copy it manually.');
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setFeedback(''), 3000);
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <h2>
              Let’s <em>talk.</em>
            </h2>
            <p>I’m looking for an internship in full-stack development or AI engineering.</p>
            <a className="download-resume" href={sitePath('Agam-Singh-Resume.pdf')} download>
              <Download size={17} />
              Download Resume
            </a>
          </div>
          <div className="contact-links">
            <div>
              <a href={'mailto:' + PROFILE.email}>
                <Mail size={18} />
                {PROFILE.email}
              </a>
              <button onClick={copy} aria-label="Copy email" title="Copy email">
                {feedback === 'Copied' ? <Check size={19} /> : <Copy size={19} />}
              </button>
            </div>
            <span role="status">{feedback}</span>
            <a href={'tel:' + PROFILE.phoneHref}>
              <Phone size={17} />
              {PROFILE.phone}
            </a>
          </div>
        </div>
        <div className="end">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          {SOCIAL_LINKS.map((link) => (
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              key={link.id}
              aria-label={link.label}
              title={link.label}
              className="profile-link"
            >
              <SocialIcon id={link.id} className="icon" />
            </a>
          ))}
          <a href="#top" aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App({ project }: { project?: ProjectCaseStudy }) {
  useEffect(() => {
    document.title = project
      ? project.title + ' | Agam Singh'
      : 'Agam Singh | Full-Stack Developer & AI Engineer';
    const hash = location.hash;
    if (
      !hash ||
      (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type ===
        'back_forward'
    )
      return;
    const section = document.getElementById(hash.slice(1));
    if (!section) return;
    section.scrollIntoView({ behavior: 'instant' });
    void document.fonts.ready.then(() => {
      if (location.hash === hash && section.isConnected) section.scrollIntoView({ behavior: 'instant' });
    });
  }, [project]);
  return (
    <>
      <div id="top" className="site">
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        <Navbar inProject={!!project} />
        <main id="main-content" tabIndex={-1}>
          {project ? (
            <ProjectPage project={project} key={project.slug} />
          ) : (
            <>
              <Hero />
              <WhyMe />
              <Projects />
              <Skills />
              <Journey />
              <Experience />
              <Education />
              <Training />
            </>
          )}
        </main>
        <Contact />
      </div>
      {import.meta.env.DEV && !import.meta.env.SSR && location.search === '?resume-draft' && (
        <div className="print-only">
          <ResumeContent />
        </div>
      )}
    </>
  );
}
