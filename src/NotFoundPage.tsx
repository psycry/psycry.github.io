export function NotFoundPage() {
  return (
    <section className="hero hero--compact" aria-labelledby="not-found-title">
      <div className="hero__inner">
        <p className="eyebrow">404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p className="hero__lead">Nothing is published at this address.</p>
        <p className="hero__actions">
          <a className="button" href="/">
            Go to the home page
          </a>
        </p>
      </div>
    </section>
  );
}
