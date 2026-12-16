import type { Site } from '../content';
import { Section } from './Section';

// A plain HTML POST to Formspree: works with JavaScript disabled and keeps the CSP at script-src 'none'.
export function Contact({ copy, index }: { readonly copy: Site['contact']; readonly index: number }) {
  return (
    <Section copy={copy} index={index}>
      <div className="contact">
        <form className="form" action={copy.formEndpoint} method="post">
          <label>
            <span>Name</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <span>Subject</span>
            <input name="_subject" />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows={6} required />
          </label>
          <div className="visually-hidden" aria-hidden="true">
            <input name="_gotcha" tabIndex={-1} autoComplete="off" />
          </div>
          <button className="button" type="submit">
            Send message
          </button>
        </form>
        <aside className="contact__aside" aria-label="Contact details">
          <dl className="facts">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${copy.email}`}>{copy.email}</a>
              </dd>
            </div>
            <div>
              <dt>Timezone</dt>
              <dd>{copy.timezone}</dd>
            </div>
          </dl>
          <div className="faqs">
            {copy.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </aside>
      </div>
    </Section>
  );
}
