import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import ContactForm from './ContactForm.jsx';

const ContactSection = () => (
  <section id="contact" className="section-padding">
    <div className="section-container grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Ready to Transform Your Business?</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            Let’s explore how intelligent automation can accelerate your roadmap.
          </h2>
          <p className="mt-4 text-base text-slate-200/70">
            Share your goals and we’ll craft a tailored approach—whether you need strategic guidance, a rapid prototype, or
            an enterprise-scale AI deployment.
          </p>
        </motion.div>
        <motion.ul
          className="mt-10 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
        >
          <li className="flex items-center gap-4 text-sm text-slate-200/80">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-brand-300">
              <Mail className="h-5 w-5" />
            </span>
            hello@sorynlabs.ai
          </li>
          <li className="flex items-center gap-4 text-sm text-slate-200/80">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-brand-300">
              <Phone className="h-5 w-5" />
            </span>
            +1 (800) 555-0123
          </li>
          <li className="flex items-center gap-4 text-sm text-slate-200/80">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-brand-300">
              <MapPin className="h-5 w-5" />
            </span>
            Remote-first, serving clients globally
          </li>
        </motion.ul>
      </div>
      <ContactForm />
    </div>
  </section>
);

export default ContactSection;
