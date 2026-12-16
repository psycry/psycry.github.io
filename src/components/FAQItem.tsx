import { useId, useState } from 'react';

type FAQItemProps = {
  question: string;
  answer: string;
};

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-b border-slate-700 py-4">
      <h4>
        <button
          type="button"
          className="flex w-full items-center justify-between gap-4 text-left"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="text-lg font-semibold text-slate-200">{question}</span>
          <svg
            className={`h-6 w-6 flex-shrink-0 text-teal-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </h4>
      <div id={panelId} hidden={!isOpen} className="mt-4 text-slate-400">
        <p>{answer}</p>
      </div>
    </div>
  );
};

export default FAQItem;
