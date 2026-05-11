import { motion } from 'framer-motion';
import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi';
import { BsWhatsapp } from 'react-icons/bs';
import toast from 'react-hot-toast';

export default function Contact() {
  const inputCls = "w-full px-5 py-4 rounded-xl bg-surface-light border border-white/8 text-white text-sm placeholder-silver/30 focus:border-primary/50 transition-all";

  return (
    <section id="contact" className="relative py-36 sm:py-44 px-6 sm:px-8 lg:px-10 flex justify-center">
      <div className="w-full max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
          <p className="text-primary text-sm font-semibold uppercase tracking-[4px] mb-4">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-display)] mb-6">
            <span className="text-white">Contact </span><span className="gradient-text">Our Team</span>
          </h2>
          <p className="text-silver/50 max-w-xl mx-auto text-base">Ready to find your dream property? Reach out to our expert team today.</p>
          <div className="luxury-line max-w-xs mx-auto mt-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }} className="glass rounded-2xl p-8 sm:p-10">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-2 font-[family-name:var(--font-display)]">Tushar Sharma</h3>
              <p className="text-primary text-sm font-semibold uppercase tracking-wider">Senior Property Consultant</p>
            </div>
            <div className="space-y-6 mb-8">
              <a href="tel:+919462613693" className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <HiPhone className="text-xl text-primary" />
                </div>
                <div>
                  <p className="text-xs text-silver/40 uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-white font-medium">+91 94626 13693</p>
                </div>
              </a>
              <a href="mailto:dream.home.builder4@gmail.com" className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <HiMail className="text-xl text-primary" />
                </div>
                <div>
                  <p className="text-xs text-silver/40 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-white font-medium">dream.home.builder4@gmail.com</p>
                </div>
              </a>
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <HiLocationMarker className="text-xl text-primary" />
                </div>
                <div>
                  <p className="text-xs text-silver/40 uppercase tracking-wider mb-1">Office</p>
                  <p className="text-white font-medium">200 ft Road, Alwar, Rajasthan</p>
                </div>
              </div>
            </div>
            <a href="https://wa.me/919462613693?text=Hi, I'm interested in your properties." target="_blank" rel="noopener noreferrer">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-2xl bg-green-600/20 border border-green-500/20 text-green-400 font-semibold text-lg flex items-center justify-center gap-3 hover:bg-green-600/30 transition-all cursor-pointer">
                <BsWhatsapp className="text-xl" /> Chat on WhatsApp
              </motion.button>
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }} className="glass rounded-2xl p-8 sm:p-10">
            <h3 className="text-xl font-bold text-white mb-8 font-[family-name:var(--font-display)]">Quick Enquiry</h3>
            <form onSubmit={e => { e.preventDefault(); toast.success('Message sent!', { style: { background: '#1A1A25', color: '#fff', border: '1px solid rgba(0,102,255,0.3)' } }); e.target.reset(); }}
              className="space-y-5">
              <input type="text" placeholder="Your Name" required className={inputCls} />
              <input type="email" placeholder="Your Email" required className={inputCls} />
              <input type="tel" placeholder="Phone Number" className={inputCls} />
              <textarea rows={4} placeholder="Your Message..." required className={inputCls + ' resize-none'} />
              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold text-lg shadow-xl shadow-primary/20 cursor-pointer">
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
