'use client';

import React, { useState } from 'react';
import { Selection } from '@/components/Art';
import { PageTitle } from '@/components/ProjectList';
import { PERSON } from '@/data/resume';

interface ModelItem {
  title: string;
  category: string;
  tris: string;
  body: string;
}

const MODELS: ModelItem[] = [
  {
    title: 'Sneaker',
    category: 'Hard surface',
    tris: '1.2M tris',
    body: 'Subdivision base mesh with PBR leather and rubber, three-point studio lighting and a cloth simulation on the laces. Rendered in Cycles; the turntable was cut in DaVinci Resolve.'
  },
  {
    title: 'Perfume bottle',
    category: 'Cosmetic',
    tris: '480K tris',
    body: 'Refractive glass with a dispersion shader, anodised aluminium cap and a studio HDRI. Built for a cosmetics client\'s launch stills.'
  },
  {
    title: 'Coupé exterior',
    category: 'Automotive',
    tris: '3.4M tris',
    body: 'Full exterior body panels with clean edge flow for reflections, automotive clearcoat shading and a driving-plate lighting rig.'
  },
  {
    title: 'Headphones',
    category: 'Tech, exploded view',
    tris: '760K tris',
    body: 'Assembly modelled part by part so the exploded view separates the driver, cup and headband along their own axes.'
  },
  {
    title: 'Drone frame',
    category: 'Hard surface',
    tris: '1.1M tris',
    body: 'Carbon-fibre weave via anisotropic shading, bolted joins modelled rather than baked, and an animated rotor turntable.'
  },
  {
    title: 'Lipstick set',
    category: 'Cosmetic',
    tris: '310K tris',
    body: 'Brushed metal casing and satin bullet, arranged as a three-product family with a soft gradient sweep light.'
  },
  {
    title: 'Watch',
    category: 'Product',
    tris: '890K tris',
    body: 'Sapphire crystal with layered refraction, machined case chamfers and a stitched leather strap under cloth simulation.'
  },
  {
    title: 'Speaker',
    category: 'Tech',
    tris: '640K tris',
    body: 'Perforated grille as real geometry, woven fabric wrap, and a turntable timed to the client\'s product reveal cut.'
  }
];

const SERVICES = [
  'Models and animation for automotive, tech, cosmetic and hard-surface products.',
  'Product animations, turntables and exploded views, delivered to tight deadlines.',
  'PBR texturing, UV mapping, lighting setups and cloth simulation for photoreal renders.',
  'The whole project, from the client brief to production-ready assets.'
];

const CUBE_FACES = ['front', 'back', 'left', 'right', 'top', 'bottom'];

export default function ThreeDPage() {
  const [selected, setSelected] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [rotation, setRotation] = useState(35);
  const model = MODELS[selected];

  return (
    <>
      <PageTitle title="3D">
        Freelance 3D generalist on Fiverr since January 2021, working in Blender for clients worldwide.
      </PageTitle>

      <section className="viewer wrap">
        <div>
          <Selection className="viewport">
            {/* Placeholder cube: swap in real renders or glTF models when they are available. */}
            <div
              className={wireframe ? 'cube is-wire' : 'cube'}
              style={{ transform: `rotateX(-24deg) rotateY(${rotation}deg)` }}
              aria-hidden="true"
            >
              {CUBE_FACES.map((f) => (
                <i key={f} className={`cube-${f}`} />
              ))}
            </div>
          </Selection>
          <div className="choices">
            <button type="button" onClick={() => setRotation((r) => r + 45)}>Rotate</button>
            <button type="button" aria-pressed={wireframe} onClick={() => setWireframe(!wireframe)}>Wireframe</button>
            <button type="button" onClick={() => setRotation(35)}>Reset view</button>
          </div>
        </div>
        <div>
          <div aria-live="polite">
            <h2>{model.title}</h2>
            <p className="project-kind">{model.category}, {model.tris}</p>
            <p>{model.body}</p>
          </div>
          <div className="choices model-list" role="group" aria-label="Choose a model">
            {MODELS.map((m, i) => (
              <button key={m.title} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {m.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="services wrap">
        <h2>What I do for clients</h2>
        <ul>
          {SERVICES.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <a className="btn" href={PERSON.instagram} target="_blank" rel="noopener noreferrer">See the renders on Instagram</a>
      </section>
    </>
  );
}
