import { motion } from 'framer-motion';
import {
  Bot,
  Workflow,
  Headset,
  PhoneCall,
  Globe,
  Settings,
} from 'lucide-react';
import ServiceCard from './ServiceCard.jsx';

const services = [
  {
    icon: Bot,
    title: 'AI Consultancy',
    description: 'Strategic guidance to uncover high-impact AI opportunities and craft transformation roadmaps.',
  },
  {
    icon: Workflow,
    title: 'Task Automation',
    description: 'Automate repetitive processes with intelligent workflows that scale across teams.',
  },
  {
    icon: Headset,
    title: 'AI Customer Support',
    description: 'Deploy intelligent chatbots and omnichannel assistants that deliver 24/7 support.',
  },
  {
    icon: PhoneCall,
    title: 'AI Voice Agents',
    description: 'Launch conversational voice agents that handle inbound and outbound calls with empathy.',
  },
  {
    icon: Globe,
    title: 'AI Web Applications',
    description: 'Build custom AI-powered web experiences tailored to your customers and workforce.',
  },
  {
    icon: Settings,
    title: 'Custom AI Work Agents',
    description: 'Design AI agents tuned to your proprietary processes, data, and compliance requirements.',
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ServicesSection = () => (
  <section id="services" className="section-padding">
    <div className="section-container">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-semibold text-white md:text-4xl">What We Do</h2>
        <p className="mt-4 text-base text-slate-200/70">
          From advisory to implementation, Soryn Labs AI builds intelligent systems that seamlessly integrate with your
          existing operations. Each engagement is tailored to accelerate measurable outcomes while managing change across
          your organization.
        </p>
      </div>
      <motion.div
        className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {services.map((service) => (
          <motion.div key={service.title} variants={itemVariants}>
            <ServiceCard {...service} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default ServicesSection;
