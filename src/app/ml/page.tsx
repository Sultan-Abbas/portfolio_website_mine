import React from 'react';
import { PageTitle, ProjectList } from '@/components/ProjectList';
import { MODELS } from '@/data/resume';

export const metadata = { title: 'Machine learning | Sultan Abbas' };

export default function MLPage() {
  return (
    <>
      <PageTitle title="ML">
        Machine learning: classifiers, regressors and neural networks, benchmarked against alternatives. Two of them run as deployed web apps.
      </PageTitle>
      <ProjectList projects={MODELS} />
    </>
  );
}
