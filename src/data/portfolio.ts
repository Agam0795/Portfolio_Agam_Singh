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
  requiresLogin?: boolean;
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
  id: 'languages' | 'web' | 'databases' | 'tools' | 'ai' | 'cs';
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
  id: 'github' | 'linkedin' | 'x' | 'instagram' | 'whatsapp';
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
  address: '42, Sant Vihar Dayalbagh, Agra-5 Uttar Pradesh',
  gender: 'Male',
  email: 'agam16042006@gmail.com',
  phone: '(+91) 8630932915',
  phoneHref: '+918630932915',
};

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'github', label: 'GitHub', handle: '@Agam0795', href: 'https://github.com/Agam0795' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/agam0795',
    href: 'https://www.linkedin.com/in/agam0795',
  },
  { id: 'x', label: 'X', handle: '@Agam_Singh13', href: 'https://x.com/Agam_Singh13' },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@agam_0795',
    href: 'https://instagram.com/agam_0795',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: PROFILE.phone,
    href: 'https://wa.me/' + PROFILE.phoneHref.replace(/\D/g, ''),
  },
];

export const PUBLICATION: PublicationData = {
  pdf: sitePath('Campus-Navigation-Research.pdf'),
  title: 'Smart Navigation System for an Educational Institute',
  authors: ['Priya Chauhan', 'Garima Yadav', 'Agam Singh', 'Preevanti Singh'],
  department: 'Department of Physics and Computer Science',
  affiliation: 'Dayalbagh Educational Institute, Agra, India',
  summary:
    'Can a visitor find a faculty office by name and get walking directions in the same app? I connected a searchable directory to a campus map and compared two ways to find a route. In the test reported in Table 10, A* reached the same route cost as Dijkstra while exploring 1,855 fewer cells.',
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
    role: 'Creator, designer and sole developer',
    tone: 'sky',
    hasPaper: true,
    summary:
      'CampusNav connects the staff directory at Dayalbagh Educational Institute to a map of its footpaths. Visitors can look up a lecturer on a phone, select the matching office and see a route that respects current closures.',
    problem:
      'A visitor looking for a lecturer needs both an office number and a route to it. A printed campus map cannot look up the lecturer or reroute the visitor when a footpath closes.',
    approach:
      'I stored the walkable campus grid, building coordinates and room records in MongoDB Atlas. Dijkstra prioritizes the distance travelled so far. A* also estimates the remaining distance to the destination. I ran both on the same weighted graph and excluded the same closed paths.',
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
          'I stored closures with the path graph. Both algorithms read the same blocked cells before searching, so changing the map requires a single update.',
      },
      {
        challenge: 'What makes the comparison fair?',
        solution:
          'I fixed the endpoints, walkable cells and movement costs. Counting visited cells alongside elapsed time helps distinguish changes in search behavior from timing differences between runs.',
      },
    ],
    contribution: 'I independently conceived, designed, developed and tested CampusNav.',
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
    title: 'Audio Engineering Suite',
    shortTitle: 'Audio Engineering',
    subtitle: 'Source separation and speech enhancement',
    tagline:
      'Separate a mix, export isolated vocals and compare speech filters across three audio processing modules.',
    domain: 'Audio DSP',
    period: '2026',
    status: 'Completed',
    role: 'Developer',
    tone: 'sage',
    summary:
      'This project brings together three tools for inspecting and processing recordings. Two use a pretrained model to estimate vocals and accompaniment. The third uses classical signal processing to suppress noise in speech.',
    problem:
      'A listener might need to locate an instrument leaking into a vocal track, save a clean take for editing or hear whether filtering has distorted a spoken phrase. Each task needs a different way to inspect the result.',
    objectives: [
      'Compare a mix and its separated stems at the same point in time.',
      'Make local export reproducible and let listeners judge the effects of two speech filters.',
    ],
    contribution:
      'I built the Flask upload and playback tools, integrated Spleeter and FFmpeg, and implemented the speech filters and their React comparison interface.',
    features: [
      'Waveform, spectrum and spectrogram inspection',
      'Local vocal and accompaniment WAV downloads',
      'Spectral subtraction and decision-directed Wiener filtering',
      'Browser playback of original and processed speech',
    ],
    architecture: [
      ['Input', 'Music or noisy speech'],
      ['Module choice', 'Select the recording task'],
      [
        ['Music processing', 'FFmpeg and Spleeter'],
        ['Speech processing', 'Subtraction or Wiener filter'],
      ],
      ['Review', 'Playback, analysis or WAV export'],
    ],
    workflow: [
      ['Choose a task', 'Inspect a mix, extract vocals or reduce speech noise.'],
      ['Load a clip', 'Select the original recording in the relevant module.'],
      ['Process', 'Run source separation for music or compare both filters on the same speech.'],
      ['Check the result', 'Listen for leakage or ringing and export stems when needed.'],
    ],
    approach:
      'The music modules use FFmpeg to decode audio and Spleeter to estimate two sources. Speech enhancement takes a different path. It estimates the noise spectrum and adjusts the signal in frequency bands. The diagram groups the tools by task. They run as separate implementations.',
    challenges: [
      {
        challenge: 'How can a listener locate residual instruments?',
        solution:
          'The waveform shows the timing of a phrase. The spectrogram reveals frequencies that remain in the vocal estimate. Listening to the corresponding backing track helps distinguish leakage from a vocal harmonic.',
      },
      {
        challenge: 'Why compare two speech filters?',
        solution:
          'Subtracting an estimated noise spectrum can leave isolated peaks that sound like metallic ringing. The decision-directed Wiener filter uses the previous clean speech estimate to smooth gain changes between frames.',
      },
    ],
    outcome:
      'The music modules produce two independently playable tracks and local WAV files. The speech module lets a listener compare the same syllable across the original and two filtered versions. Quality depends on the source recording.',
    learnings: ['Source separation', 'Digital signal processing'],
    stack: [
      'Python',
      'TensorFlow',
      'React',
      'Flask',
      'Spleeter',
      'FFmpeg',
      'TypeScript',
      'Web Audio API',
      'Java 17',
      'Express',
    ],
  },
  {
    slug: 'anti-fingerprinting-traffic-morpher',
    index: '04',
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
    requiresLogin: true,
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
    slug: 'ocean-navigation-visualizer',
    liveUrl: 'https://dynamic-ocean-pathfinding-visualizer.vercel.app/',
    githubUrl: 'https://github.com/Agam0795/Dynamic-Ocean-Pathfinding-Visualizer-',
    index: '05',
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
    index: '06',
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
    index: '07',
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
    title: 'Programming languages',
    skills: ['Java', 'C', 'C++', 'Python', 'R', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'web',
    title: 'Web & frameworks',
    skills: ['HTML', 'CSS', 'React.js', 'Next.js', 'Node.js', 'Flask', 'Express', 'Web Audio API'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['MongoDB Atlas', 'MySQL', 'PostgreSQL', 'Firebase'],
  },
  {
    id: 'tools',
    title: 'Development tools',
    skills: ['Git', 'Linux / Shell', 'QGIS', 'Arduino', 'FFmpeg'],
  },
  {
    id: 'ai',
    title: 'Data science & AI/ML',
    skills: [
      'Data cleaning',
      'Data analysis',
      'Preprocessing',
      'SVM',
      'KNN',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'TensorFlow',
      'Google Gemini',
      'OpenRouter',
      'Spleeter',
    ],
  },
  {
    id: 'cs',
    title: 'CS fundamentals',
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
    score: 'Current CGPA 7.3',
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

export const audioAliases = ['speech-enhancement-system', 'vocal-separate'];
export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  if (audioAliases.includes(slug)) slug = 'intelligent-audio-separation';
  return PROJECTS.find((p) => p.slug === slug);
}
