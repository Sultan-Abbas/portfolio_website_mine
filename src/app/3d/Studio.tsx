'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Selection } from '@/components/Art';
import type { DemoId, Stage } from './stage';

type Control =
  | { type: 'slider'; label: string; start: number }
  | { type: 'toggle'; on: string; off: string; start: number }
  | { type: 'action'; label: string; start: number };

const DEMOS: { id: DemoId; name: string; sector: string; body: string; control: Control }[] = [
  {
    id: 'turntable',
    name: 'Turntables',
    sector: 'Automotive',
    body: 'A slow, even spin, so a client can judge every side of the product.',
    control: { type: 'toggle', on: 'Pause', off: 'Spin', start: 1 }
  },
  {
    id: 'exploded',
    name: 'Exploded views',
    sector: 'Tech',
    body: 'Each part slides out along its own axis to show how the product fits together.',
    control: { type: 'slider', label: 'Pull it apart', start: 0.55 }
  },
  {
    id: 'light',
    name: 'Texture and light',
    sector: 'Cosmetic',
    body: 'PBR materials and a planned light setup are what make a render look real.',
    control: { type: 'slider', label: 'Move the light', start: 0.65 }
  },
  {
    id: 'modeling',
    name: 'Modeling',
    sector: 'Hard surface',
    body: 'Everything starts with the mesh. Look underneath to see the geometry.',
    control: { type: 'toggle', on: 'Show solid', off: 'Show wireframe', start: 0 }
  },
  {
    id: 'cloth',
    name: 'Cloth simulation',
    sector: 'Fabric',
    body: 'The fabric falls and folds by itself, calculated live as you watch.',
    control: { type: 'action', label: 'Drop it again', start: 0 }
  }
];

export const Studio: React.FC = () => {
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const [active, setActive] = useState(0);
  const [value, setValue] = useState(DEMOS[0].control.start);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const demo = DEMOS[active];
  const { control } = demo;

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    import('./stage')
      .then(({ createStage }) => {
        if (cancelled || !host.current) return;
        stage.current = createStage(host.current, reduced);
        const start = reduced ? 0 : DEMOS[0].control.start;
        stage.current.show(DEMOS[0].id);
        stage.current.set(start);
        setValue(start);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('failed');
      });
    return () => {
      cancelled = true;
      stage.current?.dispose();
      stage.current = null;
    };
  }, []);

  const change = (next: number) => {
    setValue(next);
    stage.current?.set(next);
  };

  const choose = (i: number) => {
    setActive(i);
    setValue(DEMOS[i].control.start);
    stage.current?.show(DEMOS[i].id);
    if (DEMOS[i].control.type !== 'action') stage.current?.set(DEMOS[i].control.start);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    stage.current?.turn(e.key === 'ArrowLeft' ? -0.2 : 0.2);
  };

  return (
    <div className="studio wrap">
      <div className="studio-list" role="group" aria-label="Choose a service">
        {DEMOS.map((d, i) => (
          <button key={d.id} type="button" aria-pressed={i === active} onClick={() => choose(i)}>
            {d.name}
          </button>
        ))}
      </div>

      <Selection className="studio-view">
        <div
          ref={host}
          className="studio-canvas"
          role="img"
          tabIndex={0}
          aria-label={`${demo.name} demo. Drag, or use the left and right arrow keys, to turn it.`}
          onKeyDown={onKeyDown}
        />
        {status === 'failed' && (
          <p className="studio-failed">Your browser could not start the 3D view. The finished renders are on Instagram, linked below.</p>
        )}
      </Selection>

      <div className="studio-info">
        <div aria-live="polite">
          <p className="project-kind">{demo.sector}</p>
          <p>{demo.body}</p>
        </div>
        {status === 'ready' && (
          <div className="studio-control">
            {control.type === 'slider' ? (
              <label>
                {control.label}
                <input type="range" min={0} max={1} step={0.01} value={value} onChange={(e) => change(Number(e.target.value))} />
              </label>
            ) : (
              <button type="button" className="btn" onClick={() => change(control.type === 'toggle' ? 1 - value : value + 1)}>
                {control.type === 'action' ? control.label : value === 1 ? control.on : control.off}
              </button>
            )}
            <span>Drag the model to turn it</span>
          </div>
        )}
      </div>
    </div>
  );
};
