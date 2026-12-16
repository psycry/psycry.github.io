import Logo from './Logo';
import { navLinks } from '../content';

const Footer = () => (
  <footer className="border-t border-slate-800 bg-slate-900">
    <div className="container mx-auto px-6 py-10">
      <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <Logo />
          <p className="mt-2 text-slate-500">Software engineering &amp; living systems.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-slate-400">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-teal-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Digital Nomad LLC. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
