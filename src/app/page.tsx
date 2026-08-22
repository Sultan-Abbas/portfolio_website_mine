'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { COURSERA_CERT_URL } from '@/config/env';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 1, 0.5, 1] as const }
  }
};

export default function HomePage() {
  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px' }}>
        <motion.div variants={itemVariants} style={{ padding: '64px 44px 40px' }}>
          <div style={{ fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, color: 'var(--color-accent-700)' }}>
            AI &amp; Software Engineer · 3D Generalist
          </div>
          <motion.h1
            variants={itemVariants}
            style={{ fontSize: 'clamp(48px,7vw,84px)', lineHeight: 0.92, letterSpacing: '-.03em', margin: '20px 0 0', maxWidth: '14ch' }}
          >
            Muhammad Sultan Abbas
          </motion.h1>
          <motion.p
            variants={itemVariants}
            style={{ margin: '24px 0 0', maxWidth: '54ch', fontSize: '17px', lineHeight: 1.55, textWrap: 'pretty' }}
          >
            I build agentic AI pipelines, RAG systems and the full-stack apps around them — and I model and animate in Blender when the day is done. Currently reading Software Engineering at COMSATS, Wah Campus.
          </motion.p>
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '12px', marginTop: '30px', flexWrap: 'wrap' }}>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link className="btn btn-primary" href="/3d" style={{ padding: '13px 22px', fontSize: '15px' }}>
                Explore the 3D work →
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link className="btn btn-secondary" href="/agenticai" style={{ padding: '13px 22px', fontSize: '15px' }}>
                Talk to my agents
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.figure variants={itemVariants} style={{ borderLeft: '1px solid var(--color-divider)', display: 'flex', flexDirection: 'column', margin: 0 }}>
          <div className="grayscale" style={{ flex: 1, overflow: 'hidden', minHeight: '340px', position: 'relative' }}>
            <motion.img
              initial={{ scale: 1.05, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              src="/assets/portrait.png"
              alt="Muhammad Sultan Abbas"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%' }}
            />
          </div>
          <figcaption style={{ margin: 0, padding: '10px 16px', borderTop: '1px solid var(--color-divider)', fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5 }}>
            Islamabad, Pakistan
          </figcaption>
        </motion.figure>
      </div>

      <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

      <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        <div style={{ padding: '24px 26px' }}>
          <div style={{ fontSize: '42px', fontWeight: 800, lineHeight: 1 }}>3+</div>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55, marginTop: '6px' }}>
            Years shipping
          </div>
        </div>
        <div style={{ padding: '24px 26px', borderLeft: '1px solid var(--color-divider)' }}>
          <div style={{ fontSize: '42px', fontWeight: 800, lineHeight: 1 }}>11</div>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55, marginTop: '6px' }}>
            Projects
          </div>
        </div>
        <div style={{ padding: '24px 26px', borderLeft: '1px solid var(--color-divider)' }}>
          <div style={{ fontSize: '42px', fontWeight: 800, lineHeight: 1 }}>98.5%</div>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55, marginTop: '6px' }}>
            Best model accuracy
          </div>
        </div>
        <div style={{ padding: '24px 26px', borderLeft: '1px solid var(--color-divider)' }}>
          <div style={{ fontSize: '42px', fontWeight: 800, lineHeight: 1 }}>IBM</div>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55, marginTop: '6px' }}>
            RAG &amp; Agentic AI cert.
          </div>
        </div>
      </motion.div>

      <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

      <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        <div style={{ padding: '36px 44px 44px' }}>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55 }}>
            Where I am
          </div>
          <h3 style={{ margin: '14px 0 10px', fontSize: '23px' }}>COMSATS University, Wah Campus</h3>
          <p style={{ fontSize: '14px', opacity: 0.8, margin: 0 }}>
            BS Software Engineering, expected Sept 2028. Active member of the ACM Society. Sophomore coursework, with the rest of my time going into AI/ML projects I pick myself.
          </p>
          <div style={{ height: '1px', background: 'var(--color-divider)', margin: '26px 0' }}></div>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55 }}>
            Certification
          </div>
          <h3 style={{ margin: '14px 0 10px', fontSize: '23px' }}>IBM RAG and Agentic AI</h3>
          <p style={{ fontSize: '14px', opacity: 0.8, margin: '0 0 12px' }}>
            Professional Certificate, ten courses, Aug 2026 — prompt design, function calling, LangChain orchestration, and multi-agent architectures with CrewAI and LangGraph.
          </p>
          <a
            href={COURSERA_CERT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
            style={{ paddingLeft: 0 }}
          >
            Verify the certificate →
          </a>
        </div>
        <div style={{ padding: '36px 44px 44px', borderLeft: '1px solid var(--color-divider)' }}>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55, marginBottom: '14px' }}>
            What I work with
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '88px minmax(0,1fr)', gap: '14px', padding: '12px 0', borderTop: '1px solid var(--color-divider)' }}>
            <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, paddingTop: '3px' }}>AI/ML</span>
            <span style={{ fontSize: '13.5px' }}>LangChain · LangGraph · RAG &amp; Agentic RAG · ANNs, CNNs, RNNs · NLP · Vector DBs · LLM evaluation · MCP</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '88px minmax(0,1fr)', gap: '14px', padding: '12px 0', borderTop: '1px solid var(--color-divider)' }}>
            <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, paddingTop: '3px' }}>Backend</span>
            <span style={{ fontSize: '13.5px' }}>Python · FastAPI · REST APIs · Docker · Apache Airflow · Git</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '88px minmax(0,1fr)', gap: '14px', padding: '12px 0', borderTop: '1px solid var(--color-divider)' }}>
            <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, paddingTop: '3px' }}>Data</span>
            <span style={{ fontSize: '13.5px' }}>TensorFlow/Keras · Pandas · NumPy · NLTK · spaCy · Tavily · SQL · MongoDB</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '88px minmax(0,1fr)', gap: '14px', padding: '12px 0', borderTop: '1px solid var(--color-divider)' }}>
            <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, paddingTop: '3px' }}>Frontend</span>
            <span style={{ fontSize: '13.5px' }}>React · TypeScript · React Native</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '88px minmax(0,1fr)', gap: '14px', padding: '12px 0', borderTop: '1px solid var(--color-divider)' }}>
            <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, paddingTop: '3px' }}>3D</span>
            <span style={{ fontSize: '13.5px' }}>Blender — modeling, animation, PBR texturing, lighting, cloth sim · DaVinci Resolve</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '88px minmax(0,1fr)', gap: '14px', padding: '12px 0', borderTop: '1px solid var(--color-divider)', borderBottom: '1px solid var(--color-divider)' }}>
            <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, paddingTop: '3px' }}>Other</span>
            <span style={{ fontSize: '13.5px' }}>Java · JavaFX · OOP design · FARM stack · Azure</span>
          </div>
        </div>
      </motion.div>

      <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

      <motion.div variants={itemVariants} style={{ padding: '34px 44px 46px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '6px' }}>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55 }}>
            Selected work
          </div>
          <Link href="/applications" style={{ fontSize: '12px', fontWeight: 800, textDecoration: 'none' }}>
            All projects →
          </Link>
        </div>

        {[
          { num: '01', title: 'RapidlyAI', desc: 'full-stack AI marketplace, live in production', stack: 'React · FastAPI · Azure', href: '/applications' },
          { num: '02', title: 'Bookora', desc: 'multimodal RAG chatbot behind a React Native book app', stack: 'LangGraph · Vector DB', href: '/agenticai' },
          { num: '03', title: 'Heart Disease Detection', desc: '98.54% accuracy, deployed on the FARM stack', stack: 'scikit-learn · Docker', href: '/ml' },
          { num: '04', title: 'Blender product work', desc: 'automotive, cosmetic and hard-surface renders for clients', stack: 'Blender · Cycles', href: '/3d' }
        ].map((item, index, arr) => (
          <motion.div key={item.num} whileHover={{ x: 6 }} transition={{ duration: 0.2 }}>
            <Link
              href={item.href}
              style={{
                display: 'grid',
                gridTemplateColumns: '44px minmax(0,1fr) 210px 20px',
                gap: '16px',
                alignItems: 'baseline',
                padding: '20px 0',
                borderTop: '1px solid var(--color-divider)',
                borderBottom: index === arr.length - 1 ? '1px solid var(--color-divider)' : 'none',
                color: 'inherit',
                textDecoration: 'none'
              }}
            >
              <span style={{ fontSize: '10px', letterSpacing: '.14em', fontWeight: 800, opacity: 0.4 }}>{item.num}</span>
              <span>
                <span style={{ fontSize: '21px', fontWeight: 800 }}>{item.title}</span>
                <span style={{ fontSize: '13px', opacity: 0.7 }}> — {item.desc}</span>
              </span>
              <span style={{ fontSize: '10px', letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, textAlign: 'right' }}>
                {item.stack}
              </span>
              <span style={{ color: 'var(--color-accent)', fontWeight: 800, textAlign: 'right' }}>→</span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
