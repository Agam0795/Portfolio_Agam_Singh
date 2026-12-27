import { PROFILE, PUBLICATION, SOCIAL_LINKS, JOURNEY, PROJECTS } from '../data/portfolio';

const highlights = [
  'Mapped campus paths in QGIS and implemented A* and Dijkstra routing around blocked paths. Connected building and staff search to MongoDB Atlas and helped build the route comparison interface.',
  'Built a multilingual editor with Next.js and TypeScript. Integrated OpenRouter with paper context and writing personas, and implemented authentication and persistent histories in MongoDB.',
  'Built a Flask application that separates vocals from instrumentals with Spleeter and TensorFlow. Standardized uploads with FFmpeg and added waveform and spectrogram views for comparing tracks.',
];

export function ResumeContent() {
  const b = PUBLICATION.benchmarks;
  return (
    <article className="resume">
      <h2>{PROFILE.name}</h2>
      <strong>{PROFILE.titleLine}</strong>
      <p>
        {PROFILE.location} · <a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a> · {PROFILE.phone}
      </p>
      <p>
        {SOCIAL_LINKS.slice(0, 2).map((link) => (
          <a key={link.id} href={link.href}>
            {link.href.slice(8)}
          </a>
        ))}
      </p>
      <h3>Education</h3>
      <h4>
        {PROFILE.degree}
        <span>Expected {PROFILE.expectedGraduation}</span>
      </h4>
      <p>{PROFILE.institution}</p>
      <h3>Technical skills</h3>
      <p>
        <b>Languages</b> · Python, TypeScript, JavaScript, Java, C, C++ and R
      </p>
      <p>
        <b>Web & data</b> · React, Next.js, Node.js, Flask, HTML, CSS, MongoDB, PostgreSQL, Firebase and
        Git
      </p>
      <p>
        <b>Machine learning</b> · TensorFlow, scikit-learn, Pandas, NumPy, Spleeter and OpenRouter
      </p>
      <h3>Internships</h3>
      {JOURNEY.filter((j) => j.type === 'Internship').map((j) => (
        <div key={j.index}>
          <h4>
            <a href={j.repo}>{j.title}</a>
            <span>{j.period}</span>
          </h4>
          <b>{j.organization}</b>
          <p>{j.description}</p>
        </div>
      ))}
      <h3>Selected projects</h3>
      {PROJECTS.slice(0, 3).map((p, i) => (
        <div key={p.slug}>
          <h4>
            {p.githubUrl ? <a href={p.githubUrl}>{p.shortTitle}</a> : p.shortTitle}
            <span>{p.period}</span>
          </h4>
          <p>{highlights[i]}</p>
        </div>
      ))}
      <h3>Co-authored research</h3>
      <h4>{PUBLICATION.title}</h4>
      <p>{PUBLICATION.authors.join(', ')}</p>
      <p>
        On a campus grid of {b.totalWalkable.toLocaleString('en-US')} walkable cells, A* found a route of
        the same cost as Dijkstra in {b.aStarMs} ms versus {b.dijkstraMs} ms. It explored{' '}
        {b.fewerCellsPct} fewer cells in this comparison (Tables 10–11).
      </p>
    </article>
  );
}
