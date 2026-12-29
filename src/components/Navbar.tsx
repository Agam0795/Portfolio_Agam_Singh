import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Rosette } from './Studio';
import { NAV_LINKS, sitePath } from '../data/portfolio';

export function Navbar({ inProject }: { inProject: boolean }) {
  const [active, setActive] = useState('');
  const header = useRef<HTMLElement>(null);
  const home = inProject ? sitePath('') : '';

  useEffect(() => {
    if (inProject) return;
    const sections = [...NAV_LINKS.map((link) => link.id), 'contact'].map((id) =>
      document.getElementById(id),
    );
    function update() {
      const edge = Math.max(0, header.current?.getBoundingClientRect().bottom ?? 90) + 55;
      let current = 'top';
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= edge) current = section.id;
      }
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
        const target = sections.find((section) => section?.id === location.hash.slice(1));
        current =
          target && target.getBoundingClientRect().top >= (header.current?.offsetHeight ?? 0) - 2
            ? target.id
            : 'training';
      }
      setActive(current);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
      window.removeEventListener('resize', update);
    };
  }, [inProject]);

  return (
    <header ref={header} className="site-head">
      <div className="wrap nav-inner">
        <a className="monogram" href={home + '#top'} aria-label="AS. Agam Singh home">
          <Rosette />
          AS.
        </a>
        <nav id="navigation" aria-label="Main">
          {NAV_LINKS.map(({ id, label }) => (
            <a
              href={home + '#' + id}
              key={id}
              aria-current={(inProject ? 'projects' : active) === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="btn primary talk"
          aria-current={active === 'contact' ? 'location' : undefined}
          href="#contact"
        >
          Let's Talk <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
