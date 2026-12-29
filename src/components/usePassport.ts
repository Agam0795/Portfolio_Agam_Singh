import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';

// Store the physical page, so a resize keeps the same content in view.
const singlePages = [
  'Front cover',
  'Passport holder',
  'Academic journey',
  'Project count',
  'Technical journey',
  'Maps & writing',
  'Sound & networks',
  'Back cover',
];
const spreads = [
  'Front cover',
  'Profile and education',
  'Technical journey',
  'Project milestones',
  'Back cover',
];
const position = (page: number, single: boolean) => (single ? page : Math.ceil(page / 2));

export const PassportContext = createContext({ single: false, current: 0, ready: false });

export function useFace(page: number) {
  const { single, current, ready } = useContext(PassportContext);
  const place = position(page, single) - current;
  return {
    'data-page': page,
    'data-view': !ready ? undefined : place < 0 ? 'before' : place > 0 ? 'after' : 'open',
    'aria-hidden': ready && place !== 0 ? true : undefined,
  };
}

export function usePassport() {
  const ref = useRef<HTMLElement>(null);
  const [layout, setLayout] = useState<'single' | 'spread' | null>(null);
  const [page, setPage] = useState(0);
  const [backward, setBackward] = useState(false);
  const single = layout === 'single';
  const pages = single ? singlePages : spreads;
  const current = position(page, single);
  const last = pages.length - 1;
  useEffect(() => {
    const media = window.matchMedia('(max-width:819px)');
    const change = () => setLayout(media.matches ? 'single' : 'spread');
    change();
    media.addEventListener('change', change);
    function restore() {
      // Previous timeline bookmarks should still open the right sheet.
      const target = document.getElementById(location.hash.slice(1))?.closest<HTMLElement>('.pp-face');
      const saved = history.state?.passportPage;
      if (target) setPage(Number(target.dataset.page));
      else if (Number.isInteger(saved) && saved >= 0 && saved < singlePages.length) setPage(saved);
    }
    restore();
    window.addEventListener('hashchange', restore);
    return () => {
      media.removeEventListener('change', change);
      window.removeEventListener('hashchange', restore);
    };
  }, []);
  function show(index: number) {
    if (index === current || index < 0 || index > last) return;
    const next = single ? index : Math.max(0, index * 2 - 1);
    setBackward(index < current);
    setPage(next);
    // Going Back from a case study restores the passport without adding history entries.
    const url = location.hash.startsWith('#milestone-') ? '#journey' : location.href;
    history.replaceState({ ...history.state, passportPage: next }, '', url);
  }
  function onPageClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    // Preserve link clicks and drag-to-select gestures on both pages.
    if (
      event.defaultPrevented ||
      !(target instanceof Element) ||
      target.closest('a, button') ||
      window.getSelection()?.isCollapsed === false
    )
      return;
    const leaf = target.closest<HTMLElement>('.pp-page[data-view="open"]');
    if (!leaf) return;

    if (single) {
      const { left, width } = leaf.getBoundingClientRect();
      show(current + (event.clientX < left + width / 2 ? -1 : 1));
    } else {
      show(current + (leaf.classList.contains('pp-verso') ? -1 : 1));
    }
  }
  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const target: Record<string, number> = {
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in target)) return;
    event.preventDefault();
    if (event.target instanceof Element && event.target.closest('.pp-book')) {
      ref.current
        ?.querySelector<HTMLButtonElement>('.pp-page-number[aria-current]')
        ?.focus({ preventScroll: true });
    }
    show(target[event.key]);
  }
  return {
    ref,
    layout,
    pages,
    current,
    backward,
    last,
    show,
    onPageClick,
    onKeyDown,
    context: { single, current, ready: !!layout },
  };
}
