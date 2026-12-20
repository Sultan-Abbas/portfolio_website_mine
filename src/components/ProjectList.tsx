import React from 'react';
import type { Project } from '@/data/resume';

export const ProjectList: React.FC<{ projects: Project[]; icon?: (id: string) => React.ReactNode }> = ({ projects, icon }) => (
  <div className="projects">
    {projects.map((p) => (
      <article key={p.id} id={p.id} className="project">
        <header>
          {icon?.(p.id)}
          {p.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={`project-logo logo-${p.id}`} src={p.logo.src} alt={`${p.title} logo`} width={p.logo.width} height={p.logo.height} />
          )}
          <h2>{p.title}</h2>
          <p className="project-kind">{p.kind}</p>
          {p.when && <p className="muted">{p.when}</p>}
          {p.facts.length > 0 && (
            <dl className="facts">
              {p.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>
        <div className="project-body">
          <p className="lead">{p.summary}</p>
          {p.points.length > 0 && (
            <ul>
              {p.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
          <p className="muted">{p.stack.join(', ')}</p>
          {p.link && (
            <a className="btn" href={p.link.href} {...(p.link.href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
              {p.link.label}
            </a>
          )}
        </div>
        {p.screens && (
          <ul className="screens">
            {p.screens.map((s) => (
              <li key={s.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} width={375} height={812} loading="lazy" />
                <span>{s.caption}</span>
              </li>
            ))}
          </ul>
        )}
      </article>
    ))}
  </div>
);

export const PageTitle: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <header className="page-title wrap">
    <h1>{title}</h1>
    <p>{children}</p>
  </header>
);
