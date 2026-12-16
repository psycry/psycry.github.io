import type { ReactNode } from 'react';

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
};

const variants = {
  primary:
    'bg-gradient-to-r from-purple-500 to-teal-500 text-white shadow-lg hover:shadow-purple-500/40',
  secondary: 'border border-slate-600 text-slate-200 hover:border-teal-400 hover:text-teal-300',
};

const CTAButton = ({ href, children, variant = 'primary' }: CTAButtonProps) => (
  <a
    href={href}
    className={`inline-block rounded-lg px-8 py-3 font-bold transition-all hover:scale-105 motion-reduce:transform-none ${variants[variant]}`}
  >
    {children}
  </a>
);

export default CTAButton;
