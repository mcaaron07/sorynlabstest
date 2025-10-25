import { Sparkles } from 'lucide-react';

const Logo = ({ className = '' }) => (
  <div className={`flex items-center gap-2 font-semibold tracking-tight ${className}`}>
    <div className="relative flex h-10 w-10 items-center justify-center">
      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-500 to-blue-500 opacity-80 blur-md" />
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate/40 ring-1 ring-brand-400/40">
        <Sparkles className="h-5 w-5 text-white" />
      </span>
    </div>
    <div className="leading-tight">
      <span className="block text-sm font-light uppercase tracking-[0.35em] text-brand-300">Soryn Labs</span>
      <span className="block text-lg font-semibold">AI</span>
    </div>
  </div>
);

export default Logo;
