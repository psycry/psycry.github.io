import type { NavItem } from './components/Chrome';
import { Contact } from './components/Contact';
import { Section } from './components/Section';
import { SystemGraph } from './components/SystemGraph';
import type { SectionCopy, Site } from './content';

export function homeNav(site: Site): readonly NavItem[] {
  const sections: readonly SectionCopy[] = [site.systems, site.method, site.services, site.about, site.contact];
  return sections.map((section) => ({ href: `/#${section.id}`, label: section.nav }));
}

export function HomePage({ site }: { readonly site: Site }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__inner">
          <SystemGraph className="hero__graph" />
          <p className="eyebrow">{site.hero.eyebrow}</p>
          <h1 id="hero-title">{site.hero.title}</h1>
          <p className="hero__lead">{site.hero.lead}</p>
          <p className="hero__actions">
            <a className="button" href={`/#${site.systems.id}`}>
              Explore the systems
            </a>
            <a className="button button--ghost" href={`/#${site.contact.id}`}>
              Start a project
            </a>
          </p>
        </div>
      </section>

      <Section copy={site.systems} index={1}>
        <ul className="systems" role="list">
          {site.systems.entries.map((entry) => (
            <li key={entry.id} id={`system-${entry.id}`} className="card">
              <h3>{entry.name}</h3>
              {entry.status !== undefined && <p className="status">{entry.status}</p>}
              <p className="card__summary">{entry.summary}</p>
              {entry.highlights.length > 0 && (
                <ul className="ticks" role="list">
                  {entry.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section copy={site.method} index={2}>
        <ol className="principles" role="list">
          {site.method.principles.map((principle) => (
            <li key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section copy={site.services} index={3}>
        <div className="tracks">
          {site.services.tracks.map((track) => (
            <article key={track.title} className="track">
              <h3>{track.title}</h3>
              <p>{track.lead}</p>
              <ul className="ticks" role="list">
                {track.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section copy={site.about} index={4}>
        {site.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Section>

      <Contact copy={site.contact} index={5} />
    </>
  );
}
