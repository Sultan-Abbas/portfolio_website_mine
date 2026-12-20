'use client';

import React, { useState } from 'react';
import { AgentIcon, type AgentId } from './AgentIcon';

const FLOWS: { id: AgentId; name: string; steps: { title: string; body: string }[] }[] = [
  {
    id: 'rapidly',
    name: 'Rapidly.ai agents',
    steps: [
      { title: 'Connect', body: 'You pick an agent, and a short-lived access ticket opens the chat.' },
      { title: 'Guard', body: 'Messages are checked for prompt injection, and personal data is redacted.' },
      { title: 'Work', body: 'A LangGraph agent handles the request and searches the web when it needs to.' },
      { title: 'Stream', body: 'The reply streams back over a WebSocket, within your token limit.' },
      { title: 'Check', body: 'Output checks run before you rely on the answer.' }
    ]
  },
  {
    id: 'research',
    name: 'Research agent',
    steps: [
      { title: 'Question', body: 'You ask something that needs current information.' },
      { title: 'Plan', body: 'LangGraph decides which tools to call and keeps the state for later steps.' },
      { title: 'Search', body: 'Tavily fetches live web results. The agent loops here when it needs more.' },
      { title: 'Write', body: 'The findings are synthesised into one answer.' },
      { title: 'Evaluate', body: 'An LLM scores relevance, completeness and accuracy, and gives an overall rating.' }
    ]
  },
  {
    id: 'bookora',
    name: 'Bookora',
    steps: [
      { title: 'Question', body: 'A reader asks about a book from the mobile app.' },
      { title: 'Route', body: 'Conditional routing picks between the stored books and a live web search.' },
      { title: 'Retrieve', body: 'Matching text and illustrations come back from the vector database.' },
      { title: 'Answer', body: 'A grounded reply returns to the app over the REST API.' }
    ]
  },
  {
    id: 'taskit',
    name: 'Taskit agentic planner',
    steps: [
      { title: 'Goal', body: 'A student types what they want to learn.' },
      { title: 'Draft', body: 'The agent turns the goal into a day-by-day plan.' },
      { title: 'Ask', body: 'Nothing is saved until the student agrees.' },
      { title: 'Save', body: 'The plan is added to their tasks. The assistant can add data but never edit or delete it.' }
    ]
  }
];

export const AgentWalkthrough: React.FC = () => {
  const [flow, setFlow] = useState(0);
  const [step, setStep] = useState(0);
  const { id, steps } = FLOWS[flow];
  const last = step === steps.length - 1;

  return (
    <div className="walk wrap">
      <h2>How my agents work</h2>
      <div className="choices" role="group" aria-label="Choose an agent">
        {FLOWS.map((f, i) => (
          <button
            key={f.name}
            type="button"
            aria-pressed={i === flow}
            onClick={() => {
              setFlow(i);
              setStep(0);
            }}
          >
            {f.name}
          </button>
        ))}
      </div>
      <ol>
        {steps.map((s, i) => (
          <li key={s.title} className={i === step ? 'is-current' : i < step ? 'is-done' : ''}>
            <button type="button" onClick={() => setStep(i)} aria-current={i === step ? 'step' : undefined}>
              {s.title}
            </button>
          </li>
        ))}
      </ol>
      <div className="walk-detail">
        <AgentIcon id={id} />
        <p aria-live="polite">{steps[step].body}</p>
        <button type="button" className="btn" onClick={() => setStep(last ? 0 : step + 1)}>
          {last ? 'Start over' : 'Next step'}
        </button>
      </div>
    </div>
  );
};
