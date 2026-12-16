import type { ReactNode } from 'react';
import type { SectionCopy } from '../content';

export function Section({ copy, index, children }: { readonly copy: SectionCopy; readonly index: number; readonly children?: ReactNode }) {
  const headingId = `${copy.id}-title`;
  return (
    <section id={copy.id} className="section" aria-labelledby={headingId}>
      <header className="section__head">
        <p className="eyebrow">
          <span className="eyebrow__index">{String(index).padStart(2, '0')}</span> {copy.eyebrow}
        </p>
        <h2 id={headingId}>{copy.title}</h2>
      </header>
      <div className="section__body">
        <p className="lead">{copy.lead}</p>
        {children}
      </div>
    </section>
  );
}
