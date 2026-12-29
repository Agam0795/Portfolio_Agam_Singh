import { sitePath } from '../data/portfolio';

// The small moving details share the print's original coordinate system.
export function Studio() {
  return (
    <div className="studio">
      <img
        src={sitePath('agra-1536.webp')}
        srcSet={sitePath('agra-768.webp') + ' 768w, ' + sitePath('agra-1536.webp') + ' 1536w'}
        sizes="(max-width: 760px) 88vw, (min-width: 1440px) 630px, 45vw"
        alt="A developer’s desk overlooking the Yamuna and Taj Mahal in Agra"
        width="1536"
        height="1024"
      />
      <svg viewBox="0 0 1536 1024" aria-hidden="true">
        <g fill="#153f39" className="swifts">
          <path d="M722 238q26-5 42 12 6-20 39-30-27 19-34 39l-11-2q-10-13-36-19" />
          <path d="M824 172q19 2 25 13 12-9 31-6-20 3-31 14-7-12-25-21" />
          <path d="M865 242q21-1 30 10 7-14 27-18-20 11-25 25-11-11-32-17" />
        </g>
        <g className="steam" stroke="#fff9df" strokeLinecap="round" strokeWidth="5" fill="none">
          <path d="M963 719C985 693 934 677 959 641S963 598 951 575" />
          <path d="M998 720C1026 689 974 687 1006 647S985 613 1004 579" />
        </g>
        <path className="caret" d="M543 807l4 23" stroke="#f9f3b2" strokeWidth="6" />
      </svg>
    </div>
  );
}

export function Rosette() {
  return (
    <svg
      className="rosette"
      width="28"
      height="28"
      viewBox="-20 -20 40 40"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} transform={'rotate(' + i * 45 + ')'} d="M0 -3 Q-6 -10 0 -18 Q6 -10 0 -3 Z" />
      ))}
      <circle r="2.4" fill="currentColor" />
    </svg>
  );
}
