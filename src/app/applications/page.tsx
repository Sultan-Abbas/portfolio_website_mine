'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RAPIDLY_AI_URL } from '@/config/env';

interface AppSpec {
  id: string;
  name: string;
  category: string;
  status: string;
  statusType: 'accent' | 'neutral' | 'outline';
  tagline: string;
  description: string;
  highlights: string[];
  architectureNodes: { title: string; subtitle: string }[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const APPS: AppSpec[] = [
  {
    id: 'rapidlyai',
    name: 'RapidlyAI',
    category: 'Full-Stack SaaS Marketplace',
    status: 'Live in Production',
    statusType: 'accent',
    tagline: 'AI Microservices & Model Marketplace platform.',
    description: 'Full-stack SaaS application allowing users to discover, test, and deploy fine-tuned AI microservices. Features JWT user authentication, tier-based API subscription limits, real-time usage analytics, and Azure container deployment.',
    highlights: [
      'Sub-150ms API proxy routing with rate-limiting middleware',
      'Stripe subscription integration & automated billing webhooks',
      'Containerised API services hosted on Azure App Services & Docker',
      'Dark/light mode modernist UI built with Next.js and custom CSS'
    ],
    architectureNodes: [
      { title: 'Frontend Client', subtitle: 'React · Next.js · Modernist UI' },
      { title: 'API Gateway', subtitle: 'FastAPI Router · JWT Auth · Azure' },
      { title: 'Database Layer', subtitle: 'PostgreSQL · Redis Cache' },
      { title: 'AI Workers', subtitle: 'Docker Containers · Model Runners' }
    ],
    stack: ['React', 'Next.js', 'FastAPI', 'Python', 'PostgreSQL', 'Azure', 'Docker', 'Stripe'],
    liveUrl: RAPIDLY_AI_URL,
    githubUrl: 'https://github.com/Sultan-Abbas'
  },
  {
    id: 'farm-diagnostic',
    name: 'FARM Medical Diagnostic Suite',
    category: 'Healthcare & ML Web App',
    status: 'Production Stack',
    statusType: 'accent',
    tagline: '98.54% Accurate Heart Disease Risk Diagnostics Platform.',
    description: 'An end-to-end medical diagnostic web app built on the FARM stack (FastAPI, React, MongoDB). Deploys a tuned Random Forest classifier trained on clinical features, providing risk visualizations, confidence metrics, and patient export functions.',
    highlights: [
      '98.54% classification accuracy with 0 false negatives on critical risk',
      'Interactive risk factor slider for real-time inference predictions',
      'FARM architecture with MongoDB document store & FastAPI endpoints',
      'Docker container setup for local and cloud deployment'
    ],
    architectureNodes: [
      { title: 'React Frontend', subtitle: 'Interactive Clinical Dashboard' },
      { title: 'FastAPI Backend', subtitle: 'REST Endpoints · Input Validation' },
      { title: 'Scikit-Learn ML', subtitle: 'Random Forest Model Server' },
      { title: 'MongoDB Storage', subtitle: 'Patient Records & Predictions' }
    ],
    stack: ['FastAPI', 'React', 'MongoDB', 'Python', 'scikit-learn', 'Docker', 'Pandas'],
    githubUrl: 'https://github.com/Sultan-Abbas'
  },
  {
    id: 'weather-etl',
    name: 'WeatherETL Analytics Dashboard',
    category: 'Data Pipeline & Real-Time Analytics',
    status: 'Automated ETL',
    statusType: 'neutral',
    tagline: '1,000-City Automated Pipeline with Airflow & R² 0.996 Temperature Regression.',
    description: 'Automated ETL pipeline using Apache Airflow that scrapes and aggregates weather metrics across 1,000 cities worldwide. Features automated feature engineering, database persistence, and an interactive analytics web app.',
    highlights: [
      'Cron-scheduled Airflow DAG execution with zero failure recovery',
      'Feature engineering with sklearn ColumnTransformer and One-Hot encoding',
      'FastAPI serving regression model predictions with R² 0.996',
      'Interactive charting frontend showing historical temperature trends'
    ],
    architectureNodes: [
      { title: 'Airflow Ingestion', subtitle: 'Scheduled DAG Ingestion Engine' },
      { title: 'Data Processing', subtitle: 'Pandas · Feature Engineering' },
      { title: 'Database Store', subtitle: 'SQL & MongoDB Collections' },
      { title: 'Analytics UI', subtitle: 'React · Chart Visualizations' }
    ],
    stack: ['Apache Airflow', 'FastAPI', 'React', 'Python', 'SQL', 'MongoDB', 'scikit-learn'],
    githubUrl: 'https://github.com/Sultan-Abbas/ApacheAirflow-ETL'
  },
  {
    id: 'bookora-mobile',
    name: 'Bookora Mobile Reader',
    category: 'Cross-Platform React Native App',
    status: 'Mobile App',
    statusType: 'outline',
    tagline: 'AI-assisted book reader & interactive document scanner.',
    description: 'Cross-platform mobile application built with React Native. Integrates with the Bookora LangGraph RAG backend to let readers highlight passages, ask natural-language questions about complex texts, and get instant page citations.',
    highlights: [
      'Native fluid scrolling with offline sync capabilities',
      'Direct integration with Python LangGraph agent backend',
      'Custom typography control, dark mode themes, and bookmark manager'
    ],
    architectureNodes: [
      { title: 'React Native App', subtitle: 'iOS & Android Native Mobile' },
      { title: 'Client Cache', subtitle: 'AsyncStorage · Offline Documents' },
      { title: 'REST / WebSocket', subtitle: 'Streaming Response Handler' },
      { title: 'LangGraph Backend', subtitle: 'Agentic RAG Engine' }
    ],
    stack: ['React Native', 'TypeScript', 'FastAPI', 'LangGraph', 'Python'],
    githubUrl: 'https://github.com/Sultan-Abbas'
  }
];

export default function ApplicationsPage() {
  const [selectedAppIdx, setSelectedAppIdx] = useState<number>(0);
  const activeApp = APPS[selectedAppIdx];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '28px', flexWrap: 'wrap', padding: '34px 44px 24px' }}>
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, color: 'var(--color-accent-700)' }}>
            Full-Stack Software Engineering · Web &amp; Mobile
          </div>
          <h1 style={{ margin: '14px 0 0', fontSize: 'clamp(36px, 5vw, 52px)', letterSpacing: '-.025em', lineHeight: 0.95 }}>
            Production web apps,
            <br />
            built to scale.
          </h1>
        </div>
        <p style={{ maxWidth: '46ch', fontSize: '14px', opacity: 0.8, margin: 0, textWrap: 'pretty' }}>
          From SaaS marketplaces to real-time ML diagnostic dashboards and mobile clients. Built with React, Next.js, FastAPI, Docker, and scalable database backends.
        </p>
      </div>

      <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

      {/* Interactive System Inspector */}
      <div style={{ padding: '28px 44px 34px', background: 'var(--color-surface)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55 }}>
              Interactive System Inspector
            </div>
            <h2 style={{ fontSize: '22px', margin: '4px 0 0' }}>Explore Application Architectures</h2>
          </div>
          <span className={`tag ${activeApp.statusType === 'accent' ? 'tag-accent' : activeApp.statusType === 'outline' ? 'tag-outline' : 'tag-neutral'}`}>
            {activeApp.status}
          </span>
        </div>

        {/* Application Selector Tabs */}
        <div className="seg" style={{ width: '100%', display: 'flex', marginBottom: '24px', flexWrap: 'wrap' }}>
          {APPS.map((app, idx) => (
            <button
              key={app.id}
              type="button"
              className={`seg-opt ${selectedAppIdx === idx ? 'active' : ''}`}
              onClick={() => setSelectedAppIdx(idx)}
              style={{ flex: 1, justifyContent: 'center', padding: '10px 14px', fontWeight: 700 }}
            >
              {app.name}
            </button>
          ))}
        </div>

        {/* Selected App Detail & Architecture Flow */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeApp.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            style={{
              border: '2px solid var(--color-divider)',
              background: 'var(--color-bg)',
              padding: '28px',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1fr)',
              gap: '28px'
            }}
          >
            {/* Main Info */}
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, marginBottom: '6px' }}>
                {activeApp.category}
              </div>
              <h3 style={{ fontSize: '28px', margin: '0 0 10px' }}>{activeApp.name}</h3>
              <p style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-accent-700)', margin: '0 0 14px' }}>
                {activeApp.tagline}
              </p>
              <p style={{ fontSize: '14.5px', opacity: 0.85, lineHeight: 1.5, margin: '0 0 20px', textWrap: 'pretty' }}>
                {activeApp.description}
              </p>

              <div style={{ fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, marginBottom: '10px' }}>
                Key System Highlights
              </div>
              <ul style={{ margin: '0 0 24px', paddingLeft: '18px', fontSize: '13.5px', opacity: 0.85, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {activeApp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {activeApp.liveUrl && (
                  <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href={activeApp.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Visit Live Web App →
                  </motion.a>
                )}
                {activeApp.githubUrl && (
                  <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href={activeApp.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    GitHub Repository →
                  </motion.a>
                )}
              </div>
            </div>

            {/* System Architecture Flow Diagram */}
            <div style={{ borderLeft: '1px solid var(--color-divider)', paddingLeft: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, marginBottom: '18px' }}>
                  System Component Topology
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeApp.architectureNodes.map((node, i) => (
                    <React.Fragment key={node.title}>
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.3 }}
                        style={{
                          padding: '12px 14px',
                          border: '1px solid var(--color-divider)',
                          background: i === 0 ? 'var(--color-surface)' : 'var(--color-bg)',
                          borderLeft: i === 0 ? '4px solid var(--color-accent)' : '1px solid var(--color-divider)'
                        }}
                      >
                        <div style={{ fontSize: '13px', fontWeight: 800 }}>{node.title}</div>
                        <div style={{ fontSize: '11px', opacity: 0.6, marginTop: '2px' }}>{node.subtitle}</div>
                      </motion.div>
                      {i < activeApp.architectureNodes.length - 1 && (
                        <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--color-accent)', margin: '-4px 0', opacity: 0.7 }}>
                          ↓
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--color-divider)' }}>
                <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', opacity: 0.5, fontWeight: 800, marginBottom: '8px' }}>
                  Technology Stack
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {activeApp.stack.map((s) => (
                    <span key={s} className="tag tag-neutral" style={{ fontSize: '10px' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

      {/* Grid of All Software Applications */}
      <div style={{ padding: '34px 44px 46px' }}>
        <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55, marginBottom: '24px' }}>
          All Applications &amp; Repositories
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {APPS.map((app) => (
            <motion.div
              key={app.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              style={{
                border: '1px solid var(--color-divider)',
                padding: '24px',
                background: 'var(--color-bg)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5 }}>
                    {app.category}
                  </span>
                  <span className={`tag ${app.statusType === 'accent' ? 'tag-accent' : 'tag-neutral'}`} style={{ fontSize: '9px' }}>
                    {app.status}
                  </span>
                </div>
                <h3 style={{ fontSize: '22px', margin: '4px 0 8px' }}>{app.name}</h3>
                <p style={{ fontSize: '13.5px', opacity: 0.8, lineHeight: 1.45, margin: '0 0 16px', textWrap: 'pretty' }}>
                  {app.description}
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  {app.stack.slice(0, 5).map((tech) => (
                    <span key={tech} className="tag tag-neutral" style={{ fontSize: '10px' }}>
                      {tech}
                    </span>
                  ))}
                </div>
                {app.githubUrl && (
                  <a
                    href={app.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-block"
                    style={{ fontSize: '12px' }}
                  >
                    View Project Code →
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
