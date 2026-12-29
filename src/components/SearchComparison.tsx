import { useMemo, useState } from 'react';

// A small, independent teaching grid. Each orthogonal move costs one step.
const map = [
  '...................',
  '..###....#..##..##.',
  '..###....#..##.....',
  '......##.#.....#...',
  '...#...........#...',
  '...#..##.#.###.....',
  '.....###.#.....###.',
  '..##.....#..##.....',
  '...................',
];
const width = map[0].length;
const cells = map.join('');
const start = 6 * width + 1;
const end = 3 * width + 17;
const crossing = 4 * width + 9;
const col = (cell: number) => cell % width;
const row = (cell: number) => Math.floor(cell / width);
const center = (i: number) => (i + 0.5) * 20;
const point = (cell: number) => center(col(cell)) + ',' + center(row(cell));
const tile = (cell: number) => 'M' + (20 * col(cell) + 1) + ',' + (20 * row(cell) + 1) + 'h18v18h-18Z';
const grid = Array.from(cells, (_, i) => tile(i)).join('');

function search(blocked: Set<number>, guided: boolean) {
  const cost = Array<number>(cells.length).fill(Infinity);
  const previous = Array<number>(cells.length).fill(-1);
  const visited: number[] = [];
  const pending = new Set([start]);
  cost[start] = 0;
  // A zero heuristic gives Dijkstra. Manhattan distance is consistent on this grid.
  const remaining = (i: number) =>
    guided ? Math.abs(col(i) - col(end)) + Math.abs(row(i) - row(end)) : 0;
  while (pending.size) {
    let current = -1,
      priority = Infinity;
    for (const i of pending) {
      const score = cost[i] + remaining(i);
      if (score < priority || (score === priority && remaining(i) < remaining(current))) {
        current = i;
        priority = score;
      }
    }
    pending.delete(current);
    visited.push(current);
    if (current === end) break;
    for (const next of [current + 1, current - width, current - 1, current + width]) {
      if (
        next < 0 ||
        next >= cells.length ||
        Math.abs(col(current) - col(next)) > 1 ||
        blocked.has(next)
      )
        continue;
      if (cost[current] + 1 >= cost[next]) continue;
      cost[next] = cost[current] + 1;
      previous[next] = current;
      pending.add(next);
    }
  }
  const route: number[] = [];
  for (let i = end; i !== -1; i = previous[i]) route.push(i);
  return { visited, points: route.reverse().map(point).join(' '), length: cost[end] };
}

export function SearchComparison() {
  const [closed, setClosed] = useState(false);
  const [limit, setLimit] = useState(Infinity);
  const { walls, results } = useMemo(() => {
    const blocked = new Set<number>();
    for (let i = 0; i < cells.length; i++) if (cells[i] === '#') blocked.add(i);
    if (closed) blocked.add(crossing);
    return {
      walls: [...blocked].map(tile).join(''),
      results: [
        { name: 'A*', ...search(blocked, true) },
        { name: 'Dijkstra', ...search(blocked, false) },
      ],
    };
  }, [closed]);
  const total = Math.max(...results.map((r) => r.visited.length));
  const step = Math.min(limit, total);
  return (
    <section id="compare-searches" className="search-comparison">
      <span className="eyebrow">Interactive example · Sample grid</span>
      <h2>
        Compare the <em>searches</em>
      </h2>
      <p>
        Each move costs one step. Dijkstra checks the nearest cells first. A* also estimates the distance
        left to the goal. The shaded cells show how far each search spread before finding a route.
      </p>
      <div className="sample-controls">
        <label>
          <input
            type="checkbox"
            checked={closed}
            onChange={(e) => {
              setClosed(e.target.checked);
              setLimit(Infinity);
            }}
          />{' '}
          Close the central path
        </label>
        <label>
          Search step
          <input
            type="range"
            min="1"
            max={total}
            value={step}
            aria-valuetext={step + ' of ' + total}
            onChange={(e) => setLimit(e.target.valueAsNumber)}
          />
          <span aria-hidden="true">
            {step} / {total}
          </span>
        </label>
      </div>
      <div className="search-pair" role="status" aria-atomic="true">
        {results.map(({ name, visited, points, length }) => {
          const count = Math.min(visited.length, step);
          const found = count === visited.length;
          return (
            <figure key={name}>
              <figcaption>
                <strong>{name}</strong>
                <span>
                  {count} {count === 1 ? 'cell' : 'cells'} explored ·{' '}
                  {found ? length + ' moves' : 'Searching'}
                </span>
              </figcaption>
              <svg viewBox="0 0 380 180" aria-hidden="true">
                <path d={grid} fill="#eeeee6" />
                <path d={walls} fill="#697971" />
                <path
                  d={visited.slice(0, count).map(tile).join('')}
                  fill={name === 'A*' ? '#accda8' : '#a4cadf'}
                />
                {found ? (
                  <polyline
                    points={points}
                    fill="none"
                    stroke="#103e34"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                ) : (
                  <circle
                    cx={center(col(visited[count - 1]))}
                    cy={center(row(visited[count - 1]))}
                    r="4"
                    fill="#103e34"
                  />
                )}
                <circle
                  cx={center(col(start))}
                  cy={center(row(start))}
                  r="7"
                  fill="white"
                  stroke="#103e34"
                  strokeWidth="4"
                />
                <path
                  d={'M' + point(end) + 'm0 -10l10 10-10 10-10-10Z'}
                  fill="#a33f20"
                  stroke="white"
                  strokeWidth="2"
                />
                {closed && (
                  <path
                    d={'M' + point(crossing) + 'm-5-5l10 10m0-10l-10 10'}
                    stroke="white"
                    strokeWidth="2.5"
                  />
                )}
              </svg>
            </figure>
          );
        })}
      </div>
      <small>
        The circle marks the start, the diamond marks the goal and dark squares are blocked. These counts
        apply only to this sample grid. The paper uses a separate campus map.
      </small>
    </section>
  );
}
