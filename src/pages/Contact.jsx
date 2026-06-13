import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80, 'Name is too long'),
  email: z.email('Please enter a valid email address'),
  subject: z.enum(['general', 'bespoke', 'wholesale', 'press'], {
    required_error: 'Please select a subject',
  }),
  message: z
    .string()
    .min(20, 'Message must be at least 20 characters')
    .max(2000, 'Message is too long'),
});

const SUBJECTS = [
  { value: 'general',   label: 'General Enquiry' },
  { value: 'bespoke',   label: 'Bespoke Fragrance' },
  { value: 'wholesale', label: 'Wholesale & Retail' },
  { value: 'press',     label: 'Press & Collaboration' },
];

const INFO_ITEMS = [
  { icon: '✦', title: 'Visit Us',  lines: ['Memon Perfumes Atelier', 'Dubai, UAE'] },
  { icon: '✦', title: 'Email Us',  lines: ['hello@memonperfumes.com', 'press@memonperfumes.com'] },
  { icon: '✦', title: 'Call Us',   lines: ['+971 4 123 4567', 'Mon – Sat, 10am – 7pm GST'] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] } }),
};

// Shared label classes
const LABEL_FLOATED  = 'top-0 text-[0.62rem] tracking-[0.14em] uppercase text-gold';
const LABEL_DEFAULT  = 'peer-placeholder-shown:top-8 peer-placeholder-shown:text-[0.78rem] peer-placeholder-shown:tracking-[0.06em] peer-placeholder-shown:normal-case peer-placeholder-shown:text-cream/30 peer-focus:top-0 peer-focus:text-[0.62rem] peer-focus:tracking-[0.14em] peer-focus:uppercase peer-focus:text-gold';

function FloatingLabel({ id, label, error, floated, children }) {
  const isSelect = floated !== undefined;
  const labelClass = isSelect
    ? `absolute left-0 pointer-events-none transition-all duration-[250ms] ${floated ? LABEL_FLOATED : 'top-8 text-[0.78rem] tracking-[0.06em] text-cream/30'}`
    : `absolute left-0 pointer-events-none transition-all duration-[250ms] ${LABEL_FLOATED} ${LABEL_DEFAULT}`;

  return (
    <div className={`relative pt-[18px] ${error ? 'field-error' : ''}`}>
      {children}
      <label htmlFor={id} className={labelClass}>{label}</label>
      <AnimatePresence>
        {error && (
          <motion.span
            className="block text-[0.68rem] text-red-400 mt-1.5 tracking-[0.04em]"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
      {/* Gold underline that expands on focus */}
      <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 peer-focus:w-full" />
    </div>
  );
}

const INPUT_BASE = 'peer w-full bg-transparent border-b border-cream/[0.12] py-2.5 text-[0.88rem] text-cream outline-none transition-colors duration-300 focus:border-gold appearance-none';
const INPUT_VALID = 'border-gold/40';
const INPUT_ERROR = 'border-red-500/60';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, touchedFields },
    reset,
  } = useForm({ resolver: zodResolver(schema), mode: 'onBlur' });

  const subjectValue = watch('subject');

  const onSubmit = async (_data) => {
    await new Promise(r => setTimeout(r, 1200));
    setSubmitted(true);
    reset();
  };

  const inputClass = (field) =>
    `${INPUT_BASE} ${touchedFields[field] && !errors[field] ? INPUT_VALID : ''} ${errors[field] ? INPUT_ERROR : ''}`;

  return (
    <main className="min-h-screen pt-24">

      {/* ── Page Header ── */}
      <section className="relative text-center px-6 py-20 pb-[100px] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 80% at 50% 0%, rgba(201,168,76,0.07), transparent 70%)' }}
          aria-hidden="true"
        />
        <motion.p
          className="relative text-[0.68rem] tracking-[0.28em] uppercase text-gold mb-5"
          variants={fadeUp} initial="hidden" animate="show" custom={0.1}
        >
          Get in Touch
        </motion.p>
        <motion.h1
          className="relative font-serif text-[clamp(2.8rem,7vw,5.5rem)] font-light leading-[1.1] text-cream mb-6"
          variants={fadeUp} initial="hidden" animate="show" custom={0.25}
        >
          Let's Start a<br /><em className="italic text-gold">Conversation</em>
        </motion.h1>
        <motion.p
          className="relative text-[0.9rem] leading-[1.75] text-muted max-w-[560px] mx-auto"
          variants={fadeUp} initial="hidden" animate="show" custom={0.4}
        >
          Whether you're seeking a signature scent, a bespoke creation, or a wholesale partnership —
          we'd love to hear from you.
        </motion.p>
      </section>

      {/* ── Content ── */}
      <section className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] max-w-[1300px] mx-auto px-[60px] pb-[120px] w-full max-lg:px-6 max-md:pb-20">

        {/* Info Panel */}
        <motion.div
          className="pr-[60px] border-r border-cream/[0.06] max-md:pr-0 max-md:border-r-0 max-md:border-b max-md:border-cream/[0.06] max-md:pb-[60px] max-md:mb-[60px]"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sticky top-[120px] max-md:static">
            <h2 className="font-serif text-[1.8rem] font-light text-cream mb-4">Our Atelier</h2>
            <p className="text-[0.84rem] leading-[1.8] text-muted mb-12">
              Step into a world of olfactory art. Our team of master perfumers is here to guide you
              through every note, every accord, every story waiting to be told on your skin.
            </p>

            <div className="flex flex-col gap-8 mb-12">
              {INFO_ITEMS.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="flex gap-[18px] items-start"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <span className="text-gold text-[0.7rem] mt-0.5 shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-[0.68rem] tracking-[0.18em] uppercase text-gold mb-1.5">{item.title}</p>
                    {item.lines.map(line => (
                      <p key={line} className="text-[0.84rem] text-muted leading-[1.6]">{line}</p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="h-px bg-gradient-to-r from-gold-dark to-transparent mb-8" />
            <p className="font-serif text-[0.95rem] italic text-gold/50 leading-[1.7]">
              "A perfume is like a new dress; it makes you quite simply marvelous."
            </p>
          </div>
        </motion.div>

        {/* Form Panel */}
        <motion.div
          className="pl-[60px] max-md:pl-0"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                className="flex flex-col items-start gap-5 py-[60px]"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="flex items-center justify-center w-16 h-16 border border-gold text-gold text-[1.6rem]"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                  ✓
                </motion.div>
                <h3 className="font-serif text-[2.2rem] font-light text-cream">Message Sent</h3>
                <p className="text-[0.88rem] leading-[1.75] text-muted max-w-[380px]">
                  Thank you for reaching out. Our team will respond within 24 hours.
                </p>
                <button
                  className="inline-flex items-center justify-center px-11 py-[15px] bg-gold text-black font-sans text-[0.72rem] font-semibold tracking-[0.16em] uppercase cursor-pointer min-w-[180px] min-h-[50px] transition-colors duration-300 hover:bg-gold-light"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="flex flex-col gap-8"
                onSubmit={handleSubmit(onSubmit)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h2 className="font-serif text-[1.8rem] font-light text-cream">Send a Message</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FloatingLabel id="name" label="Full Name" error={errors.name?.message}>
                    <input
                      id="name"
                      placeholder=" "
                      className={inputClass('name')}
                      {...register('name')}
                    />
                  </FloatingLabel>

                  <FloatingLabel id="email" label="Email Address" error={errors.email?.message}>
                    <input
                      id="email"
                      type="email"
                      placeholder=" "
                      className={inputClass('email')}
                      {...register('email')}
                    />
                  </FloatingLabel>
                </div>

                <FloatingLabel id="subject" label="Subject" error={errors.subject?.message} floated={!!subjectValue}>
                  <select
                    id="subject"
                    className={`${inputClass('subject')} cursor-pointer pr-7`}
                    style={{
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23c9a84c' stroke-width='1.2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")",
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 4px center',
                    }}
                    {...register('subject')}
                    defaultValue=""
                  >
                    <option value="" disabled hidden> </option>
                    {SUBJECTS.map(s => (
                      <option key={s.value} value={s.value} className="bg-dark-2 text-cream">
                        {s.label}
                      </option>
                    ))}
                  </select>
                </FloatingLabel>

                <FloatingLabel id="message" label="Your Message" error={errors.message?.message}>
                  <textarea
                    id="message"
                    rows={6}
                    placeholder=" "
                    className={`${inputClass('message')} resize-none leading-[1.7]`}
                    {...register('message')}
                  />
                </FloatingLabel>

                <motion.button
                  type="submit"
                  className="inline-flex items-center justify-center px-11 py-[15px] bg-gold text-black font-sans text-[0.72rem] font-semibold tracking-[0.16em] uppercase cursor-pointer min-w-[180px] min-h-[50px] transition-colors duration-300 self-start hover:bg-gold-light disabled:opacity-70 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <span className="block w-[18px] h-[18px] border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  ) : (
                    'Send Message'
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  );
}
