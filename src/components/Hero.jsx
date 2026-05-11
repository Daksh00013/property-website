import { motion } from 'framer-motion';
import { HiArrowDown, HiPlus } from 'react-icons/hi';
import { BsStars } from 'react-icons/bs';

export default function Hero({ isAdmin }) {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
          alt="Luxury property"
          className="w-full h-full object-cover scale-110"
          style={{ filter: 'brightness(0.3) saturate(0.8)' }}
        />
        <div className="hero-gradient absolute inset-0" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 z-[1] opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,102,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 rounded-full z-[1]"
        style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 70%)' }}
        animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-28 pb-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass mb-10 text-xs sm:text-sm"
        >
          <BsStars className="text-accent" />
          <span className="text-silver/80">Premium Property Portfolio</span>
          <span className="w-2 h-2 rounded-full bg-available animate-pulse" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8 font-[family-name:var(--font-display)]"
        >
          <span className="text-white">Find Your</span>
          <br />
          <span className="gradient-text">Dream Property</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base sm:text-lg md:text-xl text-silver/70 max-w-2xl mx-auto mb-12 leading-relaxed px-4"
        >
          Premium homes, villas, apartments, and commercial spaces.
          <br className="hidden sm:block" />
          Discover luxury living in your preferred location.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,102,255,0.3)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollTo('#properties')}
            className="px-10 py-4 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold text-base sm:text-lg shadow-xl shadow-primary/20 flex items-center gap-4 w-full sm:w-auto justify-center cursor-pointer"
          >
            Explore Properties
            <HiArrowDown className="animate-bounce" />
          </motion.button>
          {isAdmin && (
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo('#add-property')}
              className="px-10 py-4 rounded-2xl border border-white/20 text-white font-semibold text-base sm:text-lg flex items-center gap-4 hover:border-primary/50 transition-colors w-full sm:w-auto justify-center cursor-pointer"
            >
              <HiPlus />
              Add Property
            </motion.button>
          )}
        </motion.div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent z-10" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
