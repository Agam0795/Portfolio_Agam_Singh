import { useState } from 'react';
import { Route, PenLine, SlidersHorizontal, Droplets } from 'lucide-react';
import { ProjectVisual } from './ProjectVisuals';
import type { ProjectSlug } from '../data/portfolio';

// A two-route teaching map. Its geometry and paths are illustrative and separate from the paper's data.
const roads =
  'M-20 65 H580 M-20 214 H580 M66 -10 V330 M190 -10 V330 M410 -10 V330 M520 -10 V330 M66 132 H250 V214 M317 65 V214 M410 158 H520 M-10 283 H580';
const buildings = [
  [17, 8, 32, 37],
  [95, 7, 58, 41],
  [210, -7, 88, 43],
  [215, 38, 30, 12],
  [342, 12, 44, 30],
  [99, 82, 45, 30],
  [218, 86, 18, 30],
  [267, 97, 28, 57],
  [269, 169, 26, 23],
  [343, 92, 46, 32],
  [360, 125, 29, 60],
  [432, 95, 32, 43],
  [466, 116, 36, 22],
  [447, 174, 53, 22],
  [92, 155, 35, 39],
  [122, 172, 30, 22],
  [8, 113, 38, 52],
  [92, 232, 70, 28],
  [219, 238, 60, 28],
  [342, 236, 42, 23],
  [458, 231, 42, 45],
  [525, 116, 32, 70],
  [15, 300, 96, 30],
  [302, 305, 109, 30],
  [339, 262, 25, 12],
];
const gardens = [
  [174, 18],
  [175, 35],
  [104, 175],
  [164, 101],
  [37, 80],
  [25, 195],
  [44, 184],
  [89, 150],
  [156, 157],
  [160, 176],
  [207, 165],
  [233, 182],
  [231, 165],
  [276, 80],
  [347, 80],
  [332, 174],
  [344, 187],
  [388, 142],
  [429, 172],
  [446, 23],
  [426, 31],
  [439, 43],
  [482, 86],
  [502, 90],
  [287, 177],
  [399, 241],
  [433, 262],
  [432, 235],
  [25, 237],
  [50, 250],
  [207, 257],
  [556, 236],
  [536, 45],
  [139, 307],
  [210, 307],
  [377, 45],
];

function CampusDemo() {
  const [closed, setClosed] = useState(false);
  const route = closed ? 'M66 214H190V65H410' : 'M66 214H317V65H410';
  return (
    <div className="campus-demo live-art">
      <svg viewBox="0 0 560 316" aria-hidden="true">
        <rect width="560" height="316" fill="#dce9d5" />
        <path d="M0 0H192V135H66V228H0ZM410 148h150v175H410Z" fill="#cedfc4" />
        <path
          d="M-20 108Q86 89 150 136T305 131Q381 94 436 157T600 140"
          fill="none"
          stroke="#bbd7e6"
          strokeWidth="28"
        />
        <path d={roads} stroke="#c6ceba" strokeWidth="17" fill="none" />
        <path d={roads} stroke="#fffdf2" strokeWidth="14" fill="none" />
        <path d="M302 104H332V152H302Z" fill="#fffaf0" stroke="#798d8b" strokeWidth="2" />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d={'M304 ' + (108 + i * 8) + 'h26'} stroke="#b3c7b4" />
        ))}
        {buildings.map(([x, y, w, h], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width={w}
            height={h}
            rx="2"
            fill={i % 4 ? '#e8d8bc' : '#d6b99c'}
            stroke="#bda789"
            strokeWidth="1.3"
          />
        ))}
        {gardens.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x + 2} cy={y + 3} r="7.5" fill="#86a680" />
            <circle cx={x} cy={y} r="7" fill={i % 3 ? '#aac599' : '#96b884'} />
          </g>
        ))}
        <path
          d="M66 214H190V65H410 M190 214H317V65"
          fill="none"
          stroke="#7d9888"
          strokeWidth="2.5"
          strokeDasharray="4 5"
        />
        <path
          key={route}
          d={route}
          pathLength="1"
          className="route-line"
          strokeLinejoin="round"
          fill="none"
          stroke="#135342"
          strokeWidth="6"
        />
        <circle cx="66" cy="214" r="10" strokeWidth="5" stroke="#135342" fill="white" />
        <path
          d="M410 65C409 61 389 44 389 32a21 21 0 1 1 42 0c0 12-20 29-21 33"
          fill="#a34526"
          stroke="white"
          strokeWidth="3"
        />
        <circle cx="410" cy="32" r="7" fill="white" />
        <g fill="#193b30" fontSize="15" fontWeight="650" textAnchor="middle">
          <rect x="22" y="233" width="88" height="29" fill="#fffef7" rx="5" />
          <text x="66" y="253">
            Entrance
          </text>
          <rect x="439" y="18" width="75" height="29" fill="#fffef7" rx="5" />
          <text x="476" y="38">
            Library
          </text>
        </g>
        {closed && (
          <g>
            <circle cx="317" cy="126" r="17" fill="#ab452c" stroke="#fff" strokeWidth="3" />
            <path d="M310 119l14 14m0-14-14 14" stroke="#fff" strokeWidth="3.6" />
          </g>
        )}
        <g transform="translate(505 254)">
          <circle r="25" fill="#fffef7" stroke="#b5c8b5" />
          <path d="M0 -18L8 13L0 7L-8 13Z" fill="#315548" />
          <path d="M0 -15V6L6 10Z" fill="#8fae99" />
        </g>
      </svg>
      <div className="control-strip">
        <div>
          <span className="micro">Sample route</span>
          <span role="status">{closed ? 'Detour via west path' : 'Via footbridge'}</span>
        </div>
        <button onClick={() => setClosed((c) => !c)}>
          <Route size={17} aria-hidden="true" />
          {closed ? 'Reopen bridge' : 'Close bridge'}
        </button>
      </div>
    </div>
  );
}

function KalamPrint() {
  return (
    <div className="kalam-print" aria-hidden="true">
      <div className="paper-shadow" />
      <div className="folio">
        <div>
          <PenLine size={18} /> Kalam AI <span>EN → HI</span>
        </div>
        <p>The first light of dawn fell on the river.</p>
        <p lang="hi">भोर की पहली किरण नदी पर पड़ी।</p>
        <div className="pencil-lines" />
      </div>
    </div>
  );
}

// This visual mixer uses deterministic example amplitudes. No audio file or microphone is involved.
const signals = [0, 1].map((j) =>
  Array.from({ length: 98 }, (_, i) => {
    const amplitude =
      5 + 32 * Math.abs(Math.sin(0.34 * i + j) * Math.cos(0.08 * i + j)) + ((i * 17) % 8);
    const x = (3.86 * i + 2).toFixed(1),
      y = amplitude.toFixed(1);
    return 'M' + x + ' -' + y + 'V' + y;
  }).join(''),
);
function AudioDemo() {
  const [voice, setVoice] = useState(55);
  return (
    <div className="live-art audio-demo">
      <svg viewBox="0 0 440 216" aria-hidden="true">
        {['Vocals', 'Backing track'].map((name, i) => {
          const level = i ? 100 - voice : voice;
          return (
            <g key={name} transform={'translate(30 ' + (i ? 130 : 30) + ')'}>
              <text fontSize="13" fontWeight="550" fill="#fbfaf2">
                {name}
              </text>
              <text x="380" fontSize="13" fill="#fbfaf2" textAnchor="end">
                {level}%
              </text>
              <g transform="translate(0 45)">
                <path d="M0 0H380" stroke="#abc1b8" strokeOpacity=".45" />
                <path
                  d={signals[i]}
                  transform={'scale(1 ' + level / 100 + ')'}
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  stroke={i ? '#acd9f3' : '#c6e3a9'}
                />
              </g>
            </g>
          );
        })}
      </svg>
      <label className="control-strip">
        <span>
          <SlidersHorizontal size={16} aria-hidden="true" />
          Vocal balance
        </span>
        <input
          type="range"
          value={voice}
          min="0"
          max="100"
          aria-valuetext={voice + '% vocals, ' + (100 - voice) + '% backing track'}
          onChange={(e) => setVoice(e.currentTarget.valueAsNumber)}
        />
      </label>
    </div>
  );
}

function IrrigationDemo() {
  const [moisture, setMoisture] = useState(35);
  const running = moisture <= 40;
  return (
    <div className={'live-art moisture' + (running ? ' running' : '')}>
      <ProjectVisual slug="smart-automated-irrigation" />
      <label className="control-strip">
        <span>
          <Droplets size={16} />
          Soil moisture
        </span>
        <input
          type="range"
          value={moisture}
          min="0"
          max="100"
          onChange={(e) => setMoisture(e.currentTarget.valueAsNumber)}
          aria-valuetext={moisture + '%, pump ' + (running ? 'on' : 'off')}
        />
        <span role="status">
          {moisture}% · Pump {running ? 'on' : 'off'}
        </span>
      </label>
    </div>
  );
}

export function Exhibit({ slug }: { slug: ProjectSlug }) {
  switch (slug) {
    case 'institution-map-navigation':
      return <CampusDemo />;
    case 'kalam-ai':
      return <KalamPrint />;
    case 'intelligent-audio-separation':
      return <AudioDemo />;
    case 'smart-automated-irrigation':
      return <IrrigationDemo />;
    default:
      return <ProjectVisual slug={slug} />;
  }
}
export function ExhibitCaption({ slug, subtitle }: { slug: ProjectSlug; subtitle: string }) {
  const notes: Partial<Record<ProjectSlug, string>> = {
    'institution-map-navigation': 'Illustrative map · Close the bridge to see the alternate path.',
    'intelligent-audio-separation':
      'Interactive illustration · Adjust the mix to compare sample waveforms. No sound plays.',
    'smart-automated-irrigation': 'Control simulation · Move the slider across the 40% threshold.',
    'kalam-ai': 'Concept illustration · Sample text in English and Hindi.',
    'anti-fingerprinting-traffic-morpher': 'Illustrative packet sizes · Synthetic example data.',
  };
  return <figcaption>{notes[slug] ?? 'Illustration · ' + subtitle}</figcaption>;
}
