import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Book, RotateCcw } from 'lucide-react';
import {
  EDUCATION,
  JOURNEY,
  PROFILE,
  PROJECTS,
  getProjectBySlug,
  sitePath,
  projectPath,
  type ProjectSlug,
} from '../data/portfolio';
import { AgraPrint, Crest, MakersSeal, Postage, type PrintKind } from './PassportArt';
import { PassportContext, useFace, usePassport } from './usePassport';
import { Rosette } from './Studio';

function Cover({ open }: { open: () => void }) {
  return (
    <div className="pp-face pp-recto pp-cover" {...useFace(0)}>
      <div className="pp-inserts" aria-hidden="true">
        <div className="pp-postcard">
          Greetings from <i>Agra</i>
          <AgraPrint />
        </div>
        <div className="pp-tag">
          HELLO<span>Agam</span>
        </div>
        <div className="pp-ticket">
          AGRA &nbsp; • &nbsp; INDIA
          <div />
          DEI &nbsp; 2023 – 27
        </div>
      </div>
      <div className="pp-leather">
        <div className="pp-foil">
          <div className="pp-cover-line">
            <span aria-hidden="true">Agra</span>
            <div className="pp-title">
              <span className="sr-only">Agam Singh — </span>My Journey
              <br />
              Passport
            </div>
            <span aria-hidden="true">India</span>
          </div>
          <Crest />
          <strong>{PROFILE.name}</strong>
        </div>
      </div>
      <button type="button" className="pp-open" aria-label="Open passport" onClick={open} />
    </div>
  );
}

function Leaf({
  side,
  folio,
  kicker,
  theme,
  children,
}: {
  side: 'verso' | 'recto';
  folio: string;
  kicker: string;
  theme: string;
  children: ReactNode;
}) {
  return (
    <div className={'pp-face pp-page pp-' + side + ' pp-' + theme} {...useFace(Number(folio))}>
      <div className="pp-content">
        <div className="pp-kicker">
          <b aria-hidden="true">Nº {folio}</b>
          {kicker}
          {theme === 'holder' && <Rosette />}
        </div>
        {children}
      </div>
      {theme === 'studies' && (
        <div className="pp-tag" aria-hidden="true">
          HELLO<small>my name is</small>
          <span>Agam</span>
        </div>
      )}
      <span className="pp-binding" aria-hidden="true" />
    </div>
  );
}

const [degree, intermediate, highSchool] = EDUCATION;
const records = [
  {
    id: 'school',
    year: '2021',
    item: highSchool,
    title: 'Class 10th',
    subject: 'Mathematics & science',
  },
  {
    id: 'science',
    year: '2023',
    item: intermediate,
    title: 'Class 12th',
    subject: 'PCM & computer science',
  },
  {
    id: 'degree',
    year: '2027',
    item: degree,
    title: degree.degree,
    subject: '2023–2027 · Expected May 2027',
  },
];

function ProfileField({ hi, label, children }: { hi: string; label: string; children: ReactNode }) {
  return (
    <div>
      <dt>
        <span lang="hi">{hi}</span> / {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

function PassportProfile() {
  return (
    <Leaf side="verso" folio="01" kicker="Portfolio passport" theme="holder">
      <div className="pp-id">
        <div className="pp-portrait">
          <img
            src={sitePath('passport/agam-singh.webp')}
            alt={PROFILE.name}
            width="1584"
            height="1560"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>
        <dl>
          <ProfileField hi="नाम" label="Full name">
            {PROFILE.name}
          </ProfileField>
          <ProfileField hi="लिंग" label="Gender">
            {PROFILE.gender}
          </ProfileField>
          <ProfileField hi="भूमिका" label="Role">
            Developer
          </ProfileField>
        </dl>
      </div>
      <div className="pp-personal">
        <dl>
          <ProfileField hi="पता" label="Address">
            {PROFILE.address}
          </ProfileField>
          <ProfileField hi="फ़ोन" label="Phone">
            <a href={'tel:' + PROFILE.phoneHref}>{PROFILE.phone}</a>
          </ProfileField>
        </dl>
        <div className="pp-watermark" aria-hidden="true" />
      </div>
      <div className="pp-reader" aria-hidden="true">
        <div>{'PORTFOLIO<<SINGH<<AGAM<<<<<<'}</div>
        <div>{'AGRA<<DEI<<CS<<2023<<2027<<<'}</div>
      </div>
    </Leaf>
  );
}

function AcademicSpread() {
  return (
    <div className="pp-spread" data-section="Education">
      <PassportProfile />
      <Leaf side="recto" folio="02" kicker="Agra, India" theme="studies">
        <h3>Academic journey</h3>
        <ol className="pp-records">
          {records.map(({ id, year, title, subject, item }, i) => (
            <li id={'milestone-' + id} key={id}>
              <div className="pp-round">
                <span aria-hidden="true">{i === 2 ? 'Expected' : 'DEI Board'}</span>
                {year}
                <i aria-hidden="true">✦</i>
              </div>
              <div>
                <h4>{title}</h4>
                <p>
                  {item.institution}
                  {item.board && <span className="sr-only">, {item.board}</span>}
                </p>
                <p>{subject}</p>
                <strong>{item.score}</strong>
              </div>
            </li>
          ))}
        </ol>
      </Leaf>
    </div>
  );
}

const track = [
  {
    date: '2021–2023',
    title: 'First programs',
    detail: 'Combined computer science with maths and physics.',
  },
  {
    date: '2023–2024',
    id: 'sensors',
    title: 'Code & circuits',
    detail: 'Learned OOP and data structures. Built a soil sensor controller.',
    link: 'Smart Irrigation',
    href: projectPath('smart-automated-irrigation'),
  },
  {
    date: '2024',
    title: 'Web development',
    detail: 'Built sites with HTML, CSS and JavaScript at CodSoft.',
  },
  {
    date: '2025',
    id: 'internship',
    title: 'Machine learning',
    detail: 'Analysed feedback with Python and studied SVM and KNN.',
    link: 'Internship details',
    href: '#experience',
  },
  {
    date: '2025–2026',
    title: 'Full-stack applications',
    detail: 'Built CampusNav and a multilingual editor with database-backed APIs.',
  },
  {
    date: '2026',
    title: 'Networks & audio',
    detail: 'Analysed network traffic, isolated vocals and filtered speech.',
  },
];

function TechnicalSpread() {
  return (
    <div className="pp-spread" data-section="Technical journey">
      <Leaf side="verso" folio="03" kicker="What I built" theme="coral">
        <div className="pp-tally">
          <strong>{String(PROJECTS.length).padStart(2, '0')}</strong>
          <span>projects</span>
          <MakersSeal />
        </div>
        <div className="pp-counts">
          <p>
            <b>{JOURNEY.filter((item) => item.type === 'Internship').length}</b> internships
          </p>
          <p>
            <b>1</b> co-authored paper
          </p>
        </div>
      </Leaf>
      <Leaf side="recto" folio="04" kicker="Learning by building" theme="training">
        <h3>Technical journey</h3>
        <ol className="pp-track">
          {track.map(({ date, id, title, detail, href, link }) => (
            <li key={title} id={id ? 'milestone-' + id : undefined}>
              <div>
                <span>{date}</span>
                <h4>{title}</h4>
              </div>
              <p>
                {detail}
                {href && (
                  <>
                    {' '}
                    <a href={href}>
                      {link}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ol>
      </Leaf>
    </div>
  );
}

function ProjectStamp({
  slug,
  kind,
  title,
  children,
  id,
}: {
  slug: ProjectSlug;
  kind: PrintKind;
  title: string;
  children: ReactNode;
  id?: string;
}) {
  const project = getProjectBySlug(slug)!;
  return (
    <article className="pp-project" id={id}>
      <Postage kind={kind} year={project.period.slice(-4)} />
      <div>
        <span className="pp-date">{project.period}</span>
        <h4>
          <a href={projectPath(slug)}>
            {title} <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </h4>
        <p>{children}</p>
      </div>
    </article>
  );
}
function ProjectSpread() {
  return (
    <div className="pp-spread" data-section="Project milestones">
      <Leaf side="verso" folio="05" kicker="Project milestones" theme="projects">
        <h3>Maps &amp; writing</h3>
        <ProjectStamp
          id="milestone-research"
          slug="institution-map-navigation"
          kind="map"
          title="Institution Map Navigation System"
        >
          Designed, built and tested CampusNav independently. Co-authored a study comparing A* and
          Dijkstra.
        </ProjectStamp>
        <ProjectStamp id="milestone-tools" slug="kalam-ai" kind="pen" title="Kalam AI">
          Built a multilingual editor with sign-in, saved drafts and research context.
        </ProjectStamp>
        <div className="pp-postmark" aria-hidden="true">
          <span>AGRA • IND</span>
          <i />
        </div>
      </Leaf>
      <Leaf side="recto" folio="06" kicker="Project milestones" theme="signals">
        <h3>Sound &amp; networks</h3>
        <ProjectStamp
          slug="intelligent-audio-separation"
          kind="sound"
          title="Audio Engineering & Signal Processing"
        >
          Separated tracks, isolated vocals and filtered noisy speech in three modules.
        </ProjectStamp>
        <ProjectStamp
          slug="anti-fingerprinting-traffic-morpher"
          kind="network"
          title="Anti-Fingerprinting Traffic Morpher"
        >
          Compared packet sizes and timing before and after traffic shaping in Python.
        </ProjectStamp>
        <div className="pp-next">
          <span>Expected graduation</span>
          <b>{PROFILE.expectedGraduation}</b>
        </div>
      </Leaf>
    </div>
  );
}

function BackCover({ previous }: { previous: () => void }) {
  return (
    <div className="pp-face pp-verso pp-cover pp-back" {...useFace(7)}>
      <div className="pp-inserts" aria-hidden="true">
        <div className="pp-postcard" />
        <div className="pp-ticket">
          AGRA &nbsp; • &nbsp; INDIA
          <div />
          DEI &nbsp; 2023 – 27
        </div>
      </div>
      <div className="pp-leather" />
      <div className="pp-back-print">
        <Rosette />
        <strong>{PROFILE.name} · My Journey Passport</strong>
      </div>
      <button type="button" className="pp-open" aria-label="Reopen the last page" onClick={previous} />
    </div>
  );
}

function folioLabel(index: number, single: boolean) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return single ? pad(index) : pad(index * 2 - 1) + '–' + pad(index * 2);
}

export function Journey() {
  const { ref, layout, pages, current, backward, last, show, onPageClick, onKeyDown, context } =
    usePassport();
  const atEnd = current === last;
  return (
    <section
      id="journey"
      className="passport"
      ref={ref}
      aria-labelledby="journey-title"
      onKeyDown={onKeyDown}
      data-book={layout ?? undefined}
      data-current={current}
      data-direction={backward ? 'back' : 'forward'}
    >
      <a className="skip pp-skip" href="#experience">
        Skip to experience
      </a>
      <div className="wrap pp-header">
        <h2 id="journey-title">
          My <em>Journey</em>
        </h2>
        <div className="pp-controls" role="group" aria-label="Passport pages">
          <button
            type="button"
            className="pp-turn pp-prev"
            aria-label="Previous page"
            aria-disabled={current === 0}
            onClick={() => show(current - 1)}
          >
            <ArrowLeft size={18} />
            <span>Previous</span>
          </button>
          <div className="pp-numbers">
            {pages.map((label, i) => {
              const number = i === 0 || i === last ? null : folioLabel(i, context.single);
              return (
                <button
                  type="button"
                  key={label}
                  className="pp-page-number"
                  title={label}
                  aria-label={number ? number + ' · ' + label : label}
                  aria-current={current === i ? 'page' : undefined}
                  onClick={() => show(i)}
                >
                  {number ?? <Book size={17} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="pp-turn pp-forward"
            aria-label={atEnd ? 'Restart passport' : 'Next page'}
            onClick={() => show(atEnd ? 0 : current + 1)}
          >
            <span>{atEnd ? 'Restart' : 'Next'}</span>
            {atEnd ? <RotateCcw size={17} /> : <ArrowRight size={18} />}
          </button>
        </div>
        <span className="sr-only" role="status" aria-atomic="true">
          {pages[current]}
          {current !== 0 && !atEnd && ', ' + folioLabel(current, context.single)}
        </span>
      </div>
      <div className="pp-desk">
        <div className="pp-book" id="journey-passport" onClick={onPageClick}>
          <PassportContext.Provider value={context}>
            <Cover open={() => show(1)} />
            <AcademicSpread />
            <TechnicalSpread />
            <ProjectSpread />
            <BackCover previous={() => show(last - 1)} />
          </PassportContext.Provider>
        </div>
      </div>
    </section>
  );
}
