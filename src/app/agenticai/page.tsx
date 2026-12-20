import React from 'react';
import { TornBand } from '@/components/Art';
import { PageTitle, ProjectList } from '@/components/ProjectList';
import { AGENTS } from '@/data/resume';
import { AgentIcon, type AgentId } from './AgentIcon';
import { AgentWalkthrough } from './AgentWalkthrough';

export const metadata = { title: 'Agents | Sultan Abbas' };

export default function AgenticAIPage() {
  return (
    <>
      <PageTitle title="Agents">
        LangGraph agents that search, read and check their own work. IBM certified in RAG and agentic AI.
      </PageTitle>
      <TornBand>
        <AgentWalkthrough />
      </TornBand>
      <ProjectList projects={AGENTS} icon={(id) => <AgentIcon id={id as AgentId} />} />
    </>
  );
}
