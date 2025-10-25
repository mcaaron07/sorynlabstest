import { motion } from 'framer-motion';
import { BrainCircuit, UserCog, BookOpenCheck, MicVocal } from 'lucide-react';

const benefits = [
  {
    icon: BrainCircuit,
    title: 'Autonomous AI Agents',
    description: 'Deploy self-directed agents that monitor, decide, and act to keep your business operating smoothly.',
  },
  {
    icon: UserCog,
    title: 'Personalized AI Assistants',
    description: 'Deliver tailored experiences for every stakeholder with assistants trained on your knowledge base.',
  },
  {
    icon: BookOpenCheck,
    title: 'AI Knowledge Base',
    description: 'Capture institutional expertise and transform it into an intelligent, searchable source of truth.',
  },
  {
    icon: MicVocal,
    title: 'Public-Facing AI Voice Assistants',
    description: 'Offer natural voice experiences to customers with consistent messaging and rapid response times.',
  },
];

const BenefitsSection = () => (
  <section id="benefits" className="section-padding">
    <div className="section-container">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-semibold text-white md:text-4xl">How AI Can Benefit Your Organization</h2>
        <p className="mt-4 text-base text-slate-200/70">
          We design AI ecosystems that augment teams, automate routine tasks, and transform customer interactions. From
          intelligent knowledge management to proactive voice agents, our solutions align with your strategic objectives.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <motion.div
              key={benefit.title}
              className="glass-panel relative overflow-hidden rounded-3xl border border-white/10 p-8"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/20 text-brand-300">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{benefit.title}</h3>
              <p className="mt-3 text-sm text-slate-200/70">{benefit.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
