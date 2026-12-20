import { useDoc, useSidebarBreadcrumbs } from '@docusaurus/plugin-content-docs/client';
import type { WrapperProps } from '@docusaurus/types';
import Content from '@theme-original/DocItem/Content';
import type ContentType from '@theme/DocItem/Content';
import type { ReactNode } from 'react';

type Props = WrapperProps<typeof ContentType>;

// "7 Dec 2026", the same on the server and in the browser (UTC), so the page never re-renders differently.
const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

// A line above every page's title: DYINGSTAR · <section> · <last change>, as on the DyingStar pages.
// The section is the first step of the page's place in the left menu; the date comes from git.
export default function ContentWrapper(props: Props): ReactNode {
  const { metadata, frontMatter } = useDoc();
  const breadcrumbs = useSidebarBreadcrumbs();
  const parts = ['DyingStar'];
  const section = breadcrumbs?.[0]?.label;
  if (section && section !== metadata.title) {
    parts.push(section);
  }
  if (metadata.lastUpdatedAt) {
    parts.push(DATE_FORMAT.format(new Date(metadata.lastUpdatedAt)));
  }
  return (
    <>
      {!frontMatter.hide_title && (
        <p className="ds-eyebrow ds-doc-eyebrow">{parts.join(' · ')}</p>
      )}
      <Content {...props} />
    </>
  );
}
