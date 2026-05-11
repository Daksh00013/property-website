import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { BsBuildingsFill } from 'react-icons/bs';
import { HiLockOpen } from 'react-icons/hi';
import AdminLogin from './AdminLogin';

export default function Navbar({ isAdmin, onLogin, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Properties', href: '#properties' },
    ...(isAdmin ? [{ name: 'Add Property', href: '#add-property' }] : []),
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a href="#home" onClick={(e) => handleClick(e, '#home')} className="flex items-center gap-3 group" whileHover={{ scale: 1.02 }}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
              <BsBuildingsFill className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight font-[family-name:var(--font-display)]">
                <span className="text-white">Dream</span>
                <span className="text-white ml-1.5">Home</span>
                <span className="text-primary-light ml-1.5">Builder</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[3px] text-silver/60 -mt-0.5">Premium Properties</p>
            </div>
          </motion.a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link, i) => (
              <motion.a key={link.name} href={link.href} onClick={(e) => handleClick(e, link.href)}
                initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="relative px-3 py-2 text-sm font-medium text-silver/80 hover:text-white transition-colors duration-300 group whitespace-nowrap">
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </motion.a>
            ))}
            {isAdmin ? (
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onLogout}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-red-500/20 border border-red-500/20 text-red-400 hover:bg-red-500/30 transition-all cursor-pointer">
                <HiLockOpen className="text-base" /> Logout
              </motion.button>
            ) : (
              <AdminLogin onLogin={onLogin} />
            )}
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden w-10 h-10 rounded-xl glass flex items-center justify-center text-white">
            {mobileOpen ? <HiX size={22} /> : <HiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }} className="lg:hidden glass-strong border-t border-white/5">
            <div className="px-6 py-6 space-y-2">
              {navLinks.map((link, i) => (
                <motion.a key={link.name} href={link.href} onClick={(e) => handleClick(e, link.href)}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}
                  className="block px-4 py-3 rounded-xl text-silver/80 hover:text-white hover:bg-white/5 transition-all duration-300 font-medium">
                  {link.name}
                </motion.a>
              ))}
              <div className="pt-3">
                {isAdmin ? (
                  <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-red-500/20 border border-red-500/20 text-red-400 cursor-pointer">
                    <HiLockOpen /> Logout
                  </button>
                ) : (
                  <AdminLogin onLogin={onLogin} />
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
