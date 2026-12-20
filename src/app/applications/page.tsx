import React from 'react';
import { PageTitle, ProjectList } from '@/components/ProjectList';
import { APPLICATIONS } from '@/data/resume';

export const metadata = { title: 'Apps | Sultan Abbas' };

export default function ApplicationsPage() {
  return (
    <>
      <PageTitle title="Apps">
        Marketplaces, mobile apps and desktop software, built from the database up to the release.
      </PageTitle>
      <ProjectList projects={APPLICATIONS} />
    </>
  );
}
