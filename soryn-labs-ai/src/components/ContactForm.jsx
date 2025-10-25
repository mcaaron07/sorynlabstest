import { useEffect } from 'react';
import { useForm as useReactHookForm } from 'react-hook-form';
import { useForm as useFormspree } from '@formspree/react';
import { Loader2, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const formId = 'your-formspree-id'; // Replace with your Formspree form ID

const ContactForm = () => {
  const [formState, submitToFormspree] = useFormspree(formId);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useReactHookForm();

  useEffect(() => {
    if (!formState.succeeded) return undefined;
    const timeout = setTimeout(() => {
      reset();
    }, 200);
    return () => clearTimeout(timeout);
  }, [formState.succeeded, reset]);

  const onSubmit = async (data) => {
    await submitToFormspree(data);
  };

  const formspreeHasErrors = Array.isArray(formState.errors) && formState.errors.length > 0;

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="glass-panel grid gap-5 rounded-3xl border border-white/10 p-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-white">
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            {...register('name', { required: 'Please provide your name.' })}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
          />
          {errors.name && <p className="mt-2 text-xs text-brand-300">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-white">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            {...register('email', {
              required: 'An email is required.',
              pattern: {
                value: /[^\s@]+@[^\s@]+\.[^\s@]+/,
                message: 'Enter a valid email address.',
              },
            })}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
          />
          {errors.email && <p className="mt-2 text-xs text-brand-300">{errors.email.message}</p>}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="company" className="text-sm font-medium text-white">
            Company
          </label>
          <input
            id="company"
            type="text"
            placeholder="Organization name"
            {...register('company', { required: 'Let us know your organization.' })}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
          />
          {errors.company && <p className="mt-2 text-xs text-brand-300">{errors.company.message}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium text-white">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="(+1) 555-0123"
            {...register('phone', {
              required: 'A phone number helps us reach you quickly.',
              pattern: {
                value: /^[+()\d\s-]{7,}$/,
                message: 'Enter a valid phone number.',
              },
            })}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
          />
          {errors.phone && <p className="mt-2 text-xs text-brand-300">{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-white">
          Message
        </label>
        <textarea
          id="message"
          rows="4"
          placeholder="Share your goals, challenges, or project details."
          {...register('message', { required: 'Please include a short message.' })}
          className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
        />
        {errors.message && <p className="mt-2 text-xs text-brand-300">{errors.message.message}</p>}
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-200/60">
          By submitting this form, you agree to our{' '}
          <a href="#" className="text-brand-300 underline">
            Privacy Policy
          </a>{' '}
          and consent to receive communications from Soryn Labs AI.
        </p>
        <button
          type="submit"
          disabled={formState.submitting}
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-500 via-blue-500 to-brand-400 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {formState.submitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" /> Submit
            </>
          )}
        </button>
      </div>
      {formState.succeeded && (
        <p className="rounded-2xl bg-emerald-500/10 p-4 text-sm text-emerald-200">
          Thank you! Our team will reach out within one business day.
        </p>
      )}
      {formspreeHasErrors && (
        <p className="rounded-2xl bg-red-500/10 p-4 text-sm text-red-200">
          Something went wrong. Please try again or email us directly at hello@sorynlabs.ai.
        </p>
      )}
    </motion.form>
  );
};

export default ContactForm;
