import React from 'react';
import { Shapes, TornBand } from '@/components/Art';
import { PageTitle } from '@/components/ProjectList';
import { PERSON } from '@/data/resume';
import { Studio } from './Studio';

export const metadata = { title: '3D | Sultan Abbas' };

const STEPS = [
  { title: 'Brief', body: 'I turn your creative brief into a clear plan for the shots.' },
  { title: 'Model', body: 'The product is built in Blender and UV mapped, ready for texture.' },
  { title: 'Light', body: 'PBR materials, lighting and any cloth simulation go in.' },
  { title: 'Deliver', body: 'You get renders, turntables or animation, ready for production.' }
];

export default function ThreeDPage() {
  return (
    <>
      <PageTitle title="3D">
        Freelance 3D generalist on Fiverr since January 2021, working in Blender for automotive, tech, cosmetic and
        hard-surface clients worldwide.
      </PageTitle>

      <TornBand className="band-studio">
        <Studio />
      </TornBand>
      <p className="studio-note wrap">
        These are simple demo models that run live in your browser. My finished client work is on Instagram.
      </p>

      <section className="steps wrap">
        <h2>From brief to final render</h2>
        <ol>
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <a className="insta" href={PERSON.instagram} target="_blank" rel="noopener noreferrer">
        <span className="wrap">
          <strong>See the renders</strong>
          <span>@sultan.3dart on Instagram</span>
          <Shapes />
        </span>
      </a>
    </>
  );
}
