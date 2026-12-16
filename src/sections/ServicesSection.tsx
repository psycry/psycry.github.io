import { services } from '../content';

const accents = ['text-purple-400', 'text-teal-400', 'text-sky-400'];

const ServicesSection = () => (
  <section id="services" className="scroll-mt-24 bg-slate-800/50 py-20" aria-labelledby="services-heading">
    <div className="container mx-auto px-6">
      <h2 id="services-heading" className="mb-4 text-center text-3xl font-bold text-slate-100">
        Services
      </h2>
      <p className="mx-auto mb-12 max-w-3xl text-center text-slate-400">{services.lead}</p>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-3">
        {services.tracks.map((track, index) => {
          const accent = accents[index % accents.length];
          return (
            <div key={track.title}>
              <h3 className={`mb-4 text-2xl font-bold ${accent}`}>{track.title}</h3>
              <p className="mb-6 leading-relaxed text-slate-300">{track.lead}</p>
              <ul className="space-y-3 text-slate-300">
                {track.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className={accent} aria-hidden="true">
                      &rarr;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ServicesSection;
