import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative py-36 sm:py-44 px-6 sm:px-8 lg:px-10 flex justify-center items-center">
      <div className="w-full max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-[4px] mb-4">About Us</p>
          <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-display)] mb-6">
            <span className="text-white">Why Choose </span><span className="gradient-text">Dream Home Builder</span>
          </h2>
          <p className="text-silver/50 max-w-2xl mx-auto leading-relaxed text-base text-center">
            We are a premier luxury real estate firm specializing in exclusive properties for discerning clients.
            Our commitment to excellence, integrity, and personalized service sets us apart.
          </p>
          <div className="luxury-line max-w-xs mx-auto mt-8" />
        </motion.div>
      </div>
    </section>
  );
}
