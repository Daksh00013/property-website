import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { HiSearch, HiFilter, HiSortDescending } from 'react-icons/hi';
import PropertyCard from './PropertyCard';

const types = ['All', 'House', 'Villa', 'Apartment', 'Plot', 'Commercial'];
const statuses = ['All', 'Available', 'Sold'];
const sorts = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
];

export default function PropertyListings({ properties, onDelete, onMarkSold, onMarkAvailable, isAdmin }) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = useMemo(() => {
    let result = [...properties];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
    }
    if (typeFilter !== 'All') result = result.filter(p => p.type === typeFilter);
    if (statusFilter !== 'All') result = result.filter(p => p.status === statusFilter);
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    return result;
  }, [properties, search, typeFilter, statusFilter, sortBy]);

  const inputCls = "w-full pl-12 pr-4 py-4 rounded-xl bg-surface-light border border-white/8 text-white text-sm placeholder-silver/30 focus:border-primary/50 transition-all";

  return (
    <section id="properties" className="relative py-36 sm:py-44 px-6 sm:px-8 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.8 }} className="text-center mb-16">
          <p className="text-primary text-sm font-semibold uppercase tracking-[4px] mb-4">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-display)] mb-6">
            <span className="text-white">Our </span><span className="gradient-text">Properties</span>
          </h2>
          <p className="text-silver/50 max-w-xl mx-auto leading-relaxed text-base text-center">Explore our curated collection of premium properties across the most prestigious locations.</p>
          <div className="luxury-line max-w-xs mx-auto mt-8" />
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }} className="glass rounded-2xl p-8 sm:p-10 mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {/* Search */}
            <div className="relative">
              <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/40 text-lg" />
              <input type="text" placeholder="Search by name or location..." value={search} onChange={e => setSearch(e.target.value)}
                className={inputCls} />
            </div>
            {/* Type Filter */}
            <div className="relative">
              <HiFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/40 text-lg" />
              <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
                className={inputCls + ' appearance-none cursor-pointer'}>
                {types.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
              </select>
            </div>
            {/* Status Filter */}
            <div className="relative">
              <HiFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/40 text-lg" />
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                className={inputCls + ' appearance-none cursor-pointer'}>
                {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Status' : s}</option>)}
              </select>
            </div>
            {/* Sort */}
            <div className="relative">
              <HiSortDescending className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/40 text-lg" />
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className={inputCls + ' appearance-none cursor-pointer'}>
                {sorts.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-6 pt-5 border-t border-white/5 text-sm text-silver/40">
            <span>{filtered.length} {filtered.length === 1 ? 'property' : 'properties'} found</span>
            {(search || typeFilter !== 'All' || statusFilter !== 'All') && (
              <button onClick={() => { setSearch(''); setTypeFilter('All'); setStatusFilter('All'); setSortBy('newest'); }}
                className="text-primary hover:text-primary-light transition-colors cursor-pointer">Clear filters</button>
            )}
          </div>
        </motion.div>

        {/* Property Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} onDelete={onDelete} onMarkSold={onMarkSold} onMarkAvailable={onMarkAvailable} isAdmin={isAdmin} />
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <p className="text-5xl mb-6">🏠</p>
            <p className="text-xl text-silver/50 font-semibold mb-3">No properties found</p>
            <p className="text-silver/30">Add your first property or adjust your filters</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
