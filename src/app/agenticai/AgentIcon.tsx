import React from 'react';

export type AgentId = 'rapidly' | 'taskit' | 'bookora' | 'research' | 'email';

const RED = '#ff1f24';
const INK = '#161616';
const PAPER = '#fafafa';

const Eyes: React.FC<{ left: number; right: number; y: number }> = ({ left, right, y }) => (
  <g className="agent-eyes">
    {[left, right].map((x) => (
      <g key={x}>
        <circle cx={x} cy={y} r="10" fill="#fff" />
        <circle cx={x + 2} cy={y + 1} r="5.5" fill={INK} />
        <circle cx={x + 4} cy={y - 1.5} r="1.8" fill="#fff" />
      </g>
    ))}
  </g>
);

const Smile: React.FC<{ d: string; color: string }> = ({ d, color }) => (
  <path d={d} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
);

/** Body shapes get a thick paper edge, like the cut-out stickers elsewhere on the site. */
const Cut: React.FC<{ d: string; fill: string }> = ({ d, fill }) => (
  <path d={d} fill={fill} stroke={PAPER} strokeWidth="9" strokeLinejoin="round" paintOrder="stroke" />
);

const ICONS: Record<AgentId, React.ReactNode> = {
  // A chat bubble with a headset
  rapidly: (
    <>
      <Cut d="M18 26 L102 18 L106 82 L62 86 L40 106 L41 87 L14 88 Z" fill={RED} />
      <path d="M8 46h11v22H8zM101 43h11v22h-11z" fill={INK} stroke={PAPER} strokeWidth="3" />
      <Eyes left={43} right={76} y={49} />
      <Smile d="M49 68 Q60 77 71 67" color={INK} />
    </>
  ),
  // A calendar page whose smile is a tick
  taskit: (
    <>
      <Cut d="M16 24 L103 19 L107 100 L20 105 Z" fill={INK} />
      <path d="M16 24 L103 19 L104 37 L17 42 Z" fill={RED} />
      <path d="M36 12v18M83 9v18" stroke={PAPER} strokeWidth="7" strokeLinecap="round" />
      <Eyes left={43} right={78} y={59} />
      <Smile d="M46 80 L58 91 L79 74" color={PAPER} />
    </>
  ),
  // An open book
  bookora: (
    <>
      <Cut d="M8 30 L50 24 L60 32 L70 24 L112 30 L108 98 L70 92 L60 100 L50 92 L12 98 Z" fill={RED} />
      <path d="M60 32V45M60 84V99" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M82 25 L94 27 L93 46 L87 41 L81 45 Z" fill={INK} />
      <Eyes left={40} right={78} y={58} />
      <Smile d="M50 75 Q60 84 70 75" color={INK} />
    </>
  ),
  // A magnifying glass, looking hard
  research: (
    <>
      <Cut d="M78 72 L112 104 L102 114 L68 82 Z" fill={RED} />
      <Cut d="M50 8 L76 16 L92 38 L90 64 L72 84 L46 90 L22 80 L8 56 L12 30 L28 14 Z" fill={INK} />
      <Eyes left={36} right={67} y={46} />
      <path d="M25 31 L43 27M60 26 L78 32" stroke={PAPER} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="52" cy="68" r="5" fill={PAPER} />
    </>
  ),
  // An envelope with its flap open and a letter inside
  email: (
    <>
      <Cut d="M10 46 L60 12 L110 44 L106 102 L14 104 Z" fill={INK} />
      <path d="M26 26 L92 23 L94 72 L28 74 Z" fill={PAPER} />
      <path d="M12 52 L60 80 L108 50 L106 102 L14 104 Z" fill={RED} />
      <g stroke={INK} strokeWidth="2.5">
        <circle cx="46" cy="45" r="10" fill="#fff" />
        <circle cx="75" cy="44" r="10" fill="#fff" />
      </g>
      <Eyes left={46} right={75} y={45} />
      <Smile d="M53 60 Q60 66 68 59" color={INK} />
    </>
  )
};

export const AgentIcon: React.FC<{ id: AgentId }> = ({ id }) => (
  <svg className="agent-icon" viewBox="0 0 120 120" aria-hidden="true">
    {ICONS[id]}
  </svg>
);
