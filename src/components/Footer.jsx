import { BsBuildingsFill } from 'react-icons/bs';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-14 px-6 sm:px-8 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <BsBuildingsFill className="text-white text-lg" />
            </div>
            <h3 className="text-lg font-bold font-[family-name:var(--font-display)]">
              <span className="text-white">Dream Home</span>
              <span className="text-primary-light ml-1.5">Builder</span>
            </h3>
          </div>
          <div className="flex items-center gap-8 text-sm text-silver/40">
            {['Home', 'Properties', 'About', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>
          <p className="text-sm text-silver/30">&copy; 2026 Dream Home Builder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
