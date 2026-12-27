import type { ProjectSlug } from '../data/portfolio';

// Illustrative previews. The case studies contain the actual project measurements.
export function ProjectVisual({ slug }: { slug: ProjectSlug }) {
  const diagrams = {
    'institution-map-navigation': CampusMapVisual,
    'kalam-ai': KalamWorkspaceVisual,
    'intelligent-audio-separation': AudioSeparationVisual,
    'speech-enhancement-system': SpeechFilterVisual,
    'anti-fingerprinting-traffic-morpher': TrafficMorphVisual,
    'vocal-separate': VocalSeparateVisual,
    'ocean-navigation-visualizer': OceanVisual,
    'anti-doping-education-platform': AntiDopingVisual,
    'smart-automated-irrigation': IrrigationVisual,
  };
  const Diagram = diagrams[slug];
  return (
    <div className="visual" aria-hidden="true">
      <Diagram />
    </div>
  );
}

function CampusMapVisual() {
  const route = 'M62 164 L127 164 L127 117 L204 117 L204 76 L282 76';
  return (
    <svg viewBox="0 0 360 216">
      <rect width="360" height="216" fill="#e1ead4" />
      <g transform="rotate(-9 180 108)">
        <path
          d="M-30 40H380 M-30 117H380 M-30 164H380 M62 -30V245 M204 -20V250 M127 -20V255 M282 -20V240"
          fill="none"
          stroke="#fffcf1"
          strokeWidth="11"
        />
        <path
          d="M-10 68H51V92H20V129H-10 M77 9H103V29H77Z M83 58H110V100H83Z M72 133H110V150H72Z M151 -20H180V30H151Z M143 57H191V97H179V70H143Z M141 131H183V149H141Z M137 184H180V239H137Z M217 8H265V23H217Z M219 90H261V104H219Z M229 127H264V150H229Z M245 182H307V207H245Z M298 55H312V83H340V96H298Z M308 131H362V146H308Z"
          fill="#d5c6ab"
          stroke="#b6a689"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M298 -5 Q325 52 390 80" stroke="#abcedb" strokeWidth="38" fill="none" />
        {[
          [37, 63],
          [25, 58],
          [164, 84],
          [148, 85],
          [40, 144],
          [93, 195],
          [108, 185],
          [230, 54],
          [249, 58],
          [311, 177],
          [326, 185],
          [218, 195],
          [347, 106],
          [231, 28],
          [40, 99],
          [138, 21],
        ].map(([x, y]) => (
          <g key={x + '-' + y}>
            <circle cx={x} cy={y} r="7" fill="#96b483" />
            <circle cx={x - 2} cy={y - 2} r="5" fill="#b5cb99" />
          </g>
        ))}
        <path d={route} stroke="#fff" strokeWidth="9" fill="none" strokeLinejoin="round" />
        <path d={route} stroke="#1b5949" strokeWidth="5" fill="none" strokeLinejoin="round" />
        <circle cx="62" cy="164" r="7" fill="white" stroke="#1b5949" strokeWidth="4" />
        <g transform="translate(282 76) rotate(9)">
          <path
            d="M0 0Q-16 -17 -16 -26a16 16 0 1 1 32 0Q16 -17 0 0"
            fill="#b95935"
            stroke="white"
            strokeWidth="2"
          />
          <circle cy="-26" r="6" fill="#fff" />
        </g>
      </g>
      <rect x="16" y="16" width="115" height="31" rx="15" fill="#fffef8" />
      <circle cx="33" cy="31" r="4" fill="#257456" />
      <text x="45" y="35" fontSize="12" fontWeight="650" fill="#163c32">
        CampusNav
      </text>
    </svg>
  );
}

function KalamWorkspaceVisual() {
  return (
    <svg viewBox="0 0 360 216">
      <rect width="360" height="216" fill="#d9eaf4" />
      <g transform="rotate(-6 180 130)">
        <rect x="47" y="28" width="262" height="175" rx="10" fill="#a0bfd4" />
      </g>
      <rect x="48" y="24" width="264" height="171" rx="10" fill="#fffefa" stroke="#c4d7e3" />
      <path d="M48 65H312" stroke="#e5e6e3" />
      <path d="M73 34Q74 44 84 45Q74 46 73 56Q72 46 62 45Q72 44 73 34" fill="#437598" />
      <text
        x="89"
        y="50"
        fontFamily="Fraunces Variable, serif"
        fontSize="16"
        fontWeight="550"
        fill="#243e56"
      >
        Kalam AI
      </text>
      <text x="293" y="49" fontSize="10" textAnchor="end" fill="#437598">
        Research mode
      </text>
      <rect x="106" y="80" width="187" height="29" rx="10" fill="#e7f1f8" />
      <text x="199" y="98" fontSize="11" textAnchor="middle" fill="#234560">
        Summarize this paper in Hindi.
      </text>
      <circle cx="75" cy="131" r="9" fill="#3d6d90" />
      <text x="75" y="135" fontSize="11" fill="#fff" textAnchor="middle">
        K
      </text>
      {[182, 158, 177, 105].map((w, i) => (
        <rect
          key={i}
          x="93"
          y={128 + i * 13}
          rx="2.5"
          height="5"
          width={w}
          fill={i === 0 ? '#80a8bd' : '#d2dfe7'}
        />
      ))}
    </svg>
  );
}

function AudioSeparationVisual() {
  return (
    <svg viewBox="0 0 360 216">
      <rect width="360" height="216" fill="#1c3936" />
      {['Vocals', 'Instrumental'].map((label, j) => (
        <g transform={'translate(0 ' + j * 88 + ')'} key={label}>
          <text x="24" y="31" fontSize="12" fill="#f4f4e6" fontWeight="560">
            {label}
          </text>
          <rect x="24" y="38" width="312" height="64" rx="7" fill="#ffffff09" />
          {Array.from({ length: 111 }, (_, i) => {
            const h =
              2 +
              24 * Math.abs(Math.sin(i * 0.54 + j * 4) * Math.cos(i * 0.12 + j) * Math.sin(i * 0.054)) +
              ((i * 17) % 7);
            return (
              <path
                key={i}
                d={'M' + (31 + i * 2.7) + ' ' + (70 - h) + 'v' + 2 * h}
                stroke={j ? '#9acbe4' : '#b9d998'}
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ))}
      <path d="M218 30V192" stroke="#ffdf99" />
      <path d="M213 25h10l-5 8Z" fill="#ffdf99" />
    </svg>
  );
}

function SpeechFilterVisual() {
  const trace = (noise: number) =>
    Array.from({ length: 291 }, (_, i) => {
      const clean = 27 * Math.sin(i / 10) * Math.cos(i / 34);
      return [35 + i, 108 + clean + noise * (Math.sin(i * 2.31) + Math.sin(i * 0.79))].join(',');
    }).join(' ');
  return (
    <svg viewBox="0 0 360 216">
      <rect width="360" height="216" fill="#f7e9d3" />
      <rect x="20" y="24" width="320" height="168" rx="12" fill="#fffaf1" />
      {[63, 85, 107, 129, 151].map((y) => (
        <path key={y} d={'M34 ' + y + 'h292'} stroke="#ece3d4" />
      ))}
      <polyline points={trace(11)} stroke="#cf8756" opacity=".76" fill="none" />
      <polyline points={trace(0)} stroke="#225344" strokeWidth="2.8" fill="none" />
      <g fontSize="12" fontWeight="600" fill="#384940">
        <circle cx="43" cy="45" r="4" fill="#cf8756" />
        <text x="54" y="49">
          Noisy speech
        </text>
        <circle cx="191" cy="45" r="4" fill="#225344" />
        <text x="202" y="49">
          Filtered speech
        </text>
      </g>
      <path d="M38 174H322" stroke="#dad8cc" strokeWidth="3" strokeLinecap="round" />
      <path d="M38 174H155" stroke="#356452" strokeWidth="3" strokeLinecap="round" />
      <circle cx="155" cy="174" r="5" fill="#356452" />
    </svg>
  );
}

function TrafficMorphVisual() {
  const groups = [
    { label: 'Before', color: '#a4d3e7', bars: [30, 65, 15, 88, 52, 26, 98, 34, 76, 43, 91, 33] },
    { label: 'After', color: '#b7d7ac', bars: [48, 53, 50, 55, 48, 51, 56, 45, 56, 49, 52, 47] },
  ];
  return (
    <svg viewBox="0 0 360 216">
      <rect width="360" height="216" fill="#203946" />
      <text x="22" y="31" fontSize="14" fill="#fdf9f0" fontWeight="600">
        Packet size
      </text>
      {groups.map(({ label, color, bars }, i) => (
        <g key={label} transform={'translate(' + (20 + i * 166) + ' 47)'}>
          <rect width="154" height="151" rx="9" fill="#ffffff0c" />
          <text x="12" y="23" fontSize="12" fill={color}>
            {label}
          </text>
          {[40, 72, 104, 136].map((y) => (
            <path key={y} d={'M12 ' + y + 'h130'} stroke="#ffffff26" />
          ))}
          {bars.map((height, j) => (
            <rect
              key={j}
              x={13 + 11 * j}
              y={136 - height}
              width="7"
              height={height}
              rx="2"
              fill={color}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

function VocalSeparateVisual() {
  return (
    <svg viewBox="0 0 360 216">
      <rect width="360" height="216" fill="#d8e9dc" />
      <path d="M180 70v38M95 135v-27h170v27" stroke="#629880" strokeWidth="2" fill="none" />
      <circle cx="180" cy="108" r="5" fill="#337760" />
      <rect x="94" y="24" width="172" height="55" rx="10" fill="#245344" />
      <path
        d="M114 46v12m5-18v23m5-18v13m5-20v28m5-21v13m5-9v6"
        stroke="#bedfae"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text x="155" y="56" fontWeight="600" fontSize="14" fill="white">
        Original mix
      </text>
      {['Vocals', 'Backing track'].map((label, i) => (
        <g key={label} transform={'translate(' + (19 + i * 170) + ' 133)'}>
          <rect width="152" height="58" rx="9" fill="#fffef8" />
          <circle cx="27" cy="29" r="14" fill={i ? '#c3ddf1' : '#cfe5c3'} />
          <path d="M24 23l9 6-9 6Z" fill="#204738" />
          <text x="50" y="34" fontSize="13" fontWeight="600" fill="#204738">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function OceanVisual() {
  return (
    <svg viewBox="0 0 360 216">
      <rect width="360" height="216" fill="#c4e0ed" />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={'M0 ' + (9 + 22 * i) + ' q30 -9 60 0t60 0t60 0t60 0t60 0t60 0'}
          fill="none"
          stroke="#8bbccf"
          opacity=".48"
        />
      ))}
      <g fill="#b2cfa1" stroke="#f9edce" strokeWidth="5">
        <path d="M-5 96L21 77L28 55L54 49L78 56L92 32L130 16L141 -5H-5Z" />
        <path d="M365 135L331 128L302 149L302 168L289 181L235 185L212 222H365Z" />
        <path d="M92 120L109 110L126 119L118 131L96 134Z" />
      </g>
      <circle cx="214" cy="130" r="39" fill="#83abc977" stroke="#497997" strokeDasharray="4 4" />
      <g fill="#2c4d64" fontSize="11" fontWeight="600" textAnchor="middle">
        <text x="110" y="151">
          Reef
        </text>
        <text x="214" y="134">
          Storm
        </text>
      </g>
      <path
        d="M39 177L87 90L169 63L247 75L313 37"
        fill="none"
        stroke="#1f554b"
        strokeWidth="2.7"
        strokeDasharray="6 5"
      />
      <circle cx="39" cy="177" r="6" stroke="#1f554b" strokeWidth="3" fill="#fff" />
      <circle cx="313" cy="37" r="7" fill="#c77046" stroke="#fff" strokeWidth="3" />
      <path
        d="M150 76L171 44L183 82L168 73Z"
        fill="#214f42"
        stroke="#fff"
        strokeWidth="2"
        transform="rotate(65 169 63)"
      />
    </svg>
  );
}

function AntiDopingVisual() {
  return (
    <svg viewBox="0 0 360 216">
      <rect width="360" height="216" fill="#f7e4c9" />
      <rect x="49" y="27" width="262" height="169" rx="13" fill="#dfc9a7" />
      <rect x="49" y="21" width="262" height="169" rx="13" fill="#fffdf6" />
      <text x="68" y="50" fontSize="16" fontWeight="680" fill="#1e483b">
        Clean sport
      </text>
      <path d="M230 45h61" stroke="#e4e8db" strokeWidth="6" strokeLinecap="round" />
      <path d="M230 45h38" stroke="#749e71" strokeWidth="6" strokeLinecap="round" />
      {['Fair play', 'Nutrition guidelines', 'Ethics challenge'].map((label, i) => (
        <g key={label} transform={'translate(68 ' + (65 + 37 * i) + ')'}>
          <rect width="224" height="31" rx="6" fill={i === 2 ? '#e3eef6' : '#edf3e8'} />
          <circle cx="17" cy="15.5" r="9" fill={i === 2 ? '#5580a3' : '#55825d'} />
          <path
            d={i === 2 ? 'M15 11L19 15L15 19' : 'M13 15L16 18L21 12'}
            fill="none"
            stroke="white"
            strokeWidth="2"
          />
          <text x="36" y="20" fontSize="12" fill="#25473f" fontWeight="550">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function IrrigationVisual() {
  return (
    <svg viewBox="0 0 360 216">
      <rect width="360" height="216" fill="#dfeee9" />
      <circle cx="291" cy="52" r="26" fill="#f9d89b" />
      <path d="M0 128Q71 66 192 123T360 95V216H0Z" fill="#b9d4ac" />
      <path d="M0 149Q64 117 170 140T360 128V216H0Z" fill="#82ac82" />
      <path d="M0 161Q120 145 360 163V216H0Z" fill="#a37f5f" />
      <path d="M0 174Q120 158 360 176V216H0Z" fill="#805f4b" />
      <path d="M0 192H69V86H112" stroke="#315c54" strokeWidth="11" fill="none" strokeLinejoin="round" />
      <path d="M112 95Q99 110 112 115Q125 110 112 95" fill="#498ab0" />
      {[147, 219, 291].map((x, i) => (
        <g key={x} transform={'translate(' + x + ' 161) scale(' + (i === 1 ? 1.3 : 1) + ')'}>
          <path
            d="M0 0q1 16 -13 29M0 0q-1 15 12 22M1 8v24"
            stroke="#eac599"
            strokeWidth="1.5"
            fill="none"
          />
          <path d="M0 0v-51" stroke="#315947" strokeWidth="4" />
          <path d="M0 -34Q-35 -29 -35 -63Q0 -62 0 -34" fill="#2b664d" />
          <path d="M0 -49Q2 -82 34 -78Q31 -47 0 -49" fill="#50845e" />
        </g>
      ))}
    </svg>
  );
}
