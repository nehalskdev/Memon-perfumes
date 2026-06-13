import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-gold/[0.15] py-[60px] px-[60px] max-md:px-6 max-md:py-10">
      <motion.div
        className="max-w-[1200px] mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex flex-col items-center gap-4 mb-12">
          <span className="flex items-center justify-center w-14 h-14 border border-gold font-serif text-[1.8rem] text-gold">
            M
          </span>
          <p className="font-serif text-[1.1rem] italic text-muted tracking-[0.04em]">
            Scents That Tell Your Story
          </p>
        </div>

        <div className="h-px bg-gradient-to-r from-gold-dark to-transparent mb-8" />

        <div className="flex items-center justify-between max-md:flex-col max-md:gap-4 max-md:text-center">
          <p className="text-[0.72rem] tracking-[0.06em] text-cream/30">
            © {new Date().getFullYear()} Memon Perfumes. All rights reserved.
          </p>
          <div className="flex gap-8">
            {[['/', 'Home'], ['/contact', 'Contact']].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="text-[0.72rem] tracking-[0.1em] uppercase text-cream/40 transition-colors duration-300 hover:text-gold"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
