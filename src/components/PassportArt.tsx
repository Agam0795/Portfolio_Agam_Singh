import { useId } from 'react';

// All print and stamp graphics are decorative. Their labels are repeated in live text.
export function Crest() {
  const id = useId();
  return (
    <svg aria-hidden="true" className="pp-crest" viewBox="-160 -160 320 320">
      <defs>
        <linearGradient id={id + '-foil'} x1="0%" y1="20%" x2="100%" y2="75%">
          <stop stopColor="#bec4dc" />
          <stop offset=".3" stopColor="#fff9e6" />
          <stop offset=".58" stopColor="#b3c0db" />
          <stop offset=".8" stopColor="#fff7d2" />
          <stop offset="1" stopColor="#b5cbea" />
        </linearGradient>
        <pattern id={id + '-dots'} width="4.5" height="4.5" patternUnits="userSpaceOnUse">
          <circle cx="2.25" cy="2.25" r="2.06" fill="#fff" />
        </pattern>
        <mask id={id + '-foil-mask'}>
          <rect x="-160" y="-160" width="320" height="320" fill={'url(#' + id + '-dots)'} />
        </mask>
      </defs>
      <g stroke={'url(#' + id + '-foil)'} fill="none">
        <circle r="125" strokeWidth="1.3" />
        <circle r="118" strokeWidth="3" strokeDasharray="1 3.1" />
        <circle r="111" strokeWidth="1.3" />
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            transform={'rotate(' + i * 15 + ')'}
            d="M0-105Q-26-56 0-12Q26-56 0-105Z"
            strokeWidth=".85"
            opacity=".39"
          />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={'rotate(' + i * 45 + ')'}>
            <path
              d="M-14-127Q-2-129 0-149Q2-129 14-127Q1-125 0-108Q-1-125-14-127Z"
              fill="#dee5e2"
              strokeWidth=".8"
            />
            <path d="M18-130Q54-126 79-104M18-134Q54-130 82-107" strokeWidth="1.25" />
          </g>
        ))}
      </g>
      <g fill={'url(#' + id + '-foil)'}>
        <text
          y="41"
          x="-9"
          letterSpacing="-12"
          textAnchor="middle"
          fontFamily="var(--font-serif)"
          fontSize="122"
          fontWeight="660"
          mask={'url(#' + id + '-foil-mask)'}
        >
          AS
        </text>
        <path d="M-25-65Q-1-66 0-96Q1-66 25-65Q1-64 0-49Q-1-64-25-65M-37 67H-10L0 57L10 67H37L9 70L0 82L-9 70Z" />
      </g>
    </svg>
  );
}

export function AgraPrint() {
  const id = useId();
  return (
    <svg aria-hidden="true" viewBox="0 0 300 262" className="pp-agra">
      <defs>
        <pattern
          id={id}
          patternUnits="userSpaceOnUse"
          width="4"
          height="4"
          patternTransform="rotate(15)"
        >
          <circle r="1.18" cx="2" cy="2" fill="currentColor" />
        </pattern>
        <g id={id + '-spire'} stroke="currentColor" strokeWidth="1.5">
          <path d="M-7 0L-4-111H4L7 0Z" fill="var(--ivory)" />
          <path
            d="M0-133V-128M-4-118Q-7-123 0-128Q7-123 4-118Z M-5-111V-117H5V-111Z M1-109V0H7L4-109"
            fill="currentColor"
          />
          {[-109, -76, -38, -5].map((y) => (
            <path key={y} transform={'translate(0 ' + y + ')'} d="M-8-3H8L6 0H-6Z" fill="currentColor" />
          ))}
        </g>
        <g id={id + '-arch'} fill="var(--ivory)" stroke="currentColor">
          <path d="M-9 0V-18Q-9-24 0-29Q9-24 9-18V0Z" />
          <path d="M-6 0V-15Q-6-20 0-23Q6-20 6-15V0Z" fill="currentColor" />
        </g>
      </defs>
      <circle cx="150" cy="137" r="115" fill={'url(#' + id + ')'} opacity=".6" />
      <g stroke="currentColor" fill="none" strokeWidth="2">
        <path d="M61 65q6-2 10 4q2-9 11-9M45 82q6 0 10 5q3-7 11-7M216 45q8-2 14 6q4-12 15-12" />
      </g>
      <g fill="currentColor">
        {[21, 279].map((x) => (
          <use key={x} href={'#' + id + '-spire'} x={x} y="208" />
        ))}
        {[55, 245].map((x) => (
          <use key={x} href={'#' + id + '-spire'} transform={'translate(' + x + ' 201) scale(.69)'} />
        ))}
        <path d="M60 198V138H240V198H265V205H289V211H11V205H35V198Z" />
        {[95, 205].map((x) => (
          <g key={x} transform={'translate(' + x + ' 138)'}>
            <path d="M-15 0V-17Q-22-31 0-42Q22-31 15-17V0Z" />
            <path d="M0-40V-50" stroke="currentColor" strokeWidth="2" />
            {[-10, -4, 2, 8].map((k) => (
              <rect key={k} x={k} y="-15" width="3" height="10" fill="var(--ivory)" />
            ))}
          </g>
        ))}
        <path
          d="M113 115V100Q84 67 131 42L150 30L169 42Q216 67 187 100V115Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M150 13V31M145 20Q150 26 155 20" stroke="currentColor" strokeWidth="2.8" fill="none" />
        <path
          d="M107 99H193M116 97Q88 66 147 35M125 96Q102 69 147 37M139 96Q126 72 148 38"
          stroke="var(--ivory)"
          strokeWidth="2"
          fill="none"
        />
        <path d="M109 199V101L113 91L117 110H183L187 91L191 101V199Z" />
        <use href={'#' + id + '-arch'} transform="translate(150 198) scale(2.95 2.7)" />
        <path
          d="M117 197V114H183V197M55 169H108M192 169H245M83 138V197M217 138V197"
          stroke="var(--ivory)"
          fill="none"
          strokeWidth="2"
        />
        {[72, 96, 204, 228, 150].map((x, i) => (
          <g key={x}>
            <use href={'#' + id + '-arch'} x={x} y="198" />
            {i !== 4 && <use href={'#' + id + '-arch'} x={x} y="168" />}
          </g>
        ))}
        <path d="M0 210H300V215H0ZM18 218H279L293 221H25ZM38 225H156L128 229H44ZM165 225H259L214 230H176ZM67 234H221L190 237H84ZM103 242H183L126 245Z" />
        {[16, 34, 48, 252, 266, 284].map((x, i) => (
          <path
            key={x}
            transform={'translate(' + x + ' 210)'}
            d={'M0 0Q-10-9 0-' + (26 + (i % 3) * 8) + 'Q10-9 0 0'}
          />
        ))}
      </g>
    </svg>
  );
}

export type PrintKind = 'map' | 'pen' | 'sound' | 'network';
export function Postage({ kind, year }: { kind: PrintKind; year: string }) {
  const [ink, base, accent, caption] = {
    map: ['#163e35', '#b7ddcc', '#fc6247', 'AGRA'],
    pen: ['#292c6e', '#d1d6ff', '#ff704e', 'KALAM'],
    sound: ['#282251', '#ffc986', '#ff734f', 'AUDIO'],
    network: ['#162d46', '#acd9ed', '#1964be', 'NETWORKS'],
  }[kind];
  return (
    <svg aria-hidden="true" className="pp-postage" viewBox="0 0 104 122" color={ink}>
      <rect width="104" height="122" fill={base} />
      <path d="M7 7H97V115H7Z" fill="none" stroke={ink} opacity=".55" />
      <text fill={ink} fontFamily="var(--font-mono)" x="12" y="20" fontSize="11" fontWeight="bold">
        {year}
      </text>
      <path fill={ink} d="M84 10L86 16L92 18L86 20L84 26L82 20L76 18L82 16Z" />
      <circle fill="#fff6da" cx="52" cy="59" r="33" />
      {kind === 'map' && (
        <g>
          <path
            d="M12 78L32 48L58 56L82 44L92 80L63 90L36 82L12 89Z"
            fill="#83b097"
            stroke={ink}
            strokeWidth="2"
          />
          <path
            d="M32 48L36 82M58 56L63 90M20 83L34 66L52 72L79 59L88 71"
            stroke={ink}
            fill="none"
            strokeWidth="1.7"
            strokeDasharray="4 2"
          />
          <path d="M52 68Q13 25 52 23Q91 25 52 68Z" fill={accent} stroke={ink} strokeWidth="2.4" />
          <circle cx="52" cy="41" r="7" fill="#fff8e4" stroke={ink} strokeWidth="2" />
        </g>
      )}
      {kind === 'pen' && (
        <g fill={ink}>
          <path
            d="M13 80Q24 67 36 79T63 79Q76 73 89 83M14 88Q24 76 37 86T63 86Q76 81 89 89"
            stroke={ink}
            strokeWidth="2"
            fill="none"
          />
          <g transform="rotate(42 53 52)">
            <rect x="42" y="10" width="22" height="41" rx="6" />
            <rect
              x="37"
              y="41"
              width="32"
              height="9"
              rx="2"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
            />
            <path d="M43 50L35 61L53 91L71 61L63 50Z" fill="#f3b348" stroke={ink} strokeWidth="2" />
            <circle cx="53" cy="63" r="4" />
            <path d="M53 63V90" stroke={ink} strokeWidth="2" />
          </g>
        </g>
      )}
      {kind === 'sound' && (
        <g>
          <path d="M20 68V56A32 32 0 1 1 84 56V68" stroke={ink} strokeWidth="7" fill="none" />
          {[15, 74].map((x) => (
            <rect
              key={x}
              x={x}
              y="54"
              width="15"
              height="28"
              rx="6"
              fill={accent}
              stroke={ink}
              strokeWidth="3"
            />
          ))}
          {[9, 17, 29, 13, 36, 21, 12].map((h, i) => (
            <path
              key={i}
              d={'M' + (37 + i * 5) + ' ' + (62 - h / 2) + 'v' + h}
              stroke={ink}
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
        </g>
      )}
      {kind === 'network' && (
        <g stroke={ink} strokeWidth="1.7">
          <circle cx="52" cy="59" r="32" fill={accent} />
          <g stroke={base} fill="none">
            <ellipse cx="52" cy="59" rx="15" ry="32" />
            <ellipse cx="52" cy="59" rx="32" ry="13" />
            <path d="M52 27V91M20 59H84" />
          </g>
          <ellipse
            transform="rotate(-34 52 59)"
            cx="52"
            cy="59"
            rx="48"
            ry="12"
            fill="none"
            strokeWidth="2.4"
          />
          <circle cx="63" cy="40" r="4" fill="#ff704e" />
          <circle cx="14" cy="78" r="5" fill="#ffb64e" />
        </g>
      )}
      <text
        x="52"
        y="109"
        fill={ink}
        textAnchor="middle"
        fontFamily="var(--font-sans)"
        fontSize="12"
        fontWeight="950"
        letterSpacing=".7"
      >
        {caption}
      </text>
    </svg>
  );
}

export function MakersSeal() {
  return (
    <svg className="pp-seal" aria-hidden="true" viewBox="-100 -100 200 200">
      <polygon
        points={Array.from({ length: 88 }, (_, i) => {
          const t = (i * Math.PI) / 44;
          return (
            Math.round(Math.cos(t) * (i % 2 ? 92 : 98)) +
            ',' +
            Math.round(Math.sin(t) * (i % 2 ? 92 : 98))
          );
        }).join(' ')}
        fill="#fcd279"
        stroke="currentColor"
        strokeWidth="2"
      />
      <g stroke="currentColor" fill="none">
        <circle r="85" strokeWidth="2" />
        <circle r="79" strokeDasharray="2 3" strokeWidth="4" />
        <circle r="71" />
        <circle r="48" strokeWidth="2" />
        <path d="M-65 0H65M-54 10H54" strokeWidth="3" />
      </g>
      <path d="M-57-33H57V34H-57Z" fill="#ffeaaf" />
      <text
        y="15"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-sans)"
        fontWeight="1000"
        fontSize="52"
      >
        &lt;/&gt;
      </text>
      <g
        fill="currentColor"
        fontFamily="var(--font-mono)"
        fontSize="16"
        fontWeight="bold"
        textAnchor="middle"
      >
        <text y="-42">AGRA</text>
        <text y="54">INDIA</text>
      </g>
    </svg>
  );
}
