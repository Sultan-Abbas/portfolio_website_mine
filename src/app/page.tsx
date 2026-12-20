import React from 'react';
import Link from 'next/link';
import { Bust, Selection, Shapes, SkillIcon, TornBand } from '@/components/Art';
import { ICONS } from '@/data/art';
import { APPLICATIONS, CERTIFICATE, EXPERIENCE, PERSON, SKILLS } from '@/data/resume';

const WORK = [
  { title: 'Rapidly.ai', note: 'AI agent marketplace', href: '/applications#rapidly', face: 'red', big: '', logo: 'rapidly' },
  { title: 'MajlisLink', note: 'Milestone payments for B2B services', href: '/applications#majlislink', face: 'paper', big: '', logo: 'majlislink' },
  { title: 'Taskit', note: 'Agentic planner, works offline', href: '/applications#taskit', face: 'black', big: '', logo: 'taskit' },
  { title: 'Bookora', note: 'Chatbot that reads your books', href: '/agenticai#bookora', face: 'grey', big: 'Ask the book' },
  { title: 'Heart Disease Detection', note: 'Random Forest, deployed', href: '/ml#heart', face: 'black', big: '98.54%' },
  { title: 'Weather Pipeline', note: 'Temperature model with Airflow ETL', href: '/ml#weather', face: 'red', big: 'R² 0.996' }
].map((w) => ({ ...w, logo: APPLICATIONS.find((p) => p.id === w.logo)?.logo }));

export default function HomePage() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-mark">
          <div className="hero-labels">
            <span>AI &amp; Software Engineer / 3D Artist</span>
            <span>2026</span>
          </div>
          <h1 aria-label="Portfolio">
            <span aria-hidden="true">Portf</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/sultan-stencil.webp" alt="" width={490} height={473} />
            <span aria-hidden="true">lio</span>
          </h1>
          <svg className="hero-arrow" viewBox="0 0 60 90" aria-hidden="true">
            <path pathLength={1} d="M50 84C22 84 12 62 20 8" />
            <path pathLength={1} d="M8 24L20 6L33 20" />
          </svg>
        </div>
        <Shapes />
        <div className="hero-actions">
          <a className="btn" href="#work">See my work</a>
          <a className="btn btn-outline" href="#contact">Contact me</a>
        </div>
      </section>

      <section className="intro wrap">
        <Selection className="intro-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/sultan-standing.webp" alt="Sultan Abbas standing, looking to the side" width={473} height={1500} />
        </Selection>

        <div className="intro-text">
          <h2 className="display">Hello</h2>
          <p><strong>Hi, I&apos;m {PERSON.name}.</strong></p>
          <p>
            I build AI agents and the full-stack apps around them: LangGraph workflows, RAG systems, deployed models and
            mobile marketplaces. I care about AI that is technically rigorous and useful in practice.
          </p>
          <p>
            I&apos;ve been doing this hands-on for more than three years. Alongside it I work as a freelance 3D artist in
            Blender, for automotive, tech and cosmetic clients.
          </p>
          <a className="btn" href={PERSON.cv} download>Download CV</a>

          <h2>Education</h2>
          <p><strong>Bachelor of Software Engineering</strong></p>
          <p>COMSATS University, Wah Campus | Expected Sept 2028</p>
          <p>Active member of the ACM Society</p>
        </div>

        <div className="intro-side">
          <div>
            <h2>Skills</h2>
            <ul className="skill-icons">
              {Object.keys(ICONS).map((name) => (
                <SkillIcon key={name} name={name} />
              ))}
            </ul>
          </div>
          <div>
            <h2>Experience</h2>
            {EXPERIENCE.map((job) => (
              <div key={job.company} className="job">
                <h3>{job.dates}</h3>
                <p><strong>{job.role}</strong></p>
                <p>{job.company}</p>
                <p className="muted">{job.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TornBand className="band-name" cutout={<Bust />}>
        <div className="marquee" aria-hidden="true">
          {[0, 1].map((i) => (
            <div key={i}>
              <span>Sultan Abbas</span>
              <Shapes />
              <span>Sultan Abbas</span>
              <Shapes />
            </div>
          ))}
        </div>
      </TornBand>

      <section id="work" className="work wrap">
        <h2 className="display">The work</h2>
        <div className="polaroids">
          {WORK.map((w) => (
            <Link key={w.title} href={w.href} className="polaroid">
              <span className={`polaroid-face face-${w.face}`}>
                {w.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="polaroid-logo" src={w.logo.src} alt="" width={w.logo.width} height={w.logo.height} loading="lazy" />
                ) : (
                  <span>{w.big}</span>
                )}
              </span>
              <strong>{w.title}</strong>
              <span className="polaroid-note">{w.note}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="toolbox wrap">
        <div>
          <h2>Toolbox</h2>
          <dl>
            {SKILLS.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2>Certified</h2>
          <p><strong>{CERTIFICATE.title}</strong></p>
          <p>{CERTIFICATE.meta}</p>
          <p>{CERTIFICATE.body}</p>
          <a className="btn" href={CERTIFICATE.href} target="_blank" rel="noopener noreferrer">Verify the certificate</a>
          <h2>Languages</h2>
          <p>English, proficient. Urdu, native.</p>
        </div>
      </section>
    </>
  );
}
