import React from 'react';
import { BUST_OUTLINE, ICONS, TEAR_BOTTOM, TEAR_TOP } from '@/data/art';

function burst(points: number, outer: number, inner: number) {
  const out: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / points;
    out.push(`${(Math.sin(a) * r).toFixed(2)} ${(-Math.cos(a) * r).toFixed(2)}`);
  }
  return `M${out.join('L')}Z`;
}

export const Shapes: React.FC = () => (
  <span className="shapes" aria-hidden="true">
    <svg viewBox="-50 -50 100 100">
      <path d={burst(8, 49, 24)} />
    </svg>
    <svg viewBox="-50 -50 100 100">
      <path d="M0-50Q7-7 50 0Q7 7 0 50Q-7 7-50 0Q-7-7 0-50Z" />
    </svg>
    <svg viewBox="-50 -50 100 100">
      <circle cx="0" cy="-27" r="22" />
      <circle cx="0" cy="27" r="22" />
      <circle cx="-27" cy="0" r="22" />
      <circle cx="27" cy="0" r="22" />
      <rect x="-13" y="-13" width="26" height="26" />
    </svg>
  </span>
);

/** Design-tool selection box: red outline with eight handles. */
export const Selection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`selection ${className}`}>
    {children}
    {['tl', 'tc', 'tr', 'ml', 'mr', 'bl', 'bc', 'br'].map((h) => (
      <i key={h} className={`handle handle-${h}`} aria-hidden="true" />
    ))}
  </div>
);

export const SkillIcon: React.FC<{ name: string }> = ({ name }) => (
  <li className="skill-icon" title={name}>
    <svg viewBox="0 0 24 24" role="img" aria-label={name}>
      <path d={ICONS[name]} />
    </svg>
  </li>
);

/** Ragged clip path. `rise` lifts the top edge so a cut-out can stand out of the band. */
function tearClip(shift: number, rise?: number) {
  const top =
    rise === undefined
      ? TEAR_TOP.map(([x, y]) => `${x}% ${(y - shift).toFixed(1)}px`)
      : [`0% ${-rise}px`, `100% ${-rise}px`];
  const bottom = [...TEAR_BOTTOM].reverse().map(([x, y]) => `${x}% calc(100% - ${(y - shift).toFixed(1)}px)`);
  return `polygon(${[...top, ...bottom].join(',')})`;
}

export const TornBand: React.FC<{ children: React.ReactNode; cutout?: React.ReactNode; className?: string }> = ({
  children,
  cutout,
  className = ''
}) => (
  <section className={`band ${className}`}>
    <div className="band-fibre" style={{ clipPath: tearClip(5) }} />
    <div className="band-face" style={{ clipPath: tearClip(0) }}>
      {children}
    </div>
    {cutout && (
      <div className="band-cutout" style={{ clipPath: tearClip(0, 500) }}>
        {cutout}
      </div>
    )}
  </section>
);

export const Bust: React.FC = () => (
  <div className="bust">
    <svg viewBox="0 0 980 1060" aria-hidden="true">
      <path d={BUST_OUTLINE} />
    </svg>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/assets/sultan-bust.webp" alt="Sultan Abbas in profile, wearing a knit sweater and tie" width={980} height={1060} />
  </div>
);
