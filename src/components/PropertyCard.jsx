import { motion } from 'framer-motion';
import { IoBedOutline, IoWaterOutline, IoResizeOutline, IoLocationOutline, IoTrashOutline, IoCheckmarkCircle, IoClose } from 'react-icons/io5';
import { BsWhatsapp } from 'react-icons/bs';

export default function PropertyCard({ property, onDelete, onMarkSold, onMarkAvailable, index, isAdmin }) {
  const isSold = property.status === 'Sold';
  const formatPrice = (p) => p >= 1e6 ? `$${(p/1e6).toFixed(1)}M` : p >= 1e3 ? `$${(p/1e3).toFixed(0)}K` : `$${p}`;
  const typeColors = {
    Villa: 'from-amber-500/20 to-amber-600/20 text-amber-400 border-amber-500/30',
    Apartment: 'from-blue-500/20 to-blue-600/20 text-blue-400 border-blue-500/30',
    House: 'from-emerald-500/20 to-emerald-600/20 text-emerald-400 border-emerald-500/30',
    Plot: 'from-purple-500/20 to-purple-600/20 text-purple-400 border-purple-500/30',
    Commercial: 'from-cyan-500/20 to-cyan-600/20 text-cyan-400 border-cyan-500/30',
  };

  return (
    <motion.div layout initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl overflow-hidden glass hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
      
      {/* Image */}
      <div className={`relative h-60 overflow-hidden ${isSold ? 'sold-overlay' : ''}`}>
        <img src={property.image} alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-transparent to-transparent" />
        
        {/* Status badge */}
        <div className={`absolute top-4 left-4 z-10 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider ${isSold ? 'bg-sold/20 text-sold border border-sold/30 badge-pulse' : 'bg-available/20 text-available border border-available/30'}`}>
          {isSold ? '✕ Sold Out' : '● Available'}
        </div>
        
        {/* Type badge */}
        <div className={`absolute top-4 right-4 z-10 px-4 py-2 rounded-lg text-xs font-semibold border bg-gradient-to-r ${typeColors[property.type] || typeColors.House}`}>
          {property.type}
        </div>
        
        {/* Price tag */}
        <div className="absolute bottom-4 left-4 z-10">
          <p className="text-2xl font-bold text-white font-[family-name:var(--font-display)] drop-shadow-lg">{formatPrice(property.price)}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-white mb-3 font-[family-name:var(--font-display)] group-hover:text-primary-light transition-colors line-clamp-1">
          {property.title}
        </h3>
        
        <div className="flex items-center gap-2 text-silver/60 text-sm mb-5">
          <IoLocationOutline className="text-primary shrink-0 text-base" />
          <span className="line-clamp-1">{property.location}</span>
        </div>
        
        {/* Stats */}
        <div className="flex items-center gap-5 mb-5 text-silver/50 text-sm">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-2">
              <IoBedOutline className="text-primary/70 text-base" />
              <span>{property.bedrooms} Beds</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center gap-2">
              <IoWaterOutline className="text-primary/70 text-base" />
              <span>{property.bathrooms} Baths</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <IoResizeOutline className="text-primary/70 text-base" />
            <span>{property.area?.toLocaleString()} sqft</span>
          </div>
        </div>
        
        {/* Description */}
        <p className="text-sm text-silver/40 leading-relaxed mb-6 line-clamp-2">{property.description}</p>
        
        {/* Divider */}
        <div className="luxury-line mb-5" />
        
        {/* Action Buttons */}
        <div className="flex items-center gap-3 flex-wrap">
          <a href={`https://wa.me/919462613695?text=Hi, interested in "${property.title}"`} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600/20 text-green-400 border border-green-500/20 text-xs font-semibold hover:bg-green-600/30 transition-all">
            <BsWhatsapp />Contact
          </a>
          {isAdmin && (
            <>
              {!isSold ? (
                <button onClick={() => onMarkSold(property.id)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sold/10 text-sold/80 border border-sold/20 text-xs font-semibold hover:bg-sold/20 transition-all cursor-pointer">
                  <IoClose size={14} />Mark Sold
                </button>
              ) : (
                <button onClick={() => onMarkAvailable(property.id)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-available/10 text-available/80 border border-available/20 text-xs font-semibold hover:bg-available/20 transition-all cursor-pointer">
                  <IoCheckmarkCircle size={14} />Relist
                </button>
              )}
              <button onClick={() => onDelete(property.id)} className="ml-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 text-red-400/80 border border-red-500/20 text-xs font-semibold hover:bg-red-500/20 transition-all cursor-pointer">
                <IoTrashOutline size={14} />Delete
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
