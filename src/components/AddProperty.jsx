import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiPhotograph } from 'react-icons/hi';

const propertyTypes = ['House', 'Villa', 'Apartment', 'Plot', 'Commercial'];
const statusOptions = ['Available', 'Sold'];

const emptyForm = { title: '', location: '', price: '', type: 'House', status: 'Available', bedrooms: '', bathrooms: '', area: '', image: '', description: '' };

export default function AddProperty({ onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.location || !form.price) {
      toast.error('Please fill in all required fields');
      return;
    }
    onAdd({
      ...form,
      price: Number(form.price),
      bedrooms: Number(form.bedrooms) || 0,
      bathrooms: Number(form.bathrooms) || 0,
      area: Number(form.area) || 0,
      image: form.image || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    });
    setForm(emptyForm);
    toast.success('Property added successfully!', { icon: '🏠', style: { background: '#1A1A25', color: '#fff', border: '1px solid rgba(0,102,255,0.3)' } });
  };

  const inputCls = "w-full px-5 py-4 rounded-xl bg-surface-light border border-white/8 text-white text-sm placeholder-silver/30 focus:border-primary/50 transition-all";

  return (
    <section id="add-property" className="relative py-36 sm:py-44 px-6 sm:px-8 lg:px-10 flex justify-center">
      <div className="w-full max-w-4xl">
        {/* Section Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-14">
          <p className="text-primary text-sm font-semibold uppercase tracking-[4px] mb-4">List Property</p>
          <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-display)] mb-6">
            <span className="text-white">Add New </span><span className="gradient-text">Property</span>
          </h2>
          <p className="text-silver/50 max-w-xl mx-auto text-base">List your property with Dream Home Builder and reach premium buyers.</p>
          <div className="luxury-line max-w-xs mx-auto mt-8" />
        </motion.div>

        {/* Form */}
        <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-8 sm:p-10 space-y-7">
          
          {/* Row 1: Title + Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-silver/60 mb-3 font-medium">Title *</label>
              <input type="text" placeholder="e.g. Luxury Beachfront Villa" value={form.title} onChange={e => update('title', e.target.value)} className={inputCls} required />
            </div>
            <div>
              <label className="block text-sm text-silver/60 mb-3 font-medium">Location *</label>
              <input type="text" placeholder="e.g. Beverly Hills, CA" value={form.location} onChange={e => update('location', e.target.value)} className={inputCls} required />
            </div>
          </div>
          
          {/* Row 2: Price + Type + Status */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm text-silver/60 mb-3 font-medium">Price ($) *</label>
              <input type="number" placeholder="4500000" value={form.price} onChange={e => update('price', e.target.value)} className={inputCls} required min="0" />
            </div>
            <div>
              <label className="block text-sm text-silver/60 mb-3 font-medium">Type</label>
              <select value={form.type} onChange={e => update('type', e.target.value)} className={inputCls + ' appearance-none cursor-pointer'}>
                {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-silver/60 mb-3 font-medium">Status</label>
              <select value={form.status} onChange={e => update('status', e.target.value)} className={inputCls + ' appearance-none cursor-pointer'}>
                {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          
          {/* Row 3: Bedrooms + Bathrooms + Area */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm text-silver/60 mb-3 font-medium">Bedrooms</label>
              <input type="number" placeholder="5" value={form.bedrooms} onChange={e => update('bedrooms', e.target.value)} className={inputCls} min="0" />
            </div>
            <div>
              <label className="block text-sm text-silver/60 mb-3 font-medium">Bathrooms</label>
              <input type="number" placeholder="4" value={form.bathrooms} onChange={e => update('bathrooms', e.target.value)} className={inputCls} min="0" />
            </div>
            <div>
              <label className="block text-sm text-silver/60 mb-3 font-medium">Area (sqft)</label>
              <input type="number" placeholder="6200" value={form.area} onChange={e => update('area', e.target.value)} className={inputCls} min="0" />
            </div>
          </div>
          
          {/* Image URL */}
          <div>
            <label className="block text-sm text-silver/60 mb-3 font-medium">Image URL</label>
            <div className="relative">
              <HiPhotograph className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/40 text-lg" />
              <input type="url" placeholder="https://images.unsplash.com/..." value={form.image} onChange={e => update('image', e.target.value)} className={inputCls + ' pl-12'} />
            </div>
          </div>
          
          {/* Description */}
          <div>
            <label className="block text-sm text-silver/60 mb-3 font-medium">Description</label>
            <textarea rows={4} placeholder="Describe the property in detail..." value={form.description} onChange={e => update('description', e.target.value)} className={inputCls + ' resize-none'} />
          </div>
          
          {/* Submit Button */}
          <motion.button type="submit" whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(0,102,255,0.3)' }} whileTap={{ scale: 0.98 }}
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold text-lg flex items-center justify-center gap-3 shadow-xl shadow-primary/20 cursor-pointer mt-2">
            <HiPlus className="text-xl" /> Add Property
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
