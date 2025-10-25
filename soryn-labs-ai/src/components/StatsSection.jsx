import { motion } from 'framer-motion';
import StatsCounter from './StatsCounter.jsx';

const stats = [
  { value: 30, suffix: '%', description: 'Average cost reduction delivered across operations' },
  { value: 500, suffix: '+', description: 'Hours saved monthly with intelligent automation' },
  { value: 45, suffix: '%', description: 'Boost in process efficiency and throughput' },
  { value: 99.9, suffix: '%', description: 'Virtual assistant uptime for mission-critical support', decimals: 1 },
  { value: 12, suffix: 'x', description: 'Return on AI investment realized within the first year' },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const StatsSection = () => (
  <section id="impact" className="section-padding">
    <div className="section-container">
      <motion.div
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-5"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.description}
            variants={itemVariants}
            className="glass-panel flex h-full flex-col justify-between rounded-3xl border border-white/5 p-6 text-center shadow-lg shadow-black/10"
          >
            <p className="text-4xl font-semibold text-white">
              <StatsCounter target={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
            </p>
            <p className="mt-4 text-sm text-slate-200/70">{stat.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default StatsSection;
