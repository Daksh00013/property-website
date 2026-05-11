import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiLockClosed, HiX } from 'react-icons/hi';
import toast from 'react-hot-toast';

const ADMIN_PASSWORD = 'dream@2026';

export default function AdminLogin({ onLogin }) {
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onLogin(true);
      setShow(false);
      setPassword('');
      toast.success('Welcome back, Admin!', { icon: '🔓', style: { background: '#1A1A25', color: '#fff', border: '1px solid rgba(0,102,255,0.3)' } });
    } else {
      toast.error('Incorrect password', { style: { background: '#1A1A25', color: '#fff', border: '1px solid rgba(255,59,48,0.3)' } });
    }
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShow(true)}
        className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 cursor-pointer"
      >
        <HiLockClosed className="text-base" />
        Admin Login
      </motion.button>

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-6"
            onClick={() => setShow(false)}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative glass-strong rounded-2xl p-8 sm:p-10 w-full max-w-md z-10"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setShow(false)} className="absolute top-4 right-4 text-silver/40 hover:text-white transition-colors cursor-pointer">
                <HiX size={20} />
              </button>
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mx-auto mb-5">
                  <HiLockClosed className="text-2xl text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-display)]">Admin Access</h3>
                <p className="text-silver/50 text-sm mt-2">Enter your password to manage properties</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-5 py-4 rounded-xl bg-surface-light border border-white/8 text-white text-sm placeholder-silver/30 focus:border-primary/50 transition-all text-center tracking-widest"
                  autoFocus
                  required
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold text-lg shadow-xl shadow-primary/20 cursor-pointer"
                >
                  Unlock Dashboard
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
