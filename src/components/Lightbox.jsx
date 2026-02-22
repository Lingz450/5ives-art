import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { X, ExternalLink } from 'lucide-react'

/**
 * Lightbox modal for full-size shoe image and details.
 * Props:
 *   item     - galleryData object or null (null = closed)
 *   onClose  - function to close the lightbox
 */
export default function Lightbox({ item, onClose }) {
  // Close on Escape key
  useEffect(() => {
    if (!item) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    // Lock body scroll
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative bg-[#111111] border border-[#1f1f1f] rounded-sm w-full max-w-3xl
                         max-h-[90vh] overflow-y-auto pointer-events-auto shadow-[0_0_60px_rgba(34,197,94,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 text-white/60 hover:text-white
                           bg-black/50 hover:bg-black/80 rounded-full p-1.5 transition-all duration-150"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image */}
                <div className="relative aspect-square md:aspect-auto">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  {item.sold && (
                    <div className="absolute top-4 left-4 bg-red-600 text-white font-body font-bold text-sm px-3 py-1.5 tracking-widest uppercase rounded-sm">
                      Sold
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col gap-4">
                  <div>
                    <h2 className="font-heading text-4xl tracking-wider text-white leading-none mb-2">
                      {item.name}
                    </h2>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="bg-brand-green/20 text-brand-green border border-brand-green/30 font-body text-xs px-2.5 py-1 rounded-sm tracking-wider">
                        {item.style}
                      </span>
                      <span className="bg-[#1f1f1f] text-white/60 font-body text-xs px-2.5 py-1 rounded-sm tracking-wider">
                        {item.baseShoe}
                      </span>
                    </div>
                    <p className="font-body text-sm text-white/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="border-t border-[#1f1f1f] pt-4">
                    <p className="font-body text-xs text-white/30 uppercase tracking-widest mb-1">
                      Price
                    </p>
                    <p className="font-heading text-3xl text-white">
                      {item.price != null ? `£${item.price}` : 'Price on Request'}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col gap-3 mt-auto">
                    {!item.sold ? (
                      <Link
                        to={`/commission?design=${encodeURIComponent(item.name)}`}
                        onClick={onClose}
                        className="w-full bg-brand-green hover:bg-brand-green-dark text-black font-body font-bold
                                   text-sm px-6 py-3 tracking-widest uppercase text-center
                                   transition-colors duration-200 rounded-sm flex items-center justify-center gap-2"
                      >
                        <ExternalLink size={14} />
                        Request Similar
                      </Link>
                    ) : (
                      <div className="w-full bg-red-600/20 text-red-400 border border-red-600/30
                                      font-body font-semibold text-sm px-6 py-3 tracking-widest uppercase
                                      text-center rounded-sm">
                        This design is sold
                      </div>
                    )}
                    <button
                      onClick={onClose}
                      className="w-full border border-white/20 text-white/60 hover:text-white hover:border-white/40
                                 font-body text-sm px-6 py-3 tracking-widest uppercase text-center
                                 transition-colors duration-200 rounded-sm"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
