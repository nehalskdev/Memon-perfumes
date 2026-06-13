import { useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] } }),
};

const PRODUCTS = [
  {
    id: 1,
    name: 'Oud Royale',
    category: 'Woody · Oriental',
    desc: 'A majestic blend of aged oud, rose petals, and smoky amber. Power refined into silk.',
    notes: ['Oud', 'Rose', 'Amber', 'Musk'],
    color: '#7a4a1e',
  },
  {
    id: 2,
    name: 'Saffron Noir',
    category: 'Spicy · Floral',
    desc: 'Rare saffron threads woven with midnight jasmine and warm sandalwood undertones.',
    notes: ['Saffron', 'Jasmine', 'Sandalwood', 'Vetiver'],
    color: '#4a2a5a',
  },
  {
    id: 3,
    name: 'Blanc de Soie',
    category: 'Fresh · Powdery',
    desc: 'Crisp white florals on a base of clean musk and silky iris — effortless elegance.',
    notes: ['Iris', 'White Musk', 'Bergamot', 'Cedarwood'],
    color: '#1a3a4a',
  },
];

const MARQUEE_ITEMS = [
  'Handcrafted', '·', 'Luxury Fragrances', '·',
  'Artisan Blends', '·', 'Timeless Scents', '·',
  'Premium Ingredients', '·', 'Crafted With Passion', '·',
];

function BottleSVG() {
  return (
    <svg viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="32" height="48">
      <rect x="14" y="2" width="12" height="8" rx="2" fill="currentColor" opacity="0.6" />
      <rect x="12" y="10" width="16" height="2" rx="1" fill="currentColor" opacity="0.4" />
      <path d="M8 16 Q6 20 6 26 L6 52 Q6 56 10 56 L30 56 Q34 56 34 52 L34 26 Q34 20 32 16 Z" fill="currentColor" opacity="0.15" />
      <path d="M8 16 Q6 20 6 26 L6 52 Q6 56 10 56 L30 56 Q34 56 34 52 L34 26 Q34 20 32 16 Z" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.8" />
      <line x1="12" y1="30" x2="28" y2="30" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <line x1="12" y1="38" x2="28" y2="38" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
    </svg>
  );
}

function ParticleField() {
  const particles = useMemo(
    () => Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      dur: Math.random() * 8 + 6,
      delay: Math.random() * 5,
    })),
    [],
  );

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {particles.map(p => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-gold"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -40, 0], opacity: [0, 0.7, 0] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

function ProductCard({ product, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetMouse = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      className="relative bg-dark-2 border border-white/[0.06] p-10 px-9 cursor-pointer overflow-hidden transition-colors duration-300 hover:border-gold/25"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[200px] pointer-events-none opacity-[0.12] transition-opacity duration-[400ms] hover:opacity-[0.2]"
        style={{ background: `radial-gradient(ellipse at 50% 0%, ${product.color}, transparent 70%)` }}
      />

      <div className="flex items-center justify-between mb-7">
        <div className="opacity-80" style={{ color: product.color }}>
          <BottleSVG />
        </div>
        <span className="text-[0.62rem] tracking-[0.14em] uppercase text-cream/30">
          {product.category}
        </span>
      </div>

      <h3 className="font-serif text-[1.9rem] font-light text-cream mb-3.5 tracking-[0.02em]">
        {product.name}
      </h3>
      <p className="text-[0.82rem] leading-[1.7] text-muted mb-7">
        {product.desc}
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {product.notes.map(note => (
          <span key={note} className="text-[0.62rem] tracking-[0.1em] uppercase px-3 py-[5px] border border-gold/25 text-gold/70">
            {note}
          </span>
        ))}
      </div>

      <motion.div
        className="text-[0.72rem] tracking-[0.14em] uppercase text-gold inline-flex items-center gap-1.5"
        whileHover={{ x: 6 }}
        transition={{ type: 'spring', stiffness: 400 }}
      >
        Discover →
      </motion.div>
    </motion.div>
  );
}

export default function Landing() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <main className="min-h-screen">

      {/* ── Hero ── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-center px-6">
        <ParticleField />

        {/* Background gradients + dot pattern */}
        <motion.div
          className="absolute will-change-transform pointer-events-none"
          style={{
            inset: '-20%',
            background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(201,168,76,0.08) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at 20% 40%, rgba(201,168,76,0.04) 0%, transparent 60%)',
            y: heroY,
          }}
        />
        <div className="absolute inset-0 hero-dots opacity-50 pointer-events-none" aria-hidden="true" />

        <motion.div className="relative z-10 max-w-[860px]" style={{ opacity: heroOpacity }}>
          <motion.p
            className="text-[0.68rem] tracking-[0.3em] uppercase text-gold mb-7"
            variants={fadeUp} initial="hidden" animate="show" custom={0.2}
          >
            Luxury · Artisan · Timeless
          </motion.p>

          <motion.h1
            className="font-serif text-[clamp(3rem,8vw,6.5rem)] font-light leading-[1.08] tracking-[-0.01em] text-cream mb-7"
            variants={fadeUp} initial="hidden" animate="show" custom={0.4}
          >
            Where Every Scent<br />
            <em className="italic text-gold">Tells a Story</em>
          </motion.h1>

          <motion.p
            className="text-[clamp(0.85rem,1.5vw,1rem)] leading-[1.8] text-muted tracking-[0.02em] mb-12 max-sm:[&_br]:hidden"
            variants={fadeUp} initial="hidden" animate="show" custom={0.6}
          >
            Handcrafted fragrances sourced from the world's finest ingredients,<br />
            bottled for those who dare to leave a lasting impression.
          </motion.p>

          <motion.div
            className="flex gap-5 justify-center items-center flex-wrap"
            variants={fadeUp} initial="hidden" animate="show" custom={0.8}
          >
            <Link to="/contact" className="inline-flex items-center justify-center px-9 py-3.5 bg-gold text-black text-[0.72rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 hover:bg-gold-light">
              <motion.span whileHover={{ letterSpacing: '0.18em' }} transition={{ duration: 0.3 }}>
                Explore Collection
              </motion.span>
            </Link>
            <Link to="/contact" className="inline-flex items-center px-9 py-3.5 border border-gold/40 text-cream text-[0.72rem] font-medium tracking-[0.14em] uppercase transition-colors duration-300 hover:border-gold hover:text-gold">
              Our Story
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="block w-px h-12 bg-gradient-to-b from-gold to-transparent" />
          <span className="text-[0.62rem] tracking-[0.2em] uppercase text-cream/30">Scroll</span>
        </motion.div>
      </section>

      {/* ── Marquee ── */}
      <div className="overflow-hidden border-t border-gold/[0.12] border-b border-gold/[0.12] py-[18px] bg-dark" aria-hidden="true">
        <motion.div
          className="flex whitespace-nowrap w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          {[0, 1].flatMap(copy =>
            MARQUEE_ITEMS.map((item, i) => (
              <span key={`${copy}-${i}`} className="text-[0.68rem] tracking-[0.2em] uppercase text-gold/50 px-7">
                {item}
              </span>
            ))
          )}
        </motion.div>
      </div>

      {/* ── Products ── */}
      <section className="py-[120px] px-[60px] max-w-[1400px] mx-auto w-full max-md:px-6 max-md:py-20">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="block text-[0.68rem] tracking-[0.24em] uppercase text-gold mb-5">
            Our Signature Collection
          </span>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-light text-cream leading-[1.15]">
            Crafted for the<br /><em className="italic text-gold">Discerning Soul</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PRODUCTS.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {/* ── Brand Story ── */}
      <section className="bg-dark border-t border-white/[0.05] py-[120px] px-[60px] max-md:px-6 max-md:py-20">
        <motion.div
          className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-[80px] items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
        >
          <div className="flex flex-col">
            <motion.span
              className="block text-[0.68rem] tracking-[0.24em] uppercase text-gold mb-5"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our Heritage
            </motion.span>
            <motion.h2
              className="font-serif text-[clamp(2rem,4vw,3rem)] font-light text-cream leading-[1.2] mb-7 mt-3"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Born from a<br /><em className="italic text-gold">Passion for Perfection</em>
            </motion.h2>
            <motion.p
              className="text-[0.88rem] leading-[1.85] text-muted mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Memon Perfumes was founded on a single belief: that a great fragrance is not merely
              a scent — it is an emotion, a memory, an identity. Each bottle is a testament to
              generations of craftsmanship, blending ancient Eastern oud traditions with contemporary
              Western artistry.
            </motion.p>
            <motion.p
              className="text-[0.88rem] leading-[1.85] text-muted mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              We source only the rarest ingredients — Bulgarian rose absolute, Cambodian oud,
              French iris — to ensure every fragrance is nothing short of extraordinary.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link to="/contact" className="inline-flex items-center justify-center px-9 py-3.5 bg-gold text-black text-[0.72rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 hover:bg-gold-light">
                Get in Touch
              </Link>
            </motion.div>
          </div>

          <div className="flex flex-col gap-5">
            {[
              { label: 'Rare Ingredients', val: '40+' },
              { label: 'Unique Fragrances', val: '60+' },
              { label: 'Years of Craft', val: '15+' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="bg-dark-2 border border-gold/[0.12] px-9 py-8 flex items-baseline gap-5 cursor-default transition-colors duration-300 hover:border-gold/35"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                whileHover={{ y: -6 }}
              >
                <span className="font-serif text-5xl font-light text-gold leading-none">{stat.val}</span>
                <span className="text-[0.78rem] tracking-[0.1em] uppercase text-muted">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-[120px] px-6 text-center relative overflow-hidden max-md:py-20">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.06), transparent 70%)' }}
          aria-hidden="true"
        />
        <motion.div
          className="relative z-10 max-w-[640px] mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <h2 className="font-serif text-[clamp(2rem,5vw,3.2rem)] font-light text-cream mb-5">
            Find Your Signature Scent
          </h2>
          <p className="text-[0.9rem] leading-[1.7] text-muted mb-11">
            Let our fragrance experts curate a collection tailored to you.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center px-9 py-3.5 bg-gold text-black text-[0.72rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 hover:bg-gold-light">
            Contact Us Today
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
