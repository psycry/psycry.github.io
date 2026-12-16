import type { Site } from '../content';

export interface NavItem {
  readonly href: string;
  readonly label: string;
}

// role="list" keeps list semantics in Safari/VoiceOver once list-style is removed in CSS.

export function Masthead({ site, nav }: { readonly site: Site; readonly nav: readonly NavItem[] }) {
  return (
    <header className="masthead">
      <div className="masthead__bar">
        <a className="wordmark" href="/">
          <img src={site.logo.src} width={site.logo.width} height={site.logo.height} alt="" />
          <span>{site.name}</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav" role="list">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer({ site, nav, year }: { readonly site: Site; readonly nav: readonly NavItem[]; readonly year: number }) {
  return (
    <footer className="footer">
      <p>
        © {year} {site.legalName}
      </p>
      <ul role="list">
        {nav.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
