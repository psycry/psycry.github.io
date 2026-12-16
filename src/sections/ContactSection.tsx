import { useState } from 'react';
import type { FormEvent } from 'react';
import FAQItem from '../components/FAQItem';
import { contactEmail, faqs, formEndpoint } from '../content';

type FormState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent' }
  | { kind: 'failed'; message: string };

const fallbackMessage = `The message could not be sent. Please email ${contactEmail} directly.`;

const describeFailure = (body: unknown): string => {
  if (typeof body !== 'object' || body === null || !('errors' in body)) return fallbackMessage;
  const { errors } = body as { errors: unknown };
  if (!Array.isArray(errors)) return fallbackMessage;
  const messages = errors
    .map((error: unknown) =>
      typeof error === 'object' && error !== null && 'message' in error ? String((error as { message: unknown }).message) : '',
    )
    .filter((message) => message.length > 0);
  return messages.length > 0 ? messages.join(', ') : fallbackMessage;
};

const fieldClass =
  'w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500';

const ContactSection = () => {
  const [state, setState] = useState<FormState>({ kind: 'idle' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setState({ kind: 'submitting' });
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        form.reset();
        setState({ kind: 'sent' });
        return;
      }
      setState({ kind: 'failed', message: describeFailure(await response.json().catch(() => null)) });
    } catch {
      setState({ kind: 'failed', message: fallbackMessage });
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-slate-800/50 py-20" aria-labelledby="contact-heading">
      <div className="container mx-auto px-6">
        <h2 id="contact-heading" className="mb-4 text-center text-3xl font-bold text-slate-100">
          Contact
        </h2>
        <p className="mx-auto mb-12 max-w-3xl text-center text-slate-400">Have a project in mind? Send a note.</p>
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <h3 className="mb-4 text-2xl font-bold text-white">Contact information</h3>
            <dl className="space-y-3 text-slate-300">
              <div className="flex flex-wrap gap-x-3">
                <dt className="font-bold text-teal-400">Email</dt>
                <dd>
                  <a href={`mailto:${contactEmail}`} className="break-all hover:text-teal-300">
                    {contactEmail}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-3">
                <dt className="font-bold text-teal-400">Timezone</dt>
                <dd>US Eastern (ET)</dd>
              </div>
            </dl>
            <h3 className="mb-2 mt-10 text-xl font-bold text-white">Common questions</h3>
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-8 md:col-span-3">
            {state.kind === 'sent' ? (
              <div role="status" className="py-10 text-center">
                <p className="mb-4 text-5xl text-teal-400" aria-hidden="true">
                  &#10003;
                </p>
                <h3 className="mb-2 text-2xl font-bold text-white">Message received</h3>
                <p className="text-slate-300">Thank you for reaching out — we will reply as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="mb-2 text-2xl font-bold text-white">Send a message</h3>
                <div>
                  <label htmlFor="name" className="mb-2 block font-semibold text-slate-400">
                    Name
                  </label>
                  <input type="text" id="name" name="name" autoComplete="name" className={fieldClass} required />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block font-semibold text-slate-400">
                    Email address
                  </label>
                  <input type="email" id="email" name="email" autoComplete="email" className={fieldClass} required />
                </div>
                <div>
                  <label htmlFor="subject" className="mb-2 block font-semibold text-slate-400">
                    Subject
                  </label>
                  <input type="text" id="subject" name="subject" className={fieldClass} required />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block font-semibold text-slate-400">
                    Message
                  </label>
                  <textarea id="message" name="message" rows={5} className={fieldClass} required />
                </div>
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                {state.kind === 'failed' && (
                  <p role="alert" className="text-sm text-red-400">
                    {state.message}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={state.kind === 'submitting'}
                  className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-teal-600 px-6 py-3 font-bold text-white shadow-lg transition-all hover:from-purple-500 hover:to-teal-500 disabled:cursor-wait disabled:opacity-60"
                >
                  {state.kind === 'submitting' ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
