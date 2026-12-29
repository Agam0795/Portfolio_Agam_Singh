import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CircleDot,
  Cpu,
  GitFork,
  Layers3,
  ScanLine,
  Waypoints,
  Route,
  Square,
} from 'lucide-react';
import { Fragment, useState, useEffect } from 'react';
import { Exhibit, ExhibitCaption } from '../components/Exhibits';
import { SearchComparison } from '../components/SearchComparison';
import { ProjectVisual } from '../components/ProjectVisuals';
import { SocialIcon } from '../components/SocialIcon';
import {
  PROJECTS,
  PUBLICATION,
  sitePath,
  projectPath,
  type ProjectCaseStudy,
  type DiagramNode,
} from '../data/portfolio';

type CaseProps = { project: ProjectCaseStudy };

function References({ project: p }: CaseProps) {
  return (
    <div className="case-links">
      {p.hasPaper && (
        <a className="btn primary" href={PUBLICATION.pdf} target="_blank" rel="noreferrer">
          <BookOpen size={18} /> Paper (PDF) <ArrowUpRight size={16} />
        </a>
      )}
      {p.demoUrl && (
        <a className="btn primary" href={p.demoUrl} target="_blank" rel="noreferrer">
          Hardware demo <ArrowUpRight size={16} />
        </a>
      )}
      {p.githubUrl && (
        <a className="btn secondary" href={p.githubUrl} target="_blank" rel="noreferrer">
          <SocialIcon id="github" className="icon" /> Source code <ArrowUpRight size={16} />
        </a>
      )}
      {p.liveUrl && (
        <a className="text-link" href={p.liveUrl} target="_blank" rel="noreferrer">
          {p.requiresLogin ? 'Hosted prototype (sign-in required)' : 'Try the simulator'}{' '}
          <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  );
}

function Wire({ split, merge }: { split: boolean; merge: boolean }) {
  const horizontal = split
    ? 'M0 50H50V25H100 M50 50V75H100'
    : merge
      ? 'M0 25H50V75H0 M50 50H100'
      : 'M0 50H100';
  const vertical = split
    ? 'M50 0V50H25V100 M50 50H75V100'
    : merge
      ? 'M25 0V50H75V0 M50 50V100'
      : 'M50 0V100';
  return (
    <svg
      aria-hidden="true"
      className="wire"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
    >
      <path className="across" d={horizontal} vectorEffect="non-scaling-stroke" />
      <path className="down" d={vertical} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Architecture({ project: p }: CaseProps) {
  const [stageIndex, setStageIndex] = useState(-1);
  const tracing = stageIndex >= 0;
  useEffect(() => {
    if (!tracing) return;
    const timer = window.setTimeout(
      () => setStageIndex(stageIndex + 1 === p.architecture.length ? -1 : stageIndex + 1),
      1100,
    );
    return () => window.clearTimeout(timer);
  }, [stageIndex, tracing, p]);

  return (
    <figure className="architecture" aria-labelledby="architecture-heading">
      <div className="diagram-title">
        <h2 id="architecture-heading">
          System <em>architecture</em>
        </h2>
        <button className="trace" onClick={() => setStageIndex(tracing ? -1 : 0)}>
          {tracing ? <Square size={15} /> : <Route size={17} />}
          {tracing ? 'Stop' : 'Trace flow'}
        </button>
      </div>
      <div className="graph" data-tracing={tracing}>
        {p.architecture.map((stage, i) => {
          if (!stage) return null;
          const split = Array.isArray(stage[0]);
          const nodes: DiagramNode[] = split
            ? (stage as [DiagramNode, DiagramNode])
            : [stage as DiagramNode];
          const Icon = split ? GitFork : [Layers3, Cpu, Waypoints, ScanLine][i];
          return (
            <Fragment key={i}>
              {i > 0 && <Wire split={split} merge={Array.isArray(p.architecture[i - 1]?.[0])} />}
              <div className={split ? 'stage fork' : 'stage'} data-lit={tracing && i <= stageIndex}>
                {nodes.map(([label, detail]) => (
                  <div className="station" key={label}>
                    <div className="node">
                      <Icon size={21} aria-hidden="true" />
                      <strong>{label}</strong>
                      <span>{detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Fragment>
          );
        })}
      </div>
      <figcaption>Figure 01 &nbsp; / &nbsp; {p.shortTitle ?? p.title} · System architecture</figcaption>
    </figure>
  );
}

function Workflow({ project: p }: CaseProps) {
  return (
    <figure className="workflow" aria-labelledby="workflow-heading">
      <ol>
        {p.workflow.map(([title, detail], i) => (
          <li key={title}>
            <span className="step">0{i + 1}</span>
            {i < p.workflow.length - 1 && (
              <ArrowRight className="step-arrow" size={20} aria-hidden="true" />
            )}
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function AudioModules() {
  const modules = [
    [
      'intelligent-audio-separation',
      'Audio Separation',
      'I connected a Flask upload service to FFmpeg and Spleeter. TensorFlow estimates a vocal stem and an instrumental stem. The waveform locates transients, while a spectrogram shows how frequencies change over the same passage.',
    ],
    [
      'vocal-separate',
      'Vocal Separation',
      'For local export, FFmpeg decodes the input to PCM samples. Flask serves the resulting vocals and backing track as separate WAV downloads. I pinned Python 3.10, Spleeter 2.4 and TensorFlow 2.9.3 to keep the model runtime reproducible.',
    ],
    [
      'speech-enhancement-system',
      'Speech Enhancement',
      'The React and TypeScript interface uses the Web Audio API for listening tests. Flask and Express connect it to the Python and Java 17 processing services. I compare spectral subtraction and Wiener filtering on the same noisy clip, listening for residual hiss and loss of consonant detail.',
    ],
  ] as const;
  return (
    <section className="modules">
      <h2>
        Three <em>modules</em>
      </h2>
      {modules.map(([slug, name, description], i) => (
        <article key={slug}>
          <ProjectVisual slug={slug} />
          <div>
            <span className="eyebrow">Module 0{i + 1} · Illustration</span>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
function CampusEvidence() {
  const b = PUBLICATION.benchmarks;
  return (
    <section className="evidence">
      <h2>
        Research <em>results</em>
      </h2>
      <p>
        I compared the searches on the same start and end points across{' '}
        {b.totalWalkable.toLocaleString('en-US')} walkable cells. Both routes cost {b.routeCost} grid
        units.
      </p>
      <div className="measurements">
        {[
          {
            name: 'Cells explored',
            a: b.aStarCells,
            d: b.dijkstraCells,
            unit: '',
            delta: b.fewerCellsPct + ' fewer cells',
          },
          {
            name: 'Search time',
            a: b.aStarMs,
            d: b.dijkstraMs,
            unit: ' ms',
            delta: b.fasterPct + ' less time',
          },
        ].map(({ name, a, d, unit, delta }) => (
          <figure className="measure" key={name}>
            <figcaption>
              <h3>{name}</h3>
              <span>{delta}</span>
            </figcaption>
            {(
              [
                ['A*', a],
                ['Dijkstra', d],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <div>
                  <i aria-hidden="true" style={{ width: (100 * value) / d + '%' }} />
                </div>
                <strong>
                  {value.toLocaleString('en-US')}
                  {unit}
                </strong>
              </div>
            ))}
          </figure>
        ))}
      </div>
      <aside className="citation">
        <BookOpen size={25} aria-hidden="true" />
        <div>
          <a href={PUBLICATION.pdf + '#page=7'} className="text-link" target="_blank" rel="noreferrer">
            {PUBLICATION.title} (PDF)
            <ArrowUpRight size={17} />
          </a>
          <p>
            {PUBLICATION.authors.join(', ')} · {PUBLICATION.affiliation} · Tables 10–11
          </p>
        </div>
      </aside>
      <div className="paper-images">
        <figure>
          <img
            loading="lazy"
            width="1381"
            height="380"
            src={sitePath('campusnav-search.png')}
            alt="Quick Find search for a faculty office by name in CampusNav"
          />
          <figcaption>Paper, Figure 6 &nbsp; / &nbsp; Quick Find</figcaption>
        </figure>
        <figure>
          <img
            loading="lazy"
            width="1365"
            height="364"
            src={sitePath('campusnav-route.jpeg')}
            alt="CampusNav walking route on the campus map"
          />
          <figcaption>Paper, Figure 8 &nbsp; / &nbsp; Walking directions</figcaption>
        </figure>
      </div>
      <figure className="comparison">
        <img
          loading="lazy"
          width="1167"
          height="868"
          src={sitePath('campusnav-comparison.jpeg')}
          alt="Side-by-side A* and Dijkstra search areas in the CampusNav algorithm visualizer"
        />
        <figcaption>
          Paper, Figure 9 &nbsp; / &nbsp; The visualizer shows a separate example run. The charts above
          use the measurements in Tables 10–11.
        </figcaption>
      </figure>
    </section>
  );
}

function OceanEvidence() {
  return (
    <section className="evidence ocean">
      <div>
        <h2>
          Three stops, <em>one voyage</em>
        </h2>
        <p>
          The blue paths connect the starting point and three ports. The panel records the grid size and
          the number of obstacles, destinations and paths for this run.
        </p>
        <p>
          To see the effect of local costs, keep the same ports and change the weather on one stretch of
          water. The order of visits is chosen by distance, but A* accounts for the changed cost of each
          crossing.
        </p>
      </div>
      <figure>
        <img
          loading="lazy"
          src={sitePath('ocean-run.png')}
          width="1255"
          height="1099"
          alt="Ocean simulator showing a 40 by 40 grid with three connected routes and the scenario controls"
        />
        <figcaption>
          Simulator screenshot &nbsp; / &nbsp; Three destinations on a 40 × 40 grid
        </figcaption>
      </figure>
    </section>
  );
}

export function ProjectPage({ project: p }: CaseProps) {
  const position = PROJECTS.findIndex((item) => item.slug === p.slug);
  return (
    <article className={'study wrap tone-' + p.tone}>
      <a href={sitePath('') + '#projects'} className="text-link back">
        <ArrowLeft size={17} />
        All projects
      </a>
      <header>
        <div>
          <div className="eyebrow">
            Case study {p.index} &nbsp; / &nbsp; {p.domain}
          </div>
          <h1>{p.shortTitle ?? p.title}</h1>
          <p className="lead">{p.tagline}</p>
          <References project={p} />
        </div>
        <figure>
          <Exhibit slug={p.slug} />
          <ExhibitCaption slug={p.slug} subtitle={p.subtitle} />
        </figure>
      </header>
      <dl className="facts">
        <div>
          <dt>My role</dt>
          <dd>{p.role}</dd>
        </div>
        <div>
          <dt>Status &amp; timeline</dt>
          <dd>
            {p.status}
            {p.period !== p.status && ' · ' + p.period}
          </dd>
        </div>
        <div>
          <dt>Technologies</dt>
          <dd>{p.stack.join(' · ')}</dd>
        </div>
      </dl>
      <section className="overview">
        <div>
          <h2>
            Project <em>overview</em>
          </h2>
          <p>{p.summary}</p>
          <h3>The problem</h3>
          <p>{p.problem}</p>
        </div>
        <div className="goals">
          <h3>Objectives</h3>
          <ul>
            {p.objectives.map((goal) => (
              <li key={goal}>
                <CircleDot size={17} />
                {goal}
              </li>
            ))}
          </ul>
          <h3>My contribution</h3>
          <p>{p.contribution}</p>
        </div>
      </section>
      {p.slug === 'intelligent-audio-separation' && <AudioModules />}
      <section className="system">
        <Architecture project={p} />
        <div className="engineering">
          <div>
            <h3>Implementation</h3>
            <p>{p.approach}</p>
          </div>
          <div>
            <h3>Key features</h3>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Check size={17} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section>
        <h2 id="workflow-heading">
          Project <em>workflow</em>
        </h2>
        <Workflow project={p} />
      </section>
      {p.hasPaper && (
        <>
          <CampusEvidence />
          <SearchComparison />
        </>
      )}
      {p.slug === 'ocean-navigation-visualizer' && <OceanEvidence />}
      {p.slug === 'smart-automated-irrigation' && (
        <section className="evidence hardware">
          <h2>
            Hardware <em>in operation</em>
          </h2>
          <div className="paper-images">
            <figure>
              <img
                loading="lazy"
                width="852"
                height="480"
                src={sitePath('irrigation-probe.jpg')}
                alt="An Arduino, relay and pump reservoir wired to a soil probe in a plant pot"
              />
              <figcaption>Hardware demo · 00:04 &nbsp; / &nbsp; Probe, relay and pump setup</figcaption>
            </figure>
            <figure>
              <img
                loading="lazy"
                width="852"
                height="480"
                src={sitePath('irrigation-water.jpg')}
                alt="Water flows through a tube into the pot beside the moisture sensor"
              />
              <figcaption>
                Hardware demo · 00:23 &nbsp; / &nbsp; Water entering the soil beside the probe
              </figcaption>
            </figure>
          </div>
        </section>
      )}
      <section className="tradeoffs">
        <h2>
          Engineering <em>decisions</em>
        </h2>
        {p.challenges.map((c) => (
          <div key={c.challenge}>
            <h3>{c.challenge}</h3>
            <p>{c.solution}</p>
          </div>
        ))}
      </section>
      <section className="result">
        <h2>Outcome</h2>
        <p>{p.outcome}</p>
      </section>
      <nav aria-label="Other projects">
        {[-1, 1].map((offset) => {
          const item = PROJECTS[(position + offset + PROJECTS.length) % PROJECTS.length];
          return (
            <a key={item.slug} href={projectPath(item.slug)}>
              {offset < 0 && <ArrowLeft />}
              <div>
                <span className="eyebrow">{offset < 0 ? 'Previous' : 'Next'} project</span>
                <strong>{item.shortTitle ?? item.title}</strong>
              </div>
              {offset > 0 && <ArrowRight />}
            </a>
          );
        })}
      </nav>
    </article>
  );
}
