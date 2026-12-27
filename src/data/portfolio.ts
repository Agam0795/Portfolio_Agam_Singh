export type ProjectSlug =
  | 'institution-map-navigation'
  | 'kalam-ai'
  | 'intelligent-audio-separation'
  | 'speech-enhancement-system'
  | 'anti-fingerprinting-traffic-morpher'
  | 'vocal-separate'
  | 'ocean-navigation-visualizer'
  | 'anti-doping-education-platform'
  | 'smart-automated-irrigation';

export type ProjectStatus =
  'Completed' | 'Academic Project' | 'Hosted Prototype' | 'Work in Progress' | 'Earlier Project';

export type ProjectDomain = 'Web & GIS' | 'Applied AI' | 'Audio DSP' | 'Networking' | 'IoT';

export type DiagramNode = [label: string, detail: string];
type Branch = [DiagramNode, DiagramNode];
export type Architecture =
  [DiagramNode, DiagramNode, Branch, DiagramNode?] | [DiagramNode, DiagramNode, DiagramNode, Branch];
export interface ProjectCaseStudy {
  slug: ProjectSlug;
  index: string;
  shortTitle?: string;
  title: string;
  subtitle: string;
  tagline: string;
  domain: ProjectDomain;
  status: ProjectStatus;
  period: string;
  role: string;
  summary: string;
  problem: string;
  approach: string;
  features: string[];
  objectives: string[];
  architecture: Architecture;
  workflow: DiagramNode[];
  outcome: string;
  challenges: { challenge: string; solution: string }[];
  contribution: string;
  learnings: string[];
  stack: string[];
  demoUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  hasPaper?: boolean;
  tone: 'sky' | 'cream' | 'sage' | 'ivory';
}

export interface PublicationData {
  pdf: string;
  title: string;
  authors: string[];
  department: string;
  affiliation: string;
  summary: string;
  keywords: string[];

  modules: string[];
  benchmarks: {
    routeCost: string;
    aStarCells: number;
    dijkstraCells: number;
    aStarMs: number;
    dijkstraMs: number;
    fewerCellsPct: string;
    fasterPct: string;
    totalWalkable: number;
    exploredBoth: number;
    exploredAStarOnly: number;
    exploredDijkstraOnly: number;
    exploredNeither: number;
  };
}

export interface SkillCategory {
  id: 'languages' | 'web' | 'databases' | 'ai' | 'cs';
  title: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  board?: string;
  period: string;
  score?: string;
  current?: boolean;
  highlights: string[];
  courseGroups: { title: string; items: string[] }[];
}

export interface JourneyItem {
  index: string;
  title: string;
  organization: string;
  period: string;
  type: 'Internship' | 'Workshop' | 'Bootcamp';
  mode: string;
  description: string;
  repo?: string;
  tags: string[];
}

export interface AwardItem {
  title: string;
  issuer: string;
  period: string;
  type: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'x' | 'instagram';
  label: string;
  handle: string;
  href: string;
}

export function sitePath(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '');
}

export const PROFILE = {
  name: 'Agam Singh',
  titleLine: 'Full-Stack Developer & AI Engineer',
  institution: 'Dayalbagh Educational Institute, Agra, India',
  degree: 'B.Sc. (Hons.) Computer Science',
  expectedGraduation: 'May 2027',
  location: 'Agra, India',
  email: 'agam16042006@gmail.com',
  phone: '(+91) 8630932915',
  phoneHref: '+918630932915',
};

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'github', label: 'GitHub', handle: '@Agam0795', href: 'https://github.com/Agam0795' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/agamsingh0795',
    href: 'https://linkedin.com/in/agamsingh0795',
  },
  { id: 'x', label: 'X', handle: '@Agam_Singh13', href: 'https://x.com/Agam_Singh13' },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@agam_0795',
    href: 'https://instagram.com/agam_0795',
  },
];

export const PUBLICATION: PublicationData = {
  pdf: sitePath('Campus-Navigation-Research.pdf'),
  title: 'Smart Navigation System for an Educational Institute',
  authors: ['Priya Chauhan', 'Garima Yadav', 'Agam Singh', 'Preevanti Singh'],
  department: 'Department of Physics and Computer Science',
  affiliation: 'Dayalbagh Educational Institute, Agra, India',
  summary:
    'Can a visitor find a faculty office by name and get walking directions in the same app? We connected a searchable directory to a campus map and compared two ways to find a route. In the test reported in Table 10, A* reached the same route cost as Dijkstra while exploring 1,855 fewer cells.',
  keywords: [
    'Campus Navigation',
    'Digital Maps',
    'Shortest Path Algorithm',
    'Web Application',
    'Mobile Compatibility',
  ],
  modules: [
    'Quick Find search across buildings, classrooms, labs, and faculty offices',
    'Filterable Staff Directory by name, department, designation, and room location',
    'Interactive A* vs Dijkstra algorithm visualizer with step-by-step playback',
    'Dynamic restricted-zone handling and mobile-compatible map interface',
  ],
  benchmarks: {
    routeCost: '369.40',
    aStarCells: 3979,
    dijkstraCells: 5834,
    aStarMs: 91,
    dijkstraMs: 148,
    fewerCellsPct: '31.8%',
    fasterPct: '38.5%',
    totalWalkable: 5839,
    exploredBoth: 3979,
    exploredAStarOnly: 0,
    exploredDijkstraOnly: 1855,
    exploredNeither: 5,
  },
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'institution-map-navigation',
    githubUrl: 'https://github.com/Agam0795/CampusNav',
    index: '01',
    shortTitle: 'Campus Navigation',
    title: 'CampusNav',
    subtitle: PUBLICATION.title,
    tagline:
      'Find a faculty office by name and get walking directions across campus. I co-authored a study comparing A* and Dijkstra on the same map.',
    domain: 'Web & GIS',
    status: 'Completed',
    period: 'July 2025 – 2026',
    role: 'Full-stack developer and co-author',
    tone: 'sky',
    hasPaper: true,
    summary:
      'CampusNav connects the staff directory at Dayalbagh Educational Institute to a map of its footpaths. Visitors can look up a lecturer on a phone, select the matching office and see a route that respects current closures.',
    problem:
      'A visitor looking for a lecturer needs both an office number and a route to it. A printed campus map cannot look up the lecturer or reroute the visitor when a footpath closes.',
    approach:
      'We stored the walkable campus grid, building coordinates and room records in MongoDB Atlas. Dijkstra prioritizes the distance travelled so far. A* also estimates the remaining distance to the destination. We ran both on the same weighted graph and excluded the same closed paths.',
    features: [
      'Shortest-path routing via A* and Dijkstra with dynamic restricted-zone and temporary-closure avoidance',
      'Quick Find search across buildings, classrooms, labs, and administrative offices',
      'Filterable Staff Directory organised by name, department, designation, and room location',
      'Interactive algorithm comparison mode with step-by-step cell exploration visualization',
      'Mobile-compatible map interface backed by QGIS layouts, Firebase, and MongoDB Atlas',
    ],
    objectives: [
      'Resolve a name or room to a walkable destination.',
      'Reroute around closures and measure the work done by each search.',
    ],
    architecture: [
      ['QGIS layers', 'Buildings and walkable cells'],
      ['MongoDB Atlas', 'Directory, graph and closures'],
      [
        ['A*', 'Cost so far + estimate'],
        ['Dijkstra', 'Cost so far'],
      ],
      ['Web map', 'Route overlay and comparison'],
    ],
    workflow: [
      ['Find an office', 'Search the staff directory by name or department.'],
      ['Set the route', 'Use the office location as the destination and choose a start.'],
      ['Check access', 'Exclude blocked cells before the search explores the grid.'],
      ['Follow the path', 'Trace the route on the map or replay both searches.'],
    ],
    outcome:
      'On the route reported in the paper, A* visited 1,855 fewer cells and finished 57 ms sooner. Both algorithms returned the same path cost. Different destinations and closures can change the size of that advantage.',
    challenges: [
      {
        challenge: 'How do both searches handle a closed path?',
        solution:
          'We stored closures with the path graph. Both algorithms read the same blocked cells before searching, so changing the map requires a single update.',
      },
      {
        challenge: 'What makes the comparison fair?',
        solution:
          'We fixed the endpoints, walkable cells and movement costs. Counting visited cells alongside elapsed time helps distinguish changes in search behavior from timing differences between runs.',
      },
    ],
    contribution:
      'I helped design the MongoDB collections, wrote routing and map interface code, and benchmarked the two search algorithms with my co-authors.',
    learnings: [
      'Translating real-world geographic data from QGIS into clean graph representations',
      'Empirical benchmarking and reproducible comparison of heuristic vs uninformed search',
      'Designing intuitive, mobile-friendly navigation flows for first-time campus visitors',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'QGIS', 'MongoDB Atlas', 'A*', 'Dijkstra'],
  },
  {
    slug: 'kalam-ai',
    index: '02',
    shortTitle: 'Kalam AI',
    title: 'Kalam AI — AI Writing & Research Assistant',
    subtitle: 'Multilingual AI Writing & Research Platform',
    tagline:
      'A multilingual writing assistant that lets researchers use a paper as context, set a writing style and return to previous drafts.',
    domain: 'Applied AI',
    status: 'Completed',
    period: 'Mar 2026 – Aug 2026',
    role: 'Full-stack developer',
    tone: 'cream',
    summary:
      'A student can ask for a Hindi summary of an English paper, then adapt that summary for a presentation. Kalam AI keeps the paper excerpt, audience and previous answers together in one writing workspace.',
    problem:
      'When researchers move between a paper, a translation tool and a blank chat, they have to repeat the background, audience and tone with every revision.',
    approach:
      'When a writer chooses a persona, the app combines those instructions with the current conversation and paper context. It sends the prompt through OpenRouter and saves the response to the authenticated user’s thread.',
    features: [
      'Multilingual content generation across academic, professional, and everyday writing tasks',
      'Personalized writing personas controlling tone, structure, and audience style',
      'Academic paper context integration to ground summaries and literature drafting',
      'Persistent chat history and secure user authentication backed by MongoDB',
    ],
    objectives: [
      'Keep paper excerpts and writing preferences together during revision.',
      'Let a signed-in writer continue a multilingual draft across sessions.',
    ],
    architecture: [
      ['Next.js editor', 'Draft, language and persona'],
      ['TypeScript API', 'Session and prompt context'],
      [
        ['OpenRouter', 'Model request and reply'],
        ['MongoDB', 'Personas and threads'],
      ],
    ],
    workflow: [
      ['Start a thread', 'Sign in and open a new or saved conversation.'],
      ['Set the voice', 'Choose an audience, language and writing persona.'],
      ['Add context', 'Include a paper excerpt and ask for a summary.'],
      ['Revise', 'Review the answer against the excerpt and continue in the saved thread.'],
    ],
    outcome:
      'A writer can draft a summary, change its tone and return to the same research thread. The paper supplies context for the draft. The writer still needs to check citations and factual claims against the source.',
    challenges: [
      {
        challenge: 'Which instructions should carry into the next draft?',
        solution:
          'I put reusable instructions about tone and audience in a persona. The thread supplies the current conversation, so the same persona can work with a different paper.',
      },
      {
        challenge: 'How does a writer resume a conversation?',
        solution:
          'I defined TypeScript types for the MongoDB documents that associate each thread with messages, a persona and paper context. The editor can reload those references with the conversation.',
      },
    ],
    contribution:
      'I built the editor in Next.js, wrote the TypeScript API routes and implemented sign-in. I also designed how the app stores conversations and sends paper excerpts and writing preferences to OpenRouter.',
    learnings: [
      'Designing full-stack TypeScript applications with Next.js and MongoDB',
      'Prompt structuring and context management for grounded research workflows',
      'Building calm, distraction-free writing interfaces for long-form tasks',
    ],
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'OpenRouter'],
  },
  {
    slug: 'intelligent-audio-separation',
    index: '03',
    shortTitle: 'Audio Separation',
    title: 'Intelligent Audio Separation & Signal Processing',
    subtitle: 'Deep-Learning Vocal & Instrumental Separation',
    tagline:
      'Split a recording into vocals and instruments, then listen to each track and inspect its waveform and frequency spectrum.',
    domain: 'Audio DSP',
    status: 'Completed',
    period: 'Nov 2026 – Dec 2026',
    role: 'Developer',
    tone: 'sage',
    summary:
      'This browser tool pairs source separation with listening tests. A listener can locate a phrase in the original waveform, play the isolated vocal and inspect how much of that phrase remains in the accompaniment.',
    problem:
      'A vocal track can sound clean until you isolate a passage and hear an instrument bleeding through. I wanted listeners to inspect the same passage in both tracks without leaving the browser.',
    approach:
      'FFmpeg converts each upload to a consistent format. Spleeter uses TensorFlow to estimate two tracks from the mix. The interface pairs playback with a waveform for timing and a spectrogram for frequency changes.',
    features: [
      'Deep-learning vocal and instrumental source separation powered by Spleeter & TensorFlow',
      'Waveform visualization for side-by-side comparison of original and separated stems',
      'Frequency spectrum analysis and spectrogram inspection for acoustic diagnostics',
      'FFmpeg-based audio decoding and stem export workflow via Flask',
    ],
    objectives: [
      'Separate a mixed recording into two playable stems.',
      'Let listeners locate and inspect artifacts in the same passage.',
    ],
    architecture: [
      ['Flask + FFmpeg', 'Decode the incoming file'],
      ['Spleeter', 'TensorFlow inference'],
      [
        ['Vocal stem', 'Voice estimate'],
        ['Backing stem', 'Accompaniment estimate'],
      ],
      ['Review interface', 'Playback, waveform and spectrum'],
    ],
    workflow: [
      ['Upload a mix', 'Select a recording and let FFmpeg standardize the input.'],
      ['Separate', 'Run the two-stem model on the decoded samples.'],
      ['Inspect a passage', 'Use the waveform to locate a phrase and listen to each stem.'],
      ['Compare and export', 'Check frequency changes in the spectrogram and save the tracks.'],
    ],
    outcome:
      'Listeners can compare a vocal phrase with the original mix and check the backing track for residual voice. The waveform shows when an event occurs, while the spectrogram shows which frequencies are present. Neither view alone establishes separation quality.',
    challenges: [
      {
        challenge: 'Why decode before running the model?',
        solution:
          'Recordings can arrive with different codecs and sample rates. I used FFmpeg as a single conversion step so the model always receives a consistent sample representation.',
      },
      {
        challenge: 'When does a listener need a frequency view?',
        solution:
          'The waveform is useful for locating a beat or pause. A spectrogram adds frequency detail over time, which helps identify faint notes that are hard to distinguish by amplitude alone.',
      },
    ],
    contribution:
      'I built the Flask upload service and connected FFmpeg to Spleeter. I also built the playback and visualization tools for comparing the original recording with the separated tracks.',
    learnings: [
      'Integrating deep-learning inference models into responsive web services',
      'Practical audio preprocessing with FFmpeg and stem verification via spectrograms',
      'Balancing compute-heavy backend workflows with clear user feedback',
    ],
    stack: ['Python', 'Spleeter', 'TensorFlow', 'Flask', 'FFmpeg'],
  },
  {
    slug: 'speech-enhancement-system',
    index: '04',
    title: 'Speech Enhancement & Audio Engineering System',
    shortTitle: 'Speech Enhancement',
    subtitle: 'Spectral Subtraction & Wiener Filtering',
    tagline:
      'Listen to noisy speech before and after filtering. Compare spectral subtraction with a Wiener filter on the same recording.',
    domain: 'Audio DSP',
    status: 'Academic Project',
    period: 'Academic Project',
    role: 'Developer',
    tone: 'ivory',
    summary:
      'A listening workspace for comparing two approaches to speech denoising. It keeps the source recording available alongside both filtered versions, so the listener can judge the same syllable across all three signals.',
    problem:
      'A filter can reduce background hiss and leave a metallic ringing sound behind. I wanted to hear that trade-off while studying the equations for each filter.',
    approach:
      'I used the same input for two filtering paths. Spectral subtraction removes an estimate of the background spectrum. The decision-directed Wiener filter uses the previous estimate of clean speech to adjust the gain in each frequency band. The React client plays the returned signals with the Web Audio API.',
    features: [
      'Spectral Subtraction implementation for baseline stationary noise reduction',
      'Decision-Directed Wiener Filtering for smoother speech enhancement and artifact reduction',
      'Web Audio API integration for real-time listening and before/after inspection',
      'Audio analysis and evaluation workflows across noisy and enhanced speech signals',
    ],
    objectives: [
      'Apply both filters to identical speech samples.',
      'Make the trade-off between noise suppression and audible distortion easy to hear.',
    ],
    architecture: [
      ['React + Web Audio', 'Noisy speech input'],
      ['Flask / Express', 'Processing requests'],
      [
        ['Subtraction', 'Remove estimated noise'],
        ['Wiener filter', 'Adjust spectral gain'],
      ],
      ['Evaluation view', 'Listen and compare spectra'],
    ],
    workflow: [
      ['Load speech', 'Choose a noisy clip and listen for a quiet gap between words.'],
      ['Run both filters', 'Process the same input with each algorithm.'],
      ['Listen again', 'Compare the residual hiss and the tone of each consonant.'],
      ['Inspect the signal', 'Check the frequency view for changes around the same passage.'],
    ],
    outcome:
      'The comparison tool makes it possible to hear when quieter background noise comes at the expense of speech detail. Choosing a filter depends on the recording and needs evaluation across more speakers and noise conditions.',
    challenges: [
      {
        challenge: 'Why use a second filter?',
        solution:
          'Subtracting the estimated noise can leave isolated peaks that sound like short musical tones. The decision-directed estimate smooths changes in gain across frames.',
      },
      {
        challenge: 'Where should playback happen?',
        solution:
          'I kept signal processing in the Java 17 and Python services. The browser decodes their output with the Web Audio API and handles listening controls, keeping the playback code independent of the filter.',
      },
    ],
    contribution:
      'I implemented the filters and evaluation tools, then built the React and TypeScript playback interface that connects them to the browser.',
    learnings: [
      'Translating mathematical DSP equations (Wiener gain, spectral subtraction) into working code',
      'Hands-on debugging of audio artifacts and perceptual speech quality',
      'Coordinating polyglot services across Java 17, Python, and TypeScript',
    ],
    stack: ['Java 17', 'Python', 'React', 'TypeScript', 'Web Audio API', 'Flask / Express'],
  },
  {
    slug: 'anti-fingerprinting-traffic-morpher',
    index: '05',
    title: 'Anti-Fingerprinting Traffic Morpher',
    shortTitle: 'Traffic Morpher',
    subtitle: 'Network traffic analysis prototype',
    tagline:
      'A networking experiment that compares packet sizes and timing patterns before and after traffic shaping.',
    domain: 'Networking',
    status: 'Hosted Prototype',
    period: '2026',
    role: 'Developer and researcher',
    tone: 'sky',
    liveUrl: 'https://anti-fingerprinting.hatchable.site',
    summary:
      'A Python networking prototype for comparing packet size and timing distributions across two versions of a traffic sample.',
    problem:
      'Even when payload contents are encrypted, observable metadata such as packet lengths and inter-arrival timing patterns can reveal application or protocol fingerprints to passive observers.',
    approach:
      'I separated stream handling in Python from the comparison view. The interface presents size and timing as separate distributions, which lets a reviewer compare changes in each variable independently.',
    features: [
      'Asynchronous Python SOCKS5 proxy handling live outbound traffic streams',
      'Comparison of packet size distributions',
      'Before and after views of timing patterns',
      'Network traffic analysis workflow paired with a hosted interactive prototype',
    ],
    objectives: [
      'Explain what a reviewer can observe in traffic metadata.',
      'Keep packet lengths and timing easy to compare separately.',
    ],
    architecture: [
      ['Sample stream', 'Connection metadata'],
      ['Python prototype', 'Async stream processing'],
      [
        ['Packet lengths', 'Distribution of sizes'],
        ['Arrival times', 'Intervals between events'],
      ],
      ['Comparison view', 'Original and processed samples'],
    ],
    workflow: [
      ['Inspect the baseline', 'Look at the distribution of the original sample.'],
      ['Compare sizes', 'Review how the spread of packet lengths differs.'],
      ['Compare timing', 'Check the spacing between events in both samples.'],
      ['Interpret', 'Separate visual changes from any claim about privacy or performance.'],
    ],
    outcome:
      'The prototype visualizes two observable properties of traffic. A change in either chart alone cannot establish anonymity or quantify a privacy benefit. Latency and throughput would need independent measurement.',
    challenges: [
      {
        challenge: 'What can the charts tell a reviewer?',
        solution:
          'The two views describe sizes and intervals. They do not measure how quickly an application responds, so I keep performance claims separate from the visual comparison.',
      },
      {
        challenge: 'Why show the original sample?',
        solution:
          'An isolated distribution has little context. Pairing the original and processed views gives reviewers a baseline for interpreting changes in the sample.',
      },
    ],
    contribution:
      'I built the Python prototype and the comparison views, and hosted the interactive demonstration.',
    learnings: [
      'Asynchronous socket programming and SOCKS5 protocol mechanics in Python',
      'How encrypted network flows still expose statistical side-channel patterns',
      'Communicating security and networking concepts through interactive prototypes',
    ],
    stack: ['Python', 'Asyncio', 'SOCKS5', 'Networking', 'Traffic Analysis'],
  },
  {
    slug: 'vocal-separate',
    index: '06',
    title: 'Vocal Separate',
    subtitle: 'Local Music Stem Separation Tool',
    tagline:
      'Split a song into vocal and backing tracks on your own computer. Download each part as a separate WAV file.',
    domain: 'Audio DSP',
    status: 'Completed',
    period: 'Local Tool',
    role: 'Developer',
    tone: 'sage',
    summary:
      'Vocal Separate is a local utility for producing two editable audio files. Its focus is repeatable installation and export. The companion Audio Separation project explores waveform and frequency analysis.',
    problem:
      'Running pretrained source-separation models repeatedly on local audio files can be fragile due to TensorFlow and Python version conflicts.',
    approach:
      'The browser submits a file to a Flask process running on the same computer. FFmpeg decodes the samples into PCM. Spleeter estimates the voice and accompaniment, and Flask exposes each WAV file as a separate download.',
    features: [
      'Focused single-purpose workflow for vocal and instrumental stem extraction',
      'Reproducible environment pinned to Python 3.10, Spleeter 2.4, and TensorFlow 2.9.3',
      'FFmpeg audio decoding and straightforward local output downloads',
    ],
    objectives: [
      'Make the local runtime reproducible across installations.',
      'Produce two downloadable WAV files without uploading audio to a remote service.',
    ],
    architecture: [
      ['Local Flask app', 'Select a file on this machine'],
      ['FFmpeg', 'Decode samples to PCM'],
      ['Spleeter 2.4', 'TensorFlow 2.9.3'],
      [
        ['Vocals', 'Voice WAV'],
        ['Backing track', 'Instrumental WAV'],
      ],
    ],
    workflow: [
      ['Launch locally', 'Start the Flask tool in its pinned Python environment.'],
      ['Choose audio', 'Select an input on the same computer.'],
      ['Process', 'Decode the mix and run the local two-stem model.'],
      ['Save both files', 'Download the two WAV outputs separately for use in an editor.'],
    ],
    outcome:
      'Once the dependencies and model files are available locally, a user can repeat the separation workflow without a hosted service. The pinned runtime makes setup predictable, although future upgrades require compatibility testing.',
    challenges: [
      {
        challenge: 'Why pin the runtime?',
        solution:
          'A change to Python can affect which TensorFlow builds are available. I fixed Python at 3.10, Spleeter at 2.4 and TensorFlow at 2.9.3 to make the environment easier to reproduce.',
      },
    ],
    contribution:
      'I specified the Python environment, built the Flask interface and wired the decoder, model and download steps together.',
    learnings: [
      'Dependency pinning for reproducible ML/audio tooling on Windows and Linux',
      'Shipping practical offline utilities with minimal UI friction',
    ],
    stack: ['Python 3.10', 'Spleeter 2.4', 'TensorFlow 2.9.3', 'Flask', 'FFmpeg'],
  },
  {
    slug: 'ocean-navigation-visualizer',
    githubUrl: 'https://github.com/Agam0795/Dynamic-Ocean-Pathfinding-Visualizer-',
    index: '07',
    title: 'Ocean Navigation Visualizer',
    shortTitle: 'Ocean Navigation',
    subtitle: 'Interactive maritime pathfinding simulator',
    tagline:
      'Plot a multi-stop voyage and watch A* find a path through weighted terrain, rain and storms.',
    domain: 'Web & GIS',
    status: 'Completed',
    period: '2025',
    role: 'Developer',
    tone: 'sky',
    summary:
      'An interactive ocean grid lets you change the cost of crossing a cell, plan a journey to several destinations and replay the resulting route.',
    problem:
      'On a grid, the shortest line to a port can cross a storm. I wanted students to see when a longer route over open water costs less and how the order of the stops changes the trip.',
    approach:
      'The planner picks the nearest remaining destination by straight-line distance. It then runs A* on the weighted grid for that leg. The search combines the cost so far with a distance estimate and records predecessors to trace the route back. The next leg starts at the port just reached.',
    features: [
      'Editable ocean grid with reefs, rocks, islands and weather',
      'Multiple destinations with optional diagonal movement',
      'Animated vessel, path replay and return trip',
      'Save and load scenarios for repeat comparisons',
    ],
    objectives: [
      'Let students vary terrain and weather without editing code.',
      'Show how a voyage breaks down into a sequence of search problems.',
    ],
    architecture: [
      ['Grid editor', 'Source, ports and hazards'],
      ['Voyage planner', 'Nearest remaining port'],
      ['A* search', 'Weighted cells per leg'],
      [
        ['Canvas display', 'Route and vessel'],
        ['Trip controls', 'Replay or return'],
      ],
    ],
    workflow: [
      ['Plot a voyage', 'Place the starting vessel and mark several ports.'],
      ['Change the sea', 'Paint obstacles or add a weather penalty.'],
      ['Solve each leg', 'Choose the next port and search for a path to it.'],
      ['Replay', 'Watch the ship travel and rerun the scenario with different conditions.'],
    ],
    outcome:
      'In a browser run on a 40 × 40 grid with 320 obstacles, the simulator drew three route segments for three destinations. This demonstrates multi-stop planning in a teaching model. It is unsuitable for real maritime navigation.',
    challenges: [
      {
        challenge: 'How much should a storm change a route?',
        solution:
          'Water costs 1 unit, a reef 3, a rock 6 and an island 10. Rain adds 2 and a storm adds 5. The search multiplies the cost of a diagonal step by 1.4 when diagonals are enabled.',
      },
      {
        challenge: 'Does visiting the nearest port first minimize total cost?',
        solution:
          'The greedy ordering keeps the decision simple. A nearby port can still be expensive to reach, so the complete voyage has no global optimality guarantee.',
      },
    ],
    contribution:
      'I built the grid editor, the JavaScript search and cost functions, and the Canvas animation and replay controls.',
    learnings: ['Modelling weighted paths', 'Separating route calculation from animation'],
    stack: ['JavaScript', 'HTML5 Canvas', 'A*'],
  },
  {
    slug: 'anti-doping-education-platform',
    index: '08',
    title: 'Anti-Doping Education Platform',
    shortTitle: 'Anti-Doping Education',
    subtitle: 'Smart India Hackathon · Team Tech Tornadoes',
    tagline:
      'Young athletes can learn clean sport rules through multilingual quizzes, word games and case studies.',
    domain: 'Applied AI',
    status: 'Academic Project',
    period: '2025',
    role: 'Developer, Team Tech Tornadoes',
    tone: 'cream',
    summary:
      'For Smart India Hackathon 2025, Team Tech Tornadoes designed a learning platform for young athletes. Learners explore a clean-sport scenario, practise with short questions and track their progress through levels.',
    problem:
      'Anti-doping regulations are often dense and difficult for young athletes to navigate across languages and training schedules.',
    approach:
      'React presents the multilingual lessons and games. Node.js coordinates the activities with content stored in MongoDB. The team used Firebase for identity and progress so that learners could continue between sessions.',
    features: [
      'Gamified learning modules with quizzes, word games, and level progression',
      'Multilingual interface and multimedia case studies',
      'Conversational assistant for exploring educational material',
      'Leaderboards encouraging consistent clean-sport learning',
    ],
    objectives: [
      'Turn long policy passages into short, multilingual learning activities.',
      'Track progress across levels and give learners a reason to revisit the material.',
    ],
    architecture: [
      ['React interface', 'Language and lesson selection'],
      ['Node.js', 'Learning activities'],
      [
        ['MongoDB', 'Educational content'],
        ['Firebase', 'Identity and progress'],
      ],
      ['Learner view', 'Quizzes, levels and scores'],
    ],
    workflow: [
      ['Choose a lesson', 'Select the language and a clean-sport topic.'],
      ['Explore a case', 'Read a short scenario and consider the athlete’s options.'],
      ['Practise', 'Answer a quiz or complete a word game.'],
      ['Track progress', 'Review the score and continue to the next level.'],
    ],
    outcome:
      'Our hackathon prototype connected case studies, quizzes and progress tracking in a single learning path. Classroom testing with athletes and expert review of the content would be needed to assess its educational value.',
    challenges: [
      {
        challenge: 'What belongs in a short lesson?',
        solution:
          'We paired each short scenario with a concrete decision for the learner. The case gives the question context, and the quiz lets the athlete practise applying the rule.',
      },
    ],
    contribution:
      'I worked with Team Tech Tornadoes on the frontend, helped design the quiz levels and connected the learning modules to the rest of the platform.',
    learnings: [
      'Rapid team collaboration and scoping under hackathon deadlines',
      'Designing accessible, multilingual learning flows',
    ],
    stack: ['React.js', 'Node.js', 'MongoDB', 'Firebase', 'TensorFlow.js'],
  },
  {
    slug: 'smart-automated-irrigation',
    githubUrl: 'https://github.com/Agam0795/Smart-Automated-Irrigation-System',
    index: '09',
    demoUrl:
      'https://github.com/Agam0795/Smart-Automated-Irrigation-System/blob/main/Automatic%20plant%20watering%20systems%20(2).mp4',
    title: 'Smart Automated Irrigation System',
    shortTitle: 'Smart Irrigation',
    subtitle: 'Soil moisture controller',
    tagline:
      'An Arduino reads soil moisture, switches a pump at a 40% threshold and displays the current reading and motor state.',
    domain: 'IoT',
    status: 'Earlier Project',
    period: 'Feb 2023 – May 2024',
    role: 'Hardware and software developer',
    tone: 'sage',
    summary:
      'A soil sensor, an Arduino and a relay form a feedback loop. A small OLED display shows why the pump is running or has stopped.',
    problem:
      'A timer waters a plant even when the soil is still damp. I wanted to base the decision on a measurement and make the controller’s response easy to inspect at the plant.',
    approach:
      'The Arduino samples analog input A0. It maps the dry reference of 543 to 0% and the wet reference of 301 to 100%, then clamps the result to that range. At or below 40% the controller activates the pump relay on pin 2. Above 40% it switches the pump off.',
    features: [
      'Calibration between wet and dry reference readings',
      'Automatic relay control at a 40% threshold',
      '128 × 64 OLED readout and serial monitoring',
    ],
    objectives: [
      'Translate the sensor signal into an interpretable moisture percentage.',
      'Tie the pump and its visible status to the same control decision.',
    ],
    architecture: [
      ['Moisture probe', 'Analog input A0'],
      ['Arduino', 'Calibrate and clamp to 0–100%'],
      ['Threshold check', 'Moisture ≤ 40%?'],
      [
        ['Relay on pin 2', 'Switch the pump'],
        ['OLED + serial', 'Report status'],
      ],
    ],
    workflow: [
      ['Sample', 'Read the analog value from the soil probe.'],
      ['Calibrate', 'Map the reading between the wet and dry reference points.'],
      ['Switch', 'Turn the pump on at 40% or below and off above it.'],
      ['Report and repeat', 'Update the display, then sample again to check how the soil changed.'],
    ],
    outcome:
      'The controller makes the switching rule visible at the device. A reading of 40% commands the pump on, while 41% commands it off. Measuring water savings would require a controlled comparison with a timed watering schedule.',
    challenges: [
      {
        challenge: 'What does a raw sensor value mean?',
        solution:
          'The wet reference is lower than the dry reference. Reversing the input scale converts higher conductivity into a higher moisture reading. The percentage depends on this calibration.',
      },
      {
        challenge: 'What happens near the cutoff?',
        solution:
          'A single threshold is easy to inspect, but noise can switch the relay repeatedly. Separate start and stop thresholds would be a useful next test.',
      },
    ],
    contribution:
      'I assembled the sensor, relay and display, wrote the Arduino control loop and connected the readings to the motor and status display.',
    learnings: ['Calibrating analog inputs', 'Interpreting a feedback controller through its outputs'],
    stack: ['Arduino', 'C++', 'SSD1306 OLED', 'Relay'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['Java', 'C', 'C++', 'Python', 'R'],
  },
  {
    id: 'web',
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js', 'TypeScript', 'Node.js', 'Flask'],
  },
  {
    id: 'databases',
    title: 'Databases & Tools',
    skills: ['Firebase', 'MongoDB', 'MySQL', 'PostgreSQL', 'Git', 'Linux/Shell', 'QGIS'],
  },
  {
    id: 'ai',
    title: 'Data Science & AI/ML',
    skills: ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Google Gemini', 'OpenRouter'],
  },
  {
    id: 'cs',
    title: 'Computer Science Fundamentals',
    skills: [
      'Data Structures & Algorithms',
      'OOP',
      'A*',
      'Dijkstra',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Statistics',
      'DSP',
      'Image Processing',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bsc-cs',
    degree: 'B.Sc. (Hons.) Computer Science',
    institution: 'Dayalbagh Educational Institute',
    location: 'Agra, India',
    period: 'Expected completion: May 2027',
    current: true,
    highlights: [
      'Co-authored a campus navigation research paper comparing A* and Dijkstra routing.',
      'Active project focus across full-stack web engineering, applied AI, DSP, and systems.',
    ],
    courseGroups: [
      {
        title: 'Programming & Web',
        items: [
          'Object-Oriented Programming (Java, C++)',
          'Data Structures & Algorithms',
          'Web Development',
          'Software Engineering',
        ],
      },
      {
        title: 'Systems & Data',
        items: [
          'Database Management Systems',
          'Operating Systems',
          'Computer Networks',
          'Computer Architecture',
        ],
      },
      {
        title: 'Theory & Signals',
        items: [
          'Design & Analysis of Algorithms',
          'Statistics & Linear Algebra',
          'Digital Signal Processing',
          'Image Processing',
        ],
      },
    ],
  },
  {
    id: 'class-12',
    degree: 'Intermediate (Class XII) — Science (PCM)',
    institution: 'R.E.I. Intermediate College',
    location: 'Agra, India',
    board: 'DEI Board',
    period: '2021 – 2023',
    score: 'CGPA 7.30',
    highlights: ['Physics, Chemistry, Mathematics, English, and Computer Science.'],
    courseGroups: [],
  },
  {
    id: 'class-10',
    degree: 'High School (Class X)',
    institution: 'R.E.I. Intermediate College',
    location: 'Agra, India',
    board: 'DEI Board',
    period: '2019 – 2021',
    score: 'CGPA 8.16',
    highlights: ['Science, Mathematics, Social Science, English, and Hindi.'],
    courseGroups: [],
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    index: '01',
    title: 'Machine Learning Intern',
    organization: 'Technex, IIT (BHU) Varanasi & EISystems Technologies',
    period: 'May – July 2025',
    type: 'Internship',
    mode: 'Online · 8 Weeks',
    description:
      'Worked with Pandas, NumPy, SVM and KNN in an eight-week program. My final project used sentiment analysis to study customer feedback in supply chains.',
    repo: 'https://github.com/Agam0795/IMPACT-OF-AI-ON-SUPPLY-CHAIN-EFFICIENCY-',
    tags: ['Python', 'Pandas', 'NumPy', 'SVM', 'KNN'],
  },
  {
    index: '02',
    title: 'Web Development Intern',
    organization: 'CodSoft',
    repo: 'https://github.com/Agam0795/CODSOFT',
    period: 'Aug – Sep 2024',
    type: 'Internship',
    mode: 'Remote',
    description:
      'Built a calculator, landing page and portfolio using HTML, CSS and JavaScript. Managed versions and submitted my work through GitHub.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Git'],
  },
  {
    index: '03',
    title: 'International Workshop on Generative AI in Education & Research',
    organization: 'MJPRU Bareilly · UNESCO · PM-USHA · MVSU (USA) · FWU (Nepal)',
    period: 'Nov 2024 – May 2025',
    type: 'Workshop',
    mode: 'Offline · UNESCO-Sponsored',
    description:
      'Six-day international workshop-cum-training programme exploring generative AI methods, ethics, and academic research applications.',
    tags: ['Generative AI', 'Research', 'UNESCO'],
  },
  {
    index: '04',
    title: 'Bootcamp on Unmanned Aerial Systems (UAS)',
    organization: 'Dayalbagh Educational Institute',
    period: 'June 1–15, 2023',
    type: 'Bootcamp',
    mode: 'Offline · 15 Days',
    description:
      'Hands-on training in UAV flight principles, control systems, sensor integration, kit assembly, and real-world applications.',
    tags: ['UAV', 'Sensors', 'Control Systems'],
  },
];

export const AWARDS: AwardItem[] = [
  {
    title: PUBLICATION.title,
    issuer: 'Department of Physics & Computer Science, DEI Agra',
    period: 'Research',
    type: 'Research paper',
  },
  {
    title: 'Smart India Hackathon — Internal Selection',
    issuer: 'Dayalbagh Educational Institute (DEI)',
    period: '10 September 2024',
    type: 'Participation',
  },
  {
    title: 'International Workshop on Generative AI in Education & Research',
    issuer: 'UNESCO · MJPRU · PM-USHA · MVSU · FWU',
    period: 'Nov 2024 – May 2025',
    type: 'Certification',
  },
  {
    title: 'Intra-Faculty Photography Competition',
    issuer: 'Dayalbagh Educational Institute (DEI)',
    period: '2023 – 2024',
    type: 'Winner',
  },
];

export const NAV_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'why-me', label: 'Why Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'My Journey' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'training', label: 'Training' },
] as const;

export function projectPath(slug: ProjectSlug) {
  return sitePath('projects/' + slug + '/');
}

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
