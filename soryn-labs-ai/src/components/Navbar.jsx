import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';

const navLinks = [
  { label: 'Home', href: 'home' },
  { label: 'Services', href: 'services' },
  { label: 'Benefits', href: 'benefits' },
  { label: 'Contact', href: 'contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href) => {
    const element = document.getElementById(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-slate/80 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="section-container flex items-center justify-between py-4">
        <Logo />
        <div className="hidden items-center gap-10 text-sm font-medium text-slate-200/80 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleLinkClick(link.href)}
              className="transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="rounded-full bg-gradient-to-r from-brand-500 via-blue-500 to-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
          >
            Schedule Consultation
          </button>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white/20 md:hidden"
          aria-label="Toggle navigation"
        >
          <span className="absolute inset-0 rounded-full bg-brand-500/40 blur" />
          <span className="relative">{isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</span>
        </button>
      </nav>
      {isOpen && (
        <div className="glass-panel mx-4 mb-4 overflow-hidden rounded-3xl p-6 text-base font-medium text-slate-100 md:hidden">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleLinkClick(link.href)}
                className="text-left transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="rounded-full bg-gradient-to-r from-brand-500 via-blue-500 to-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-glow"
            >
              Schedule Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
