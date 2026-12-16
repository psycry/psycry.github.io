import { method } from '../content';

const MethodSection = () => (
  <section id="method" className="scroll-mt-24 py-20" aria-labelledby="method-heading">
    <div className="container mx-auto px-6">
      <h2 id="method-heading" className="mb-4 text-center text-3xl font-bold text-slate-100">
        {method.title}
      </h2>
      <p className="mx-auto mb-12 max-w-3xl text-center text-slate-400">{method.lead}</p>
      <ul className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {method.principles.map((principle) => (
          <li key={principle.title} className="rounded-lg border border-slate-800 bg-slate-800/40 p-6">
            <h3 className="mb-2 font-bold text-white">{principle.title}</h3>
            <p className="text-sm leading-relaxed text-slate-400">{principle.body}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default MethodSection;
