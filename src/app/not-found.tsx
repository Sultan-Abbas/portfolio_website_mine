import React from 'react';
import Link from 'next/link';
import { PageTitle } from '@/components/ProjectList';

export default function NotFound() {
  return (
    <>
      <PageTitle title="404">This page does not exist. The projects are all reachable from the home page.</PageTitle>
      <p className="wrap">
        <Link className="btn" href="/">Go to the home page</Link>
      </p>
    </>
  );
}
