import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// The 7 customisable zones
const ZONES = [
  { id: 'toe-box',    label: 'Toe Box',         x: 38,  y: 130, w: 90,  h: 55  },
  { id: 'side-panel', label: 'Swoosh / Side Panel', x: 120, y: 110, w: 130, h: 55  },
  { id: 'heel',       label: 'Heel',             x: 295, y: 115, w: 65,  h: 65  },
  { id: 'tongue',     label: 'Tongue',           x: 165, y: 55,  w: 55,  h: 65  },
  { id: 'laces',      label: 'Laces',            x: 160, y: 60,  w: 65,  h: 50  },
  { id: 'collar',     label: 'Collar',           x: 245, y: 120, w: 60,  h: 50  },
  { id: 'eyestay',    label: 'Eyestay',          x: 130, y: 80,  w: 90,  h: 40  },
]

// 20 common custom shoe colours
export const COLOUR_PALETTE = [
  { id: 'black',       hex: '#000000', label: 'Black'        },
  { id: 'white',       hex: '#FFFFFF', label: 'White'        },
  { id: 'red',         hex: '#EF4444', label: 'Red'          },
  { id: 'orange',      hex: '#F97316', label: 'Orange'       },
  { id: 'yellow',      hex: '#EAB308', label: 'Yellow'       },
  { id: 'lime',        hex: '#84CC16', label: 'Lime'         },
  { id: 'green',       hex: '#22C55E', label: 'Green'        },
  { id: 'emerald',     hex: '#10B981', label: 'Emerald'      },
  { id: 'teal',        hex: '#14B8A6', label: 'Teal'         },
  { id: 'cyan',        hex: '#06B6D4', label: 'Cyan'         },
  { id: 'sky',         hex: '#38BDF8', label: 'Sky Blue'     },
  { id: 'blue',        hex: '#3B82F6', label: 'Blue'         },
  { id: 'indigo',      hex: '#6366F1', label: 'Indigo'       },
  { id: 'purple',      hex: '#A855F7', label: 'Purple'       },
  { id: 'pink',        hex: '#EC4899', label: 'Pink'         },
  { id: 'rose',        hex: '#F43F5E', label: 'Rose'         },
  { id: 'brown',       hex: '#92400E', label: 'Brown'        },
  { id: 'gold',        hex: '#FBB033', label: 'Gold'         },
  { id: 'silver',      hex: '#CBD5E1', label: 'Silver'       },
  { id: 'navy',        hex: '#1E3A5F', label: 'Navy'         },
]

/**
 * ShoeVisualizer — interactive shoe diagram with clickable zones and colour palette.
 *
 * Props:
 *   selectedZones  - Set of zone IDs currently selected
 *   selectedColors - Set of colour hex values currently selected
 *   onZonesChange  - callback(newSet: Set)
 *   onColorsChange - callback(newSet: Set)
 *   addText        - boolean, whether text/initials toggle is ON
 *   onAddTextChange - callback(bool)
 *   initialsText   - string, current text/initials
 *   onInitialsChange - callback(string)
 */
export default function ShoeVisualizer({
  selectedZones,
  selectedColors,
  onZonesChange,
  onColorsChange,
  addText,
  onAddTextChange,
  initialsText,
  onInitialsChange,
}) {
  const [tooltip, setTooltip] = useState(null) // { label, x, y }

  const toggleZone = (zoneId) => {
    const next = new Set(selectedZones)
    if (next.has(zoneId)) {
      next.delete(zoneId)
    } else {
      next.add(zoneId)
    }
    onZonesChange(next)
  }

  const toggleColor = (hex) => {
    const next = new Set(selectedColors)
    if (next.has(hex)) {
      next.delete(hex)
    } else {
      next.add(hex)
    }
    onColorsChange(next)
  }

  return (
    <div className="bg-[#111111] border border-[#1f1f1f] rounded-sm p-6 space-y-8">
      <div>
        <h2 className="font-heading text-3xl tracking-widest text-white mb-1">
          BUILD YOUR VISION
        </h2>
        <p className="font-body text-sm text-white/50">
          Click any zone on the shoe to select it, then pick your colours below.
          Your selections auto-fill the form.
        </p>
      </div>

      {/* Shoe diagram SVG */}
      <div className="relative w-full max-w-lg mx-auto select-none">
        <svg
          viewBox="0 0 400 220"
          className="w-full h-auto"
          style={{ filter: 'drop-shadow(0 0 30px rgba(34,197,94,0.12))' }}
        >
          {/* ── Shoe silhouette (non-interactive base shape) ── */}
          {/* Sole */}
          <ellipse cx="198" cy="198" rx="160" ry="16" fill="#0d0d0d" />
          {/* Main upper */}
          <path
            d="M45 182 Q55 130 100 108 Q145 88 200 92 Q255 96 295 114 Q335 132 348 165 Q352 182 338 192 Q220 202 45 182Z"
            fill="#1a1a1a"
            stroke="#2a2a2a"
            strokeWidth="1.5"
          />

          {/* ── Clickable zones ── */}
          {/* Toe Box */}
          <ZoneRect
            zone={ZONES[0]}
            selected={selectedZones.has(ZONES[0].id)}
            onToggle={toggleZone}
            onTooltip={setTooltip}
            // Approximate clipping path for toe area
            path="M45 182 Q50 148 80 128 Q110 112 148 112 L152 180 Q100 188 45 182Z"
          />
          {/* Side Panel */}
          <ZoneRect
            zone={ZONES[1]}
            selected={selectedZones.has(ZONES[1].id)}
            onToggle={toggleZone}
            onTooltip={setTooltip}
            path="M148 112 Q175 100 220 98 Q260 96 280 108 Q270 148 250 158 Q210 165 162 162 L152 180 Q150 148 148 112Z"
          />
          {/* Heel */}
          <ZoneRect
            zone={ZONES[2]}
            selected={selectedZones.has(ZONES[2].id)}
            onToggle={toggleZone}
            onTooltip={setTooltip}
            path="M280 108 Q310 118 335 138 Q348 158 338 192 L295 192 Q280 175 278 155 Q277 130 280 108Z"
          />
          {/* Tongue */}
          <ZoneRect
            zone={ZONES[3]}
            selected={selectedZones.has(ZONES[3].id)}
            onToggle={toggleZone}
            onTooltip={setTooltip}
            path="M168 96 Q185 80 210 88 Q218 100 215 122 Q200 128 182 124 Q168 116 168 96Z"
          />
          {/* Laces (shown as small interactive strip) */}
          <ZoneRect
            zone={ZONES[4]}
            selected={selectedZones.has(ZONES[4].id)}
            onToggle={toggleZone}
            onTooltip={setTooltip}
            path="M168 96 Q185 80 210 88 Q218 100 215 122 Q200 128 182 124 Q168 116 168 96Z"
            opacity={0} // overlapping with tongue — clickable area handled differently below
          />
          {/* Lace lines */}
          {[100, 108, 116].map((y) => (
            <line
              key={y}
              x1="174" y1={y} x2="208" y2={y}
              stroke={selectedZones.has('laces') ? '#22c55e' : '#333'}
              strokeWidth="2"
              strokeLinecap="round"
              className="pointer-events-none"
            />
          ))}
          {/* Collar */}
          <ZoneRect
            zone={ZONES[5]}
            selected={selectedZones.has(ZONES[5].id)}
            onToggle={toggleZone}
            onTooltip={setTooltip}
            path="M235 148 Q260 140 290 145 Q305 160 300 180 Q270 186 240 182 Q232 168 235 148Z"
          />
          {/* Eyestay */}
          <ZoneRect
            zone={ZONES[6]}
            selected={selectedZones.has(ZONES[6].id)}
            onToggle={toggleZone}
            onTooltip={setTooltip}
            path="M155 112 Q175 96 215 94 Q232 96 240 108 Q225 120 205 124 Q178 128 155 120Z"
          />

          {/* Zone labels — always visible, non-interactive */}
          {ZONES.map((z) => (
            <text
              key={`lbl-${z.id}`}
              x={z.x + z.w / 2}
              y={z.y + z.h / 2 + 4}
              textAnchor="middle"
              fontSize="7"
              fill={selectedZones.has(z.id) ? '#22c55e' : '#555'}
              fontFamily="Inter, sans-serif"
              className="pointer-events-none select-none"
            >
              {z.label}
            </text>
          ))}
        </svg>

        {/* Tooltip */}
        <AnimatePresence>
          {tooltip && (
            <motion.div
              key="tip"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute top-2 left-1/2 -translate-x-1/2 bg-brand-green text-black
                         font-body text-xs font-bold px-3 py-1 rounded-sm shadow-lg pointer-events-none"
            >
              {tooltip}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Selected zones display */}
      {selectedZones.size > 0 && (
        <div className="flex flex-wrap gap-2">
          {[...selectedZones].map((id) => {
            const z = ZONES.find((z) => z.id === id)
            return (
              <span
                key={id}
                className="bg-brand-green/20 text-brand-green border border-brand-green/30
                           font-body text-xs px-3 py-1 rounded-sm flex items-center gap-2"
              >
                {z?.label}
                <button
                  onClick={() => toggleZone(id)}
                  className="text-brand-green/60 hover:text-brand-green leading-none"
                >
                  ×
                </button>
              </span>
            )
          })}
        </div>
      )}

      {/* Colour palette */}
      <div>
        <p className="font-body text-sm font-semibold text-white mb-3">
          Choose Colours
          <span className="text-white/40 font-normal ml-2">(select all that apply)</span>
        </p>
        <div className="grid grid-cols-10 gap-2">
          {COLOUR_PALETTE.map((c) => {
            const isSelected = selectedColors.has(c.hex)
            return (
              <button
                key={c.id}
                onClick={() => toggleColor(c.hex)}
                title={c.label}
                aria-label={c.label}
                className={`w-7 h-7 rounded-full border-2 transition-all duration-150 hover:scale-110 ${
                  isSelected
                    ? 'border-brand-green scale-110 shadow-[0_0_8px_rgba(34,197,94,0.6)]'
                    : 'border-transparent hover:border-white/30'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            )
          })}
        </div>

        {/* Selected colour pills */}
        {selectedColors.size > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {[...selectedColors].map((hex) => {
              const c = COLOUR_PALETTE.find((c) => c.hex === hex)
              return (
                <span
                  key={hex}
                  className="flex items-center gap-1.5 bg-[#1f1f1f] border border-white/10
                             font-body text-xs text-white/70 px-2.5 py-1 rounded-sm"
                >
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0 border border-white/20"
                    style={{ backgroundColor: hex }}
                  />
                  {c?.label ?? hex}
                  <button
                    onClick={() => toggleColor(hex)}
                    className="text-white/40 hover:text-white leading-none ml-0.5"
                  >
                    ×
                  </button>
                </span>
              )
            })}
          </div>
        )}
      </div>

      {/* Text / Initials toggle */}
      <div>
        <div className="flex items-center justify-between">
          <p className="font-body text-sm font-semibold text-white">
            Add Text or Initials?
          </p>
          <button
            onClick={() => onAddTextChange(!addText)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
              addText ? 'bg-brand-green' : 'bg-[#1f1f1f] border border-white/20'
            }`}
            aria-pressed={addText}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
                addText ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <AnimatePresence>
          {addText && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-3">
                <input
                  type="text"
                  value={initialsText}
                  onChange={(e) =>
                    onInitialsChange(e.target.value.slice(0, 10))
                  }
                  maxLength={10}
                  placeholder="Enter text or initials (max 10 chars)"
                  className="w-full bg-[#0a0a0a] border border-[#1f1f1f] text-white font-body text-sm
                             px-4 py-3 rounded-sm focus:outline-none focus:border-brand-green
                             placeholder-white/30 transition-colors"
                />
                <p className="font-body text-xs text-white/30 mt-1.5 text-right">
                  {initialsText.length}/10 characters
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ── Internal helper: a clickable zone rendered as an SVG path ──
function ZoneRect({ zone, selected, onToggle, onTooltip, path, opacity = 1 }) {
  return (
    <path
      d={path}
      fill={selected ? 'rgba(34,197,94,0.25)' : 'rgba(255,255,255,0.03)'}
      stroke={selected ? '#22c55e' : 'rgba(255,255,255,0.08)'}
      strokeWidth={selected ? 1.5 : 1}
      opacity={opacity === 0 ? 0 : 1}
      className="cursor-pointer transition-all duration-150"
      style={{ opacity }}
      onClick={() => {
        onToggle(zone.id)
        onTooltip(selected ? null : zone.label)
        setTimeout(() => onTooltip(null), 1200)
      }}
      onMouseEnter={() => !selected && onTooltip(zone.label)}
      onMouseLeave={() => onTooltip(null)}
    />
  )
}
