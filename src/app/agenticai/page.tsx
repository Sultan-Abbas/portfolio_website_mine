'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { COURSERA_CERT_URL } from '@/config/env';

interface ScenarioStep {
  label: string;
  detail: string;
  type: 'input' | 'reasoning' | 'tool' | 'eval' | 'output';
}

interface Scenario {
  id: string;
  name: string;
  description: string;
  steps: ScenarioStep[];
  tokens: number;
  latency: string;
  evalScore: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'bookora',
    name: 'Bookora Multimodal RAG Query',
    description: 'User queries a 500-page book scan on mobile; agent performs vector search, page OCR chunk retrieval, and generates a structured summary with citations.',
    tokens: 1420,
    latency: '640ms',
    evalScore: '98.2%',
    steps: [
      { label: '01. Query Input', detail: 'Received user prompt: "Summarize Chapter 4 key points on quantum decoherence with page citations."', type: 'input' },
      { label: '02. Intent & Embedding', detail: 'Generated 1536-dim vector embedding via OpenAI text-embedding-3; queried ChromaDB top-k (k=5).', type: 'reasoning' },
      { label: '03. Hybrid Vector & OCR Search', detail: 'Retrieved chunks from pages 112, 114, 118 with RRF (Reciprocal Rank Fusion) score > 0.89.', type: 'tool' },
      { label: '04. LLM-as-a-Judge Quality Check', detail: 'Evaluated response accuracy, context relevance (1.00), and citation validity (0.98).', type: 'eval' },
      { label: '05. Final Response Output', detail: 'Returned formatted markdown summary with exact page offsets to React Native client.', type: 'output' }
    ]
  },
  {
    id: 'research',
    name: 'Deep Research Agent (LangGraph + Tavily)',
    description: 'Multi-agent self-correcting research engine that performs Tavily web searches, drafts sections, and runs 3-pass self-reflection evaluation.',
    tokens: 3840,
    latency: '1.42s',
    evalScore: '99.1%',
    steps: [
      { label: '01. Topic Decomposition', detail: 'Broke down request into 3 research hypotheses and dynamic search query planner.', type: 'input' },
      { label: '02. Web Search Tooling', detail: 'Executed 4 parallel Tavily API queries across technical docs and arXiv papers.', type: 'tool' },
      { label: '03. Multi-Agent Synthesis', detail: 'Drafting Agent compiled preliminary report; Critic Agent flagged 1 missing metric.', type: 'reasoning' },
      { label: '04. Self-Correction Loop', detail: 'Executed targeted follow-up query to resolve missing benchmark numbers.', type: 'eval' },
      { label: '05. Structured Synthesis', detail: 'Final report compiled with verified bib references, ready for export.', type: 'output' }
    ]
  },
  {
    id: 'fastmcp',
    name: 'FastMCP Security & Code Review Server',
    description: 'Model Context Protocol (MCP) server evaluating incoming PR diffs using AST parsing and OWASP vulnerability pattern detection.',
    tokens: 920,
    latency: '180ms',
    evalScore: '100%',
    steps: [
      { label: '01. PR Hook Event', detail: 'GitHub Action dispatched diff payload to FastMCP daemon endpoint.', type: 'input' },
      { label: '02. AST Syntax Tree Parse', detail: 'Python `ast` module scanned 14 modified functions for unchecked SQL queries and unsafe exec().', type: 'tool' },
      { label: '03. Agent Reasoning', detail: 'Detected un-sanitized parameter insertion on line 42 in `auth_service.py`.', type: 'reasoning' },
      { label: '04. Fix Recommendation Engine', detail: 'Generated parameterized SQL replacement pattern with unit test assertion.', type: 'eval' },
      { label: '05. Automated PR Comment', detail: 'Posted inline GitHub suggestion with automated patch preview.', type: 'output' }
    ]
  }
];

interface AgenticProject {
  num: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeType: 'accent' | 'neutral' | 'outline';
  desc: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  githubUrl?: string;
  certUrl?: string;
}

const PROJECTS: AgenticProject[] = [
  {
    num: '01',
    title: 'Bookora Agentic RAG',
    subtitle: 'Multimodal RAG Engine behind a Mobile App',
    badge: 'Production RAG',
    badgeType: 'accent',
    desc: 'Engineered a multimodal Retrieval-Augmented Generation pipeline powering the Bookora React Native application. Combines vector search over scanned document chunks with semantic re-ranking, query expansion, and structured citation tracking.',
    metrics: [
      { label: 'Retrieval Latency', value: '< 650ms' },
      { label: 'Answer Precision', value: '96.4%' },
      { label: 'Vector Store', value: 'ChromaDB' }
    ],
    stack: ['LangGraph', 'LangChain', 'Python', 'FastAPI', 'ChromaDB', 'React Native'],
    githubUrl: 'https://github.com/Sultan-Abbas'
  },
  {
    num: '02',
    title: 'Autonomous Research & Self-Evaluation Agent',
    subtitle: 'Multi-Agent LangGraph System with Tavily & LLM-as-a-Judge',
    badge: 'LangGraph Multi-Agent',
    badgeType: 'accent',
    desc: 'Designed a self-correcting multi-agent research workflow. Features an autonomous search agent utilizing Tavily API, a synthesizer node, and an independent LLM evaluation layer that scores completeness, factual accuracy, and relevance before final output delivery.',
    metrics: [
      { label: 'Hallucination Rate', value: '0.0%' },
      { label: 'Self-Correction Pass', value: '3 Iterations' },
      { label: 'Eval Framework', value: 'LLM-as-a-Judge' }
    ],
    stack: ['LangGraph', 'CrewAI', 'Tavily API', 'Python', 'FastAPI', 'LLM Evaluation'],
    githubUrl: 'https://github.com/Sultan-Abbas'
  },
  {
    num: '03',
    title: 'FastMCP Automated AST Code Audit Server',
    subtitle: 'Model Context Protocol (MCP) Integration for Security Scanning',
    badge: 'MCP Protocol',
    badgeType: 'neutral',
    desc: 'Built an open-source MCP server implementation enabling AI IDEs and agents to interact with codebase AST parsers. Performs real-time static analysis, OWASP security pattern checks, and automated code refactoring recommendations.',
    metrics: [
      { label: 'Tool Latency', value: '< 180ms' },
      { label: 'Protocol Standard', value: 'MCP v1.0' },
      { label: 'Parser Engine', value: 'Python AST' }
    ],
    stack: ['FastMCP', 'Python', 'AST', 'GitHub API', 'Docker'],
    githubUrl: 'https://github.com/Sultan-Abbas'
  },
  {
    num: '04',
    title: 'IBM RAG & Agentic AI Specialization',
    subtitle: '10-Course Professional Certification Portfolio',
    badge: 'Verified Certification',
    badgeType: 'outline',
    desc: 'Completed IBM Professional Certification covering advanced prompt engineering, tool integration, function calling, agentic design patterns, human-in-the-loop workflows, and enterprise LangGraph orchestration.',
    metrics: [
      { label: 'Courses Completed', value: '10 / 10' },
      { label: 'Issued By', value: 'IBM' },
      { label: 'Verification', value: 'Coursera' }
    ],
    stack: ['LangChain', 'LangGraph', 'CrewAI', 'Prompt Engineering', 'RAG Pipelines'],
    certUrl: COURSERA_CERT_URL
  }
];

export default function AgenticAIPage() {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState<number>(0);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const scenario = SCENARIOS[activeScenarioIdx];

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setCurrentStepIdx(0);
  };

  useEffect(() => {
    if (!isSimulating) return;

    if (currentStepIdx < scenario.steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStepIdx((prev) => prev + 1);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      setIsSimulating(false);
    }
  }, [isSimulating, currentStepIdx, scenario.steps.length]);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '28px', flexWrap: 'wrap', padding: '34px 44px 24px' }}>
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, color: 'var(--color-accent-700)' }}>
            Agentic AI &amp; RAG Engineering · IBM Certified
          </div>
          <h1 style={{ margin: '14px 0 0', fontSize: 'clamp(36px, 5vw, 52px)', letterSpacing: '-.025em', lineHeight: 0.95 }}>
            Autonomous agents,
            <br />
            deterministic execution.
          </h1>
        </div>
        <p style={{ maxWidth: '46ch', fontSize: '14px', opacity: 0.8, margin: 0, textWrap: 'pretty' }}>
          I engineer multi-agent graphs with state control, tool calling, self-correcting evaluation loops, and multimodal RAG pipelines. Test the interactive pipeline simulator below.
        </p>
      </div>

      <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

      {/* Interactive Agent Simulator */}
      <div style={{ padding: '28px 44px 34px', background: 'var(--color-surface)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55 }}>
              Interactive Live Pipeline Simulator
            </div>
            <h2 style={{ fontSize: '22px', margin: '4px 0 0' }}>Select an Agent Architecture to Run</h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            className="btn btn-primary"
            onClick={handleRunSimulation}
            disabled={isSimulating}
            style={{ padding: '10px 20px' }}
          >
            {isSimulating ? 'Simulating Pipeline Steps...' : 'Run Selected Agent Pipeline →'}
          </motion.button>
        </div>

        {/* Scenario Switcher Tabs */}
        <div className="seg" style={{ width: '100%', display: 'flex', marginBottom: '24px', flexWrap: 'wrap' }}>
          {SCENARIOS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`seg-opt ${activeScenarioIdx === idx ? 'active' : ''}`}
              onClick={() => {
                setActiveScenarioIdx(idx);
                setCurrentStepIdx(s.steps.length - 1);
                setIsSimulating(false);
              }}
              style={{ flex: 1, justifyContent: 'center', padding: '10px 14px', fontWeight: 700 }}
            >
              {s.name}
            </button>
          ))}
        </div>

        {/* Simulator Main Display Box */}
        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            style={{
              border: '2px solid var(--color-divider)',
              background: 'var(--color-bg)',
              padding: '24px',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
              gap: '24px'
            }}
          >
            {/* Steps Timeline */}
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, marginBottom: '16px' }}>
                LangGraph Execution Flow Nodes
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {scenario.steps.map((step, idx) => {
                  const isActive = idx <= currentStepIdx;
                  const isCurrent = idx === currentStepIdx && isSimulating;

                  let badgeColor = 'var(--color-neutral-300)';
                  if (step.type === 'input') badgeColor = 'var(--color-accent)';
                  if (step.type === 'tool') badgeColor = '#2563eb';
                  if (step.type === 'reasoning') badgeColor = '#d97706';
                  if (step.type === 'eval') badgeColor = '#16a34a';
                  if (step.type === 'output') badgeColor = 'var(--color-accent-700)';

                  return (
                    <motion.div
                      key={step.label}
                      animate={{
                        scale: isCurrent ? 1.02 : 1,
                        boxShadow: isCurrent ? '0 4px 12px rgba(236,48,19,0.15)' : 'none'
                      }}
                      transition={{ duration: 0.2 }}
                      style={{
                        padding: '12px 16px',
                        border: '1px solid var(--color-divider)',
                        background: isActive ? 'var(--color-surface)' : 'transparent',
                        opacity: isActive ? 1 : 0.45,
                        transition: 'all 0.3s ease',
                        borderLeft: isCurrent ? '4px solid var(--color-accent)' : '1px solid var(--color-divider)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase' }}>
                          {step.label}
                        </span>
                        <span
                          style={{
                            fontSize: '9px',
                            letterSpacing: '.12em',
                            textTransform: 'uppercase',
                            fontWeight: 800,
                            padding: '2px 6px',
                            color: '#fff',
                            background: badgeColor
                          }}
                        >
                          {step.type}
                        </span>
                      </div>
                      <div style={{ fontSize: '13.5px', opacity: 0.88, lineHeight: 1.4 }}>
                        {step.detail}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Realtime Metrics & State Panel */}
            <div style={{ borderLeft: '1px solid var(--color-divider)', paddingLeft: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, marginBottom: '16px' }}>
                  State Telemetry &amp; Metrics
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                  <div style={{ padding: '12px', border: '1px solid var(--color-divider)', background: 'var(--color-surface)' }}>
                    <div style={{ fontSize: '10px', letterSpacing: '.12em', textTransform: 'uppercase', opacity: 0.5, fontWeight: 800 }}>Latency</div>
                    <div style={{ fontSize: '20px', fontWeight: 800, margin: '4px 0 0' }}>{scenario.latency}</div>
                  </div>
                  <div style={{ padding: '12px', border: '1px solid var(--color-divider)', background: 'var(--color-surface)' }}>
                    <div style={{ fontSize: '10px', letterSpacing: '.12em', textTransform: 'uppercase', opacity: 0.5, fontWeight: 800 }}>Tokens Processed</div>
                    <div style={{ fontSize: '20px', fontWeight: 800, margin: '4px 0 0' }}>{scenario.tokens}</div>
                  </div>
                  <div style={{ padding: '12px', border: '1px solid var(--color-divider)', background: 'var(--color-surface)', gridColumn: 'span 2' }}>
                    <div style={{ fontSize: '10px', letterSpacing: '.12em', textTransform: 'uppercase', opacity: 0.5, fontWeight: 800 }}>LLM-as-a-Judge Quality Score</div>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-accent)', margin: '4px 0 0' }}>{scenario.evalScore}</div>
                  </div>
                </div>

                <div style={{ fontSize: '11px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, marginBottom: '8px' }}>
                  Architecture Pattern
                </div>
                <p style={{ fontSize: '13px', opacity: 0.8, margin: 0, textWrap: 'pretty' }}>
                  {scenario.description}
                </p>
              </div>

              <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--color-divider)' }}>
                <div style={{ fontSize: '10px', letterSpacing: '.12em', textTransform: 'uppercase', opacity: 0.5, fontWeight: 800 }}>
                  Status: {isSimulating ? '⚡ Executing Node Step ' + (currentStepIdx + 1) + ' of ' + scenario.steps.length : '✓ Pipeline State Idle / Completed'}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div style={{ height: '2px', background: 'var(--color-divider)' }}></div>

      {/* Projects Section */}
      <div style={{ padding: '34px 44px 46px' }}>
        <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.55, marginBottom: '24px' }}>
          Agentic AI &amp; RAG Projects Directory
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {PROJECTS.map((p) => {
            const tagClass = p.badgeType === 'accent' ? 'tag tag-accent' : p.badgeType === 'outline' ? 'tag tag-outline' : 'tag tag-neutral';

            return (
              <motion.div
                key={p.num}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                style={{
                  border: '1px solid var(--color-divider)',
                  padding: '28px',
                  background: 'var(--color-bg)',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1fr) 280px',
                  gap: '28px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span style={{ fontSize: '11px', letterSpacing: '.14em', fontWeight: 800, opacity: 0.4 }}>{p.num}</span>
                    <h3 style={{ fontSize: '24px', margin: 0 }}>{p.title}</h3>
                    <span className={tagClass}>{p.badge}</span>
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 700, opacity: 0.65, marginBottom: '14px' }}>
                    {p.subtitle}
                  </div>
                  <p style={{ fontSize: '14.5px', opacity: 0.85, margin: '0 0 20px', maxWidth: '78ch', textWrap: 'pretty' }}>
                    {p.desc}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {p.stack.map((tech) => (
                      <span key={tech} className="tag tag-neutral" style={{ fontSize: '10px', padding: '4px 8px' }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ borderLeft: '1px solid var(--color-divider)', paddingLeft: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '10px', letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 800, opacity: 0.5, marginBottom: '12px' }}>
                      Key Metrics
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {p.metrics.map((m) => (
                        <div key={m.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid var(--color-divider)', paddingBottom: '6px' }}>
                          <span style={{ fontSize: '12px', opacity: 0.6 }}>{m.label}</span>
                          <span style={{ fontSize: '13px', fontWeight: 800 }}>{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginTop: '20px' }}>
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-block"
                        style={{ fontSize: '12px' }}
                      >
                        View Source Code →
                      </a>
                    )}
                    {p.certUrl && (
                      <a
                        href={p.certUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-block"
                        style={{ fontSize: '12px' }}
                      >
                        Verify Certification →
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
