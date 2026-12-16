import CTAButton from '../components/CTAButton';
import { hero } from '../content';

const HeroSection = () => (
  <section
    id="home"
    className="relative scroll-mt-24 overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(168,85,247,0.16),_transparent_60%)] pb-20 pt-16 md:pt-24"
  >
    <div className="container mx-auto px-6 text-center">
      <p className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-teal-400">{hero.eyebrow}</p>
      <h1 className="mb-6 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-4xl font-extrabold leading-tight text-transparent md:text-6xl">
        {hero.title}
      </h1>
      <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-400">{hero.lead}</p>
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <CTAButton href="#products">Explore the systems</CTAButton>
        <CTAButton href="#contact" variant="secondary">
          Start a project
        </CTAButton>
      </div>
    </div>
  </section>
);

export default HeroSection;
