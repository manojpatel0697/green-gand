import { milestones } from "@/lib/content";

const leaf = (x: number, y: number, s: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0C-2-11-11-15-20-14-19-5-11 1 0 0Z" fill="#136b4d" />
    <path d="M0 0C2-13 11-18 21-17 20-7 12 1 0 0Z" fill="#e6b965" />
  </g>
);
const tree = (x: number, s: number) => (
  <g transform={`translate(${x} 60) scale(${s})`}>
    <path d="M0 0V-26" stroke="#a9762b" strokeWidth="4" strokeLinecap="round" />
    <circle cy="-34" r="16" fill="#136b4d" />
    <circle cx="5" cy="-39" r="9" fill="#e6b965" />
  </g>
);
const stem = (h: number) => (
  <path d={`M50 60V${60 - h}`} stroke="#136b4d" strokeWidth="3" strokeLinecap="round" />
);

/** The idea grows as the road map does: seedling, sapling, tree, three trees. */
const growth = [
  <g key="0">{stem(12)}{leaf(50, 48, 0.6)}</g>,
  <g key="1">{stem(28)}{leaf(50, 46, 0.6)}{leaf(50, 32, 0.8)}</g>,
  <g key="2">{tree(50, 0.95)}</g>,
  <g key="3">{tree(22, 0.75)}{tree(78, 0.75)}{tree(50, 1.05)}</g>,
];

export function Roadmap() {
  return (
    <section className="roadmap" aria-labelledby="roadmap-title">
      <h2 id="roadmap-title" className="roadmap__title">Our road map</h2>
      <ol>
        {milestones.map((m, i) => (
          <li key={m.title}>
            <svg viewBox="0 0 100 60" aria-hidden="true">{growth[i]}</svg>
            <i aria-hidden="true" />
            <div>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
