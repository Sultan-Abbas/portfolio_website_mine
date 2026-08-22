'use client';

import React, { useState } from 'react';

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
    category: 'Tech · exploded',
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

const HANDLERS = ['Elastic', 'Damped orbit', 'Turntable', 'Exploded'];

export default function ThreeDPage() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [handlerIdx, setHandlerIdx] = useState<number>(0);
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [rotationDegree, setRotationDegree] = useState<number>(45);

  const activeModel = MODELS[selectedIdx];

  const segStyle = (i: number): React.CSSProperties => {
    const isActive = handlerIdx === i;
    return {
      background: isActive ? 'var(--color-accent)' : 'transparent',
      color: isActive ? 'var(--footer-ink)' : 'var(--color-text)',
      border: 0,
      borderLeft: i === 0 ? 0 : '1px solid var(--color-divider)',
      font: 'inherit',
      fontSize: '13px',
      padding: '7px 12px',
      cursor: 'pointer'
    };
  };

  const handleReset = () => {
    setRotationDegree(45);
  };

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap', padding: 'clamp(24px, 4.5vw, 34px) var(--page-pad-x) 24px' }}>
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, color: 'var(--color-accent-700)' }}>
            3D Generalist · Blender · Fiverr since 2021
          </div>
          <h1 style={{ margin: '14px 0 0', fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-.025em', lineHeight: 0.95 }}>
            Eight models,
            <br />
            one viewport.
          </h1>
        </div>
        <p style={{ maxWidth: '44ch', fontSize: '14px', opacity: 0.78, margin: 0, textWrap: 'pretty' }}>
          Drag to orbit, scroll to zoom. Every model loads with its own handler — elastic damping, turntable, or an exploded view for the assemblies. Automotive, cosmetic, tech and hard-surface work for clients worldwide.
        </p>
      </div>

      <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

      <div className="three-d-split">
        <div>
          <div
            style={{
              height: 'clamp(300px, 48vh, 480px)',
              background: 'var(--color-surface)',
              position: 'relative',
              display: 'grid',
              placeItems: 'center',
              backgroundImage: 'linear-gradient(color-mix(in srgb, var(--color-text) 7%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--color-text) 7%, transparent) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
              overflow: 'hidden'
            }}
          >
            <div style={{ textAlign: 'center', userSelect: 'none', padding: '20px' }}>
              <div
                style={{
                  width: 'clamp(130px, 20vw, 168px)',
                  height: 'clamp(130px, 20vw, 168px)',
                  border: wireframe ? '2px dashed var(--color-accent)' : '2px solid var(--color-divider)',
                  margin: '0 auto',
                  display: 'grid',
                  placeItems: 'center',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  transform: handlerIdx === 2 ? 'rotate(10deg)' : undefined
                }}
              >
                <div
                  style={{
                    width: 'clamp(70px, 12vw, 96px)',
                    height: 'clamp(70px, 12vw, 96px)',
                    border: '1px solid var(--color-divider)',
                    transform: `rotate(${rotationDegree}deg)`,
                    transition: 'transform 0.4s ease',
                    background: wireframe ? 'transparent' : 'color-mix(in srgb, var(--color-accent) 8%, transparent)'
                  }}
                ></div>
                <span style={{ position: 'absolute', fontSize: '10px', letterSpacing: '.14em', fontWeight: 800, opacity: 0.5 }}>
                  glTF · {activeModel.title}
                </span>
              </div>
              <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.42, marginTop: '16px' }}>
                three.js canvas viewport {wireframe ? '· wireframe mode' : '· solid shading'}
              </div>
            </div>

            <div style={{ position: 'absolute', left: '16px', top: '16px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <span className="tag tag-outline">{HANDLERS[handlerIdx]}</span>
              <span className="tag tag-neutral">{activeModel.tris}</span>
            </div>

            <div style={{ position: 'absolute', right: '16px', top: '16px', fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.45 }}>
              {String(selectedIdx + 1).padStart(2, '0')} / 08
            </div>

            <div style={{ position: 'absolute', right: '16px', bottom: '16px', display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-icon btn-secondary"
                style={{ background: 'var(--color-bg)' }}
                aria-label="Reset view"
                onClick={handleReset}
                title="Reset view"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 3-6.7" />
                  <path d="M3 4v5h5" />
                </svg>
              </button>
              <button
                type="button"
                className="btn btn-icon btn-secondary"
                style={{ background: 'var(--color-bg)' }}
                aria-label="Rotate"
                onClick={() => setRotationDegree((r) => r + 45)}
                title="Rotate 45°"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
                </svg>
              </button>
              <button
                type="button"
                className="btn btn-icon btn-secondary"
                style={{ background: 'var(--color-bg)' }}
                aria-label="Wireframe toggle"
                onClick={() => setWireframe(!wireframe)}
                title="Toggle Shading"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" />
                </svg>
              </button>
            </div>
          </div>

          <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px var(--page-pad-x)', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5 }}>
              Handler
            </span>
            <div className="seg" style={{ flexWrap: 'wrap' }}>
              {HANDLERS.map((h, i) => (
                <button
                  key={h}
                  type="button"
                  className="seg-opt"
                  onClick={() => setHandlerIdx(i)}
                  style={segStyle(i)}
                >
                  {h}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setWireframe(!wireframe)}
              style={{ marginLeft: 'auto' }}
            >
              {wireframe ? 'Solid shading' : 'Wireframe'}
            </button>
          </div>

          <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

          <div style={{ padding: 'clamp(18px, 3.5vw, 24px) var(--page-pad-x) 30px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0, fontSize: 'clamp(20px, 3vw, 24px)' }}>{activeModel.title}</h3>
              <span className="tag tag-accent">{activeModel.category}</span>
            </div>
            <p style={{ fontSize: '14px', opacity: 0.8, margin: '10px 0 0', maxWidth: '74ch', textWrap: 'pretty' }}>
              {activeModel.body}
            </p>
          </div>
        </div>

        <div className="three-d-sidebar">
          <div style={{ padding: '13px 18px', borderBottom: '1px solid var(--color-divider)', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5 }}>
              Contact sheet
            </span>
            <span style={{ fontSize: '10px', letterSpacing: '.14em', fontWeight: 800, opacity: 0.4 }}>
              08
            </span>
          </div>

          <div className="contact-sheet-items">
            {MODELS.map((m, i) => {
              const isSelected = i === selectedIdx;
              return (
                <button
                  key={m.title}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  style={{
                    background: isSelected ? 'var(--color-accent)' : 'var(--color-surface)',
                    color: isSelected ? 'var(--footer-ink)' : 'var(--color-text)',
                    aspectRatio: '1',
                    border: 0,
                    padding: 'clamp(8px, 2vw, 12px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    alignItems: 'stretch',
                    cursor: 'pointer',
                    font: 'inherit'
                  }}
                >
                  <span style={{ fontSize: '10px', letterSpacing: '.14em', fontWeight: 800, opacity: 0.75, display: 'block', textAlign: 'left' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span style={{ fontWeight: 800, fontSize: 'clamp(11px, 1.8vw, 12px)', display: 'block', textAlign: 'left', lineHeight: 1.2 }}>
                    {m.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div style={{ padding: '16px 18px', borderTop: '1px solid var(--color-divider)' }}>
            <a
              className="btn btn-primary btn-block"
              href="https://www.instagram.com/sultan.3dart/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram · sultan.3dart →
            </a>
            <p style={{ fontSize: '12px', opacity: 0.65, margin: '14px 0 0' }}>
              Product animations, turntables and exploded-view visualisations delivered on deadline, with PBR texturing, UV mapping, studio lighting and cloth simulation.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
