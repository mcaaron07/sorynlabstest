import { motion } from 'framer-motion';

const useCases = [
  {
    number: '[1]',
    title: 'Significant Cost Savings',
    description:
      'Consolidated AI operations helped a logistics leader reduce manual routing labor by 30% while improving accuracy.',
  },
  {
    number: '[2]',
    title: 'Hundreds of Hours Saved',
    description:
      'Automated research assistants now synthesize market intelligence overnight, freeing teams to focus on strategy.',
  },
  {
    number: '[3]',
    title: 'Competitive Advantage',
    description:
      'Personalized product advisors increased conversion by 22% through contextual recommendations and insights.',
  },
  {
    number: '[4]',
    title: 'Future-Ready Solutions',
    description:
      'Integrated AI copilots across departments to ensure scalable, compliant innovation ready for the next wave of change.',
  },
];

const UseCasesSection = () => (
  <section className="section-padding">
    <div className="section-container">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-semibold text-white md:text-4xl">Real Outcomes for Bold Teams</h2>
        <p className="mt-4 text-base text-slate-200/70">
          We build bespoke use cases aligned to your operating model. Here are a few ways clients are capturing value with
          Soryn Labs AI.
        </p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {useCases.map((useCase, index) => (
          <motion.article
            key={useCase.title}
            className="glass-panel group relative overflow-hidden rounded-3xl border border-white/10 p-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.08, duration: 0.6, ease: 'easeOut' }}
          >
            <span className="text-2xl font-semibold uppercase tracking-[0.35em] text-brand-400 transition-transform duration-500 group-hover:translate-y-2">
              {useCase.number}
            </span>
            <h3 className="mt-6 text-xl font-semibold text-white">{useCase.title}</h3>
            <p className="mt-4 text-sm text-slate-200/70">{useCase.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default UseCasesSection;
