import { systems } from '../content';

const SystemsSection = () => (
  <section id="products" className="scroll-mt-24 bg-slate-800/50 py-20" aria-labelledby="systems-heading">
    <div className="container mx-auto px-6">
      <h2 id="systems-heading" className="mb-4 text-center text-3xl font-bold text-slate-100">
        Active Systems &amp; Products
      </h2>
      <p className="mx-auto mb-12 max-w-3xl text-center text-slate-400">
        Digital Nomad LLC operates software systems, live-market trading infrastructure, living systems
        specifications, and autonomous agent workflows.
      </p>
      <ul className="mx-auto grid max-w-6xl items-start gap-8 md:grid-cols-2">
        {systems.map((system) => (
          <li key={system.name} className="rounded-lg border border-slate-700 bg-slate-900 p-8">
            <h3 className="text-xl font-bold text-white">{system.name}</h3>
            {system.status && (
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-teal-400">{system.status}</p>
            )}
            <p className="mt-4 leading-relaxed text-slate-300">{system.summary}</p>
            {system.highlights.length > 0 && (
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                {system.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="text-purple-400" aria-hidden="true">
                      &rarr;
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default SystemsSection;
