import { Redirect } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import type { ReactNode } from 'react';

// The home page is a doc (docs/index.mdx), so it shows the left menu like every other page.
export default function Home(): ReactNode {
  return <Redirect to={useBaseUrl('/docs/')} />;
}
