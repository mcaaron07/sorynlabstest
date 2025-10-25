import { motion } from 'framer-motion';

const ServiceCard = ({ icon: Icon, title, description }) => (
  <motion.article
    whileHover={{ y: -6 }}
    className="glass-panel group relative flex flex-col rounded-3xl border border-white/10 p-8 transition-colors duration-500"
  >
    <span className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-300 transition-transform duration-300 group-hover:scale-105 group-hover:text-white">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
    <p className="mt-3 text-sm text-slate-200/70">{description}</p>
    <span className="mt-auto pt-6 text-sm font-medium text-brand-300 transition-colors duration-300 group-hover:text-white">
      Learn more →
    </span>
  </motion.article>
);

export default ServiceCard;
