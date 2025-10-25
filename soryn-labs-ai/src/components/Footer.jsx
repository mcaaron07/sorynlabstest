import { Github, Linkedin, Twitter } from 'lucide-react';
import Logo from './Logo.jsx';

const socials = [
  { href: 'https://twitter.com', label: 'Twitter', icon: Twitter },
  { href: 'https://www.linkedin.com', label: 'LinkedIn', icon: Linkedin },
  { href: 'https://github.com', label: 'GitHub', icon: Github },
];

const Footer = () => (
  <footer className="border-t border-white/5 bg-slate/60">
    <div className="section-container py-12">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <Logo />
          <p className="mt-4 text-sm text-slate-200/60">
            Empowering businesses through intelligent automation. Soryn Labs AI partners with teams to design future-ready
            AI ecosystems that deliver measurable outcomes.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-sm text-slate-200/60 lg:text-right">
          <div className="flex gap-4 lg:justify-end">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition-colors duration-300 hover:border-brand-400 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
          <div className="space-x-4 text-xs uppercase tracking-[0.25em] text-slate-400">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
          </div>
          <p className="text-xs text-slate-400">© 2025 Soryn Labs AI. All rights reserved.</p>
        </div>
      </div>
      <p className="mt-8 text-center text-xs uppercase tracking-[0.3em] text-brand-300">
        Streamline Your Organization with Artificial Intelligence
      </p>
    </div>
  </footer>
);

export default Footer;
