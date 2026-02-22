import { STYLES, BASE_SHOES } from '../data/galleryData'

/**
 * FilterBar — horizontal scrollable filter pills for the gallery.
 * Props:
 *   activeStyle    - currently selected style filter string
 *   activeBase     - currently selected base shoe filter string
 *   onStyleChange  - callback(style: string)
 *   onBaseChange   - callback(base: string)
 */
export default function FilterBar({ activeStyle, activeBase, onStyleChange, onBaseChange }) {
  return (
    <div className="space-y-4">
      {/* Style filters */}
      <div className="flex flex-col gap-2">
        <p className="font-body text-xs text-white/40 uppercase tracking-widest px-1">
          Style
        </p>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {STYLES.map((style) => (
            <FilterPill
              key={style}
              label={style}
              active={activeStyle === style}
              onClick={() => onStyleChange(style)}
            />
          ))}
        </div>
      </div>

      {/* Base shoe filters */}
      <div className="flex flex-col gap-2">
        <p className="font-body text-xs text-white/40 uppercase tracking-widest px-1">
          Base Shoe
        </p>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {BASE_SHOES.map((base) => (
            <FilterPill
              key={base}
              label={base}
              active={activeBase === base}
              onClick={() => onBaseChange(base)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function FilterPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        flex-shrink-0 font-body text-xs tracking-wider uppercase px-4 py-2 rounded-sm
        border transition-all duration-150 whitespace-nowrap
        ${
          active
            ? 'bg-brand-green text-black border-brand-green font-semibold'
            : 'bg-transparent text-white/60 border-white/20 hover:border-brand-green/50 hover:text-white'
        }
      `}
    >
      {label}
    </button>
  )
}
