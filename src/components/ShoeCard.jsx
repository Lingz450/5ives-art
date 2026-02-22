import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

/**
 * ShoeCard — displayed in both the gallery grid and the home featured section.
 * Props:
 *   item      - galleryData object
 *   onClick   - optional function called when the image is clicked (opens lightbox)
 *   index     - stagger animation index
 */
export default function ShoeCard({ item, onClick, index = 0 }) {
  const { id, name, style, baseShoe, price, sold, image } = item

  const handleImageClick = (e) => {
    e.preventDefault()
    if (onClick) onClick(item)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
      className="group relative bg-[#111111] border border-[#1f1f1f] rounded-sm overflow-hidden
                 hover:border-brand-green/40 hover:shadow-[0_0_20px_rgba(34,197,94,0.15)]
                 transition-all duration-300 cursor-pointer flex flex-col"
    >
      {/* Image container */}
      <div
        className="relative aspect-square overflow-hidden"
        onClick={handleImageClick}
      >
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* SOLD badge */}
        {sold && (
          <div className="absolute top-3 left-3 bg-red-600 text-white font-body font-bold text-xs px-2.5 py-1 tracking-widest uppercase rounded-sm">
            Sold
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300
                        flex items-end justify-center pb-4">
          <span className="font-body text-xs text-brand-green tracking-widest uppercase font-semibold">
            Click to View
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Name */}
        <h3 className="font-heading text-xl tracking-wider text-white leading-none">
          {name}
        </h3>

        {/* Tag pills */}
        <div className="flex flex-wrap gap-2">
          <span className="bg-brand-green/20 text-brand-green border border-brand-green/30 font-body text-xs px-2.5 py-1 rounded-sm tracking-wider">
            {style}
          </span>
          <span className="bg-[#1f1f1f] text-white/60 font-body text-xs px-2.5 py-1 rounded-sm tracking-wider">
            {baseShoe}
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-1">
          <span className="font-body font-semibold text-sm text-white/80">
            {price != null ? `£${price}` : 'Price on Request'}
          </span>

          <Link
            to={`/commission?design=${encodeURIComponent(name)}`}
            className={`font-body text-xs tracking-widest uppercase font-semibold px-3 py-1.5 rounded-sm transition-all duration-200 ${
              sold
                ? 'bg-[#1f1f1f] text-white/40 cursor-not-allowed pointer-events-none'
                : 'bg-brand-green/10 text-brand-green border border-brand-green/40 hover:bg-brand-green hover:text-black'
            }`}
            onClick={(e) => sold && e.preventDefault()}
            tabIndex={sold ? -1 : 0}
          >
            {sold ? 'Sold' : 'Request Similar'}
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
