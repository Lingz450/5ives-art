import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { galleryData } from '../data/galleryData'
import ShoeCard from '../components/ShoeCard'
import FilterBar from '../components/FilterBar'
import Lightbox from '../components/Lightbox'

// Skeleton card for loading state
function SkeletonCard() {
  return (
    <div className="bg-[#111111] border border-[#1f1f1f] rounded-sm overflow-hidden animate-pulse">
      <div className="aspect-square bg-[#1a1a1a]" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-[#1a1a1a] rounded w-2/3" />
        <div className="flex gap-2">
          <div className="h-5 bg-[#1a1a1a] rounded w-20" />
          <div className="h-5 bg-[#1a1a1a] rounded w-24" />
        </div>
        <div className="h-5 bg-[#1a1a1a] rounded w-1/2" />
      </div>
    </div>
  )
}

export default function Gallery() {
  const [activeStyle, setActiveStyle] = useState('All')
  const [activeBase, setActiveBase] = useState('All')
  const [lightboxItem, setLightboxItem] = useState(null)
  const [loading] = useState(false) // Would be true during an API fetch; false for local data

  // Client-side filtering
  const filtered = useMemo(() => {
    return galleryData.filter((item) => {
      const styleMatch = activeStyle === 'All' || item.style === activeStyle
      const baseMatch = activeBase === 'All' || item.baseShoe === activeBase
      return styleMatch && baseMatch
    })
  }, [activeStyle, activeBase])

  return (
    <>
      <Helmet>
        <title>Gallery | 5ives Art Custom Shoe Designs</title>
        <meta
          name="description"
          content="Browse 5ives Art's gallery of custom hand-painted shoes. Each pair is one of a kind — from abstract paint to floral botanical and more."
        />
      </Helmet>

      {/* Page header */}
      <section className="pt-32 pb-16 bg-[#0a0a0a] border-b border-[#1f1f1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-body text-xs tracking-[0.3em] text-brand-green uppercase mb-3 inline-block">
              Portfolio
            </span>
            <h1 className="font-heading text-7xl sm:text-8xl lg:text-9xl text-white leading-none mb-4">
              THE GALLERY
            </h1>
            <p className="font-body text-white/50 text-lg max-w-2xl">
              A showcase of past custom work. Each pair is one of a kind —
              hand-painted to order and never replicated.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter bar */}
      <section className="py-8 bg-[#0a0a0a] sticky top-16 z-30 border-b border-[#1f1f1f] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FilterBar
            activeStyle={activeStyle}
            activeBase={activeBase}
            onStyleChange={setActiveStyle}
            onBaseChange={setActiveBase}
          />
        </div>
      </section>

      {/* Gallery grid */}
      <section className="py-16 bg-[#0a0a0a] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Result count */}
          <div className="flex items-center justify-between mb-8">
            <p className="font-body text-sm text-white/40">
              {loading ? 'Loading...' : `${filtered.length} design${filtered.length !== 1 ? 's' : ''}`}
            </p>
            {(activeStyle !== 'All' || activeBase !== 'All') && (
              <button
                onClick={() => { setActiveStyle('All'); setActiveBase('All') }}
                className="font-body text-xs text-white/40 hover:text-brand-green tracking-wider
                           uppercase transition-colors duration-150"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Skeleton loaders */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {/* Results */}
          {!loading && filtered.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((item, i) => (
                <ShoeCard
                  key={item.id}
                  item={item}
                  index={i}
                  onClick={() => setLightboxItem(item)}
                />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <div className="text-6xl mb-6">👟</div>
              <h3 className="font-heading text-3xl text-white mb-3">
                NO DESIGNS FOUND
              </h3>
              <p className="font-body text-white/40 text-sm mb-6">
                No designs match your current filters.
              </p>
              <button
                onClick={() => { setActiveStyle('All'); setActiveBase('All') }}
                className="bg-brand-green hover:bg-brand-green-dark text-black font-body font-bold
                           text-sm px-6 py-3 tracking-widest uppercase transition-colors duration-200 rounded-sm"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  )
}
