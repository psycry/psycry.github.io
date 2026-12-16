import { about } from '../content';

const AboutSection = () => (
  <section id="about" className="scroll-mt-24 py-20" aria-labelledby="about-heading">
    <div className="container mx-auto max-w-3xl px-6">
      <h2
        id="about-heading"
        className="mb-6 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-3xl font-bold text-transparent"
      >
        About
      </h2>
      {about.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mb-4 leading-relaxed text-slate-300">
          {paragraph}
        </p>
      ))}
    </div>
  </section>
);

export default AboutSection;
