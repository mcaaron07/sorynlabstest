import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { useRef } from 'react';

const floatingTags = ['AI AGENTS', 'AUTOMATION', 'CONSULTANCY', 'AI SOLUTIONS'];

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section id="home" ref={containerRef} className="relative overflow-hidden pt-32">
      <motion.div
        style={{ y }}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-hero"
      />
      <div className="section-container relative flex flex-col gap-12 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-brand-300 backdrop-blur">
            <Play className="h-4 w-4" />
            <span>AI-Powered Solutions for Modern Businesses</span>
          </div>
          <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
            Transform Your Business With <span className="gradient-text">Artificial Intelligence</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-200/80">
            Soryn Labs AI partners with forward-thinking organizations to design, deploy, and scale intelligent
            automation. Unlock new efficiencies, reduce costs, and deliver exceptional customer experiences with our
            custom AI agents and solutions.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-500 via-blue-500 to-brand-400 px-6 py-3 text-base font-semibold text-white shadow-glow"
            >
              Schedule a Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </motion.a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white/80 transition-colors duration-300 hover:border-brand-400 hover:text-white"
            >
              Explore Our Services
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            {floatingTags.map((tag, index) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                className="glass-panel relative overflow-hidden rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] text-brand-300"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/10 via-brand-500/10 to-transparent" />
                <span className="relative">{tag}</span>
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-lg"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
        >
          <div className="absolute -inset-8 -z-10 rounded-[2.5rem] bg-gradient-radial opacity-70" />
          <div className="glass-panel overflow-hidden rounded-[2.5rem] border border-white/10 shadow-glow">
            <img
              src="https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=900&q=80"
              alt="Abstract AI visualization"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <motion.div
            className="glass-panel absolute -bottom-10 left-1/2 w-full max-w-xs -translate-x-1/2 rounded-3xl border border-white/10 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <p className="text-sm uppercase tracking-[0.25em] text-brand-300">Trusted by innovation teams</p>
            <p className="mt-2 text-lg font-semibold">AI that delivers measurable outcomes</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
