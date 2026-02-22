import { useState, useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import emailjs from '@emailjs/browser'
import { ArrowLeft, ArrowRight, CheckCircle, Upload, X, AlertCircle } from 'lucide-react'
import StepIndicator from '../components/StepIndicator'
import ShoeVisualizer from '../components/ShoeVisualizer'
import { COLOUR_PALETTE } from '../components/ShoeVisualizer'
import { getUsSize, getUkSizeOptions } from '../utils/ukToUsSizeChart'

// CLIENT: Sign up at emailjs.com and fill in your .env file with these values
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

// CLIENT: Replace with your actual contact email
const CONTACT_EMAIL = 'hello@5ivesart.com' // CLIENT: update this email address

const STEPS = ['Your Design', 'Size & Details', 'Contact']

const BASE_SHOES = ['Air Force 1', 'Jordan 1', 'Jordan 4', 'Nike Dunk', 'Yeezy', 'Other']
const STYLE_THEMES = [
  'Cartoon & Pop Art',
  'Floral & Botanical',
  'Abstract Paint',
  'Luxury & Drip',
  'Sports & Culture',
  'Other',
]
const SHOE_PARTS = [
  'Toe Box',
  'Swoosh / Side Panel',
  'Heel',
  'Tongue',
  'Laces',
  'Collar',
  'Eyestay',
]
const HOW_HEARD = ['Instagram', 'TikTok', 'WhatsApp', 'Word of Mouth', 'Google', 'Other']

function generateRef() {
  return `5A-${Math.floor(10000 + Math.random() * 90000)}`
}

// ── Small reusable field components ────────────────────────────────────────

function Label({ children, required }) {
  return (
    <label className="font-body text-sm font-semibold text-white/90 mb-1.5 block">
      {children}
      {required && <span className="text-brand-green ml-1">*</span>}
    </label>
  )
}

function Input({ className = '', error, ...props }) {
  return (
    <input
      className={`w-full bg-[#0a0a0a] border ${error ? 'border-red-500' : 'border-[#1f1f1f]'} text-white font-body text-sm
                 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-green
                 placeholder-white/25 transition-colors duration-150 ${className}`}
      {...props}
    />
  )
}

function Textarea({ error, ...props }) {
  return (
    <textarea
      className={`w-full bg-[#0a0a0a] border ${error ? 'border-red-500' : 'border-[#1f1f1f]'} text-white font-body text-sm
                 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-green
                 placeholder-white/25 transition-colors duration-150 resize-none`}
      rows={4}
      {...props}
    />
  )
}

function Select({ error, children, ...props }) {
  return (
    <select
      className={`w-full bg-[#0a0a0a] border ${error ? 'border-red-500' : 'border-[#1f1f1f]'} text-white font-body text-sm
                 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-green
                 transition-colors duration-150 appearance-none cursor-pointer`}
      {...props}
    >
      {children}
    </select>
  )
}

function ErrorMsg({ msg }) {
  if (!msg) return null
  return <p className="font-body text-xs text-red-400 mt-1.5">{msg}</p>
}

// ── Step 1 — Your Design ────────────────────────────────────────────────────

function Step1({
  data, onChange,
  selectedZones, onZonesChange,
  selectedColors, onColorsChange,
  addText, onAddTextChange,
  initialsText, onInitialsChange,
  errors,
}) {
  const handlePartToggle = (part) => {
    const next = data.selectedParts.includes(part)
      ? data.selectedParts.filter((p) => p !== part)
      : [...data.selectedParts, part]
    onChange('selectedParts', next)
  }

  const handleStyleToggle = (style) => {
    const next = data.styleThemes.includes(style)
      ? data.styleThemes.filter((s) => s !== style)
      : [...data.styleThemes, style]
    onChange('styleThemes', next)
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || [])
    const valid = files.filter((f) => {
      if (!['image/png', 'image/jpeg', 'image/jpg'].includes(f.type)) return false
      if (f.size > 5 * 1024 * 1024) return false
      return true
    })
    // Max 3 total
    const combined = [...data.refImages, ...valid].slice(0, 3)
    onChange('refImages', combined)
    // Reset input
    e.target.value = ''
  }

  const removeImage = (idx) => {
    onChange('refImages', data.refImages.filter((_, i) => i !== idx))
  }

  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.25 }}
      className="space-y-8"
    >
      {/* Shoe Visualizer */}
      <ShoeVisualizer
        selectedZones={selectedZones}
        selectedColors={selectedColors}
        onZonesChange={onZonesChange}
        onColorsChange={onColorsChange}
        addText={addText}
        onAddTextChange={onAddTextChange}
        initialsText={initialsText}
        onInitialsChange={onInitialsChange}
      />

      {/* Shoe Parts checkboxes (also shows visualizer selections) */}
      <div>
        <Label required>Selected Shoe Parts</Label>
        <p className="font-body text-xs text-white/40 mb-3">
          Auto-filled from the builder above, or select manually below.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {SHOE_PARTS.map((part) => {
            const checked = data.selectedParts.includes(part)
            return (
              <label
                key={part}
                className={`flex items-center gap-2.5 cursor-pointer font-body text-sm px-3 py-2.5 rounded-sm
                           border transition-all duration-150 ${
                  checked
                    ? 'border-brand-green bg-brand-green/10 text-brand-green'
                    : 'border-[#1f1f1f] text-white/60 hover:border-white/30'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => handlePartToggle(part)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 flex-shrink-0 border rounded-sm flex items-center justify-center ${
                    checked ? 'border-brand-green bg-brand-green' : 'border-white/30'
                  }`}
                >
                  {checked && (
                    <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                      <path d="M2 6l3 3 5-5" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                {part}
              </label>
            )
          })}
        </div>
        {errors.selectedParts && <ErrorMsg msg={errors.selectedParts} />}
      </div>

      {/* Chosen colours */}
      <div>
        <Label>Chosen Colours</Label>
        <p className="font-body text-xs text-white/40 mb-3">
          Synced from the builder. Select more or fewer here.
        </p>
        <div className="grid grid-cols-10 gap-2">
          {COLOUR_PALETTE.map((c) => {
            const isSelected = selectedColors.has(c.hex)
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  const next = new Set(selectedColors)
                  if (next.has(c.hex)) next.delete(c.hex)
                  else next.add(c.hex)
                  onColorsChange(next)
                }}
                title={c.label}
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
      </div>

      {/* Design description */}
      <div>
        <Label required>Describe Your Design</Label>
        <Textarea
          value={data.description}
          onChange={(e) => onChange('description', e.target.value)}
          placeholder="Tell us your vision, theme, references, anything helps! E.g. 'I want an Afrofuturism theme with gold accents on a black Jordan 1'"
          error={errors.description}
        />
        {errors.description && <ErrorMsg msg={errors.description} />}
      </div>

      {/* Reference image uploads */}
      <div>
        <Label>Upload Reference Images</Label>
        <p className="font-body text-xs text-white/40 mb-3">
          Up to 3 images (PNG/JPG, max 5MB each). Optional but super helpful!
        </p>

        {/* Upload button */}
        {data.refImages.length < 3 && (
          <label className="flex items-center gap-3 cursor-pointer border border-dashed border-[#1f1f1f]
                            hover:border-brand-green/50 transition-colors duration-200 rounded-sm
                            px-4 py-4 mb-3 group">
            <Upload size={18} className="text-white/30 group-hover:text-brand-green transition-colors" />
            <span className="font-body text-sm text-white/40 group-hover:text-white/60 transition-colors">
              Click to upload ({3 - data.refImages.length} remaining)
            </span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              multiple
              onChange={handleImageUpload}
              className="sr-only"
            />
          </label>
        )}

        {/* Thumbnails */}
        {data.refImages.length > 0 && (
          <div className="flex gap-3 flex-wrap">
            {data.refImages.map((file, idx) => (
              <div key={idx} className="relative group w-20 h-20 rounded-sm overflow-hidden border border-[#1f1f1f]">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Reference ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute inset-0 flex items-center justify-center
                             bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={16} className="text-white" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Base Shoe */}
      <div>
        <Label required>Base Shoe</Label>
        <div className="relative">
          <Select
            value={data.baseShoe}
            onChange={(e) => onChange('baseShoe', e.target.value)}
            error={errors.baseShoe}
          >
            <option value="">Select a base shoe...</option>
            {BASE_SHOES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </Select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/30">
            ▾
          </div>
        </div>
        {data.baseShoe === 'Other' && (
          <div className="mt-2">
            <Input
              placeholder="Please specify the shoe model..."
              value={data.baseShoeOther}
              onChange={(e) => onChange('baseShoeOther', e.target.value)}
            />
          </div>
        )}
        {errors.baseShoe && <ErrorMsg msg={errors.baseShoe} />}
      </div>

      {/* Style / Theme checkboxes */}
      <div>
        <Label required>Style / Theme</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {STYLE_THEMES.map((style) => {
            const checked = data.styleThemes.includes(style)
            return (
              <label
                key={style}
                className={`flex items-center gap-2.5 cursor-pointer font-body text-sm px-3 py-2.5 rounded-sm
                           border transition-all duration-150 ${
                  checked
                    ? 'border-brand-green bg-brand-green/10 text-brand-green'
                    : 'border-[#1f1f1f] text-white/60 hover:border-white/30'
                }`}
              >
                <input type="checkbox" checked={checked} onChange={() => handleStyleToggle(style)} className="sr-only" />
                <span className={`w-4 h-4 flex-shrink-0 border rounded-sm flex items-center justify-center ${checked ? 'border-brand-green bg-brand-green' : 'border-white/30'}`}>
                  {checked && (
                    <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                      <path d="M2 6l3 3 5-5" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                {style}
              </label>
            )
          })}
        </div>
        {errors.styleThemes && <ErrorMsg msg={errors.styleThemes} />}
      </div>
    </motion.div>
  )
}

// ── Step 2 — Size & Details ─────────────────────────────────────────────────

function Step2({ data, onChange, errors }) {
  const ukSizes = getUkSizeOptions()
  const usSize = data.ukSize ? getUsSize(data.ukSize, data.gender === "Women's" ? 'women' : 'men') : '—'

  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.25 }}
      className="space-y-8"
    >
      {/* Shoe Size */}
      <div>
        <Label required>Shoe Size</Label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="font-body text-xs text-white/40 mb-1.5">UK Size</p>
            <div className="relative">
              <Select
                value={data.ukSize}
                onChange={(e) => onChange('ukSize', e.target.value)}
                error={errors.ukSize}
              >
                <option value="">UK Size...</option>
                {ukSizes.map((s) => (
                  <option key={s} value={s}>UK {s}</option>
                ))}
              </Select>
              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/30">▾</div>
            </div>
          </div>
          <div>
            <p className="font-body text-xs text-white/40 mb-1.5">US Size (auto)</p>
            <div className="flex items-center h-[46px] bg-[#0a0a0a] border border-[#1f1f1f] px-4 rounded-sm">
              <span className="font-body text-sm text-white/50">
                {data.ukSize ? `US ${usSize}` : 'Select UK size first'}
              </span>
            </div>
          </div>
        </div>
        {errors.ukSize && <ErrorMsg msg={errors.ukSize} />}
      </div>

      {/* Gender */}
      <div>
        <Label required>Gender</Label>
        <div className="flex flex-wrap gap-3">
          {["Men's", "Women's", "Kids'", 'Unisex'].map((g) => (
            <label
              key={g}
              className={`flex items-center gap-2 cursor-pointer font-body text-sm px-4 py-2.5 rounded-sm
                         border transition-all duration-150 ${
                data.gender === g
                  ? 'border-brand-green bg-brand-green/10 text-brand-green'
                  : 'border-[#1f1f1f] text-white/60 hover:border-white/30'
              }`}
            >
              <input type="radio" name="gender" value={g} checked={data.gender === g} onChange={() => onChange('gender', g)} className="sr-only" />
              {g}
            </label>
          ))}
        </div>
        {errors.gender && <ErrorMsg msg={errors.gender} />}
      </div>

      {/* Gift toggle */}
      <div>
        <Label>Is This a Gift?</Label>
        <div className="flex gap-3 mb-3">
          {['Yes', 'No'].map((opt) => (
            <label
              key={opt}
              className={`flex items-center gap-2 cursor-pointer font-body text-sm px-5 py-2.5 rounded-sm
                         border transition-all duration-150 ${
                data.isGift === opt
                  ? 'border-brand-green bg-brand-green/10 text-brand-green'
                  : 'border-[#1f1f1f] text-white/60 hover:border-white/30'
              }`}
            >
              <input type="radio" name="isGift" value={opt} checked={data.isGift === opt} onChange={() => onChange('isGift', opt)} className="sr-only" />
              {opt}
            </label>
          ))}
        </div>
        <AnimatePresence>
          {data.isGift === 'Yes' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <Input
                placeholder="Recipient's name (optional)"
                value={data.recipientName}
                onChange={(e) => onChange('recipientName', e.target.value)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* How did you hear */}
      <div>
        <Label>How Did You Hear About Us?</Label>
        <div className="relative">
          <Select value={data.howHeard} onChange={(e) => onChange('howHeard', e.target.value)}>
            <option value="">Select an option...</option>
            {HOW_HEARD.map((h) => (
              <option key={h} value={h}>{h}</option>
            ))}
          </Select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/30">▾</div>
        </div>
      </div>
    </motion.div>
  )
}

// ── Step 3 — Contact Details ────────────────────────────────────────────────

function Step3({ data, onChange, errors }) {
  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <Label required>Full Name</Label>
          <Input
            type="text"
            placeholder="Your full name"
            value={data.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            error={errors.fullName}
          />
          {errors.fullName && <ErrorMsg msg={errors.fullName} />}
        </div>
        <div>
          <Label required>Email Address</Label>
          <Input
            type="email"
            placeholder="your@email.com"
            value={data.email}
            onChange={(e) => onChange('email', e.target.value)}
            error={errors.email}
          />
          {errors.email && <ErrorMsg msg={errors.email} />}
        </div>
      </div>

      <div>
        <Label>Phone Number</Label>
        <Input
          type="tel"
          placeholder="+44 7000 000000"
          value={data.phone}
          onChange={(e) => onChange('phone', e.target.value)}
        />
        <p className="font-body text-xs text-white/30 mt-1.5">
          WhatsApp number preferred for faster communication.
        </p>
      </div>

      {/* Preferred contact */}
      <div>
        <Label>Preferred Contact Method</Label>
        <div className="flex gap-3">
          {['Email', 'WhatsApp'].map((method) => (
            <label
              key={method}
              className={`flex items-center gap-2 cursor-pointer font-body text-sm px-5 py-2.5 rounded-sm
                         border transition-all duration-150 ${
                data.preferredContact === method
                  ? 'border-brand-green bg-brand-green/10 text-brand-green'
                  : 'border-[#1f1f1f] text-white/60 hover:border-white/30'
              }`}
            >
              <input
                type="radio"
                name="preferredContact"
                value={method}
                checked={data.preferredContact === method}
                onChange={() => onChange('preferredContact', method)}
                className="sr-only"
              />
              {method}
            </label>
          ))}
        </div>
      </div>

      {/* Additional notes */}
      <div>
        <Label>Any Additional Notes?</Label>
        <Textarea
          placeholder="Anything else you'd like us to know..."
          value={data.additionalNotes}
          onChange={(e) => onChange('additionalNotes', e.target.value)}
          rows={3}
        />
      </div>

      {/* Terms checkbox */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer group">
          <div
            className={`mt-0.5 w-5 h-5 flex-shrink-0 border-2 rounded-sm flex items-center justify-center
                       transition-all duration-150 ${
              data.agreedTerms
                ? 'border-brand-green bg-brand-green'
                : 'border-white/30 group-hover:border-brand-green/50'
            }`}
            onClick={() => onChange('agreedTerms', !data.agreedTerms)}
          >
            {data.agreedTerms && (
              <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                <path d="M2 6l3 3 5-5" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <input
            type="checkbox"
            checked={data.agreedTerms}
            onChange={() => onChange('agreedTerms', !data.agreedTerms)}
            className="sr-only"
          />
          <span className="font-body text-sm text-white/60 leading-relaxed">
            I understand this is a custom order and{' '}
            <span className="text-white/90">deposits are non-refundable</span>{' '}
            once work has commenced. 5ives Art will confirm all details before requesting any payment.
          </span>
        </label>
        {errors.agreedTerms && <ErrorMsg msg={errors.agreedTerms} />}
      </div>
    </motion.div>
  )
}

// ── Success Screen ───────────────────────────────────────────────────────────

function SuccessScreen({ refNumber }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center text-center py-24 px-4 min-h-[60vh]"
    >
      {/* Checkmark animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
        className="w-24 h-24 rounded-full bg-brand-green/20 border-2 border-brand-green
                   flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(34,197,94,0.4)]"
      >
        <CheckCircle size={48} className="text-brand-green" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4 max-w-lg"
      >
        <h1 className="font-heading text-6xl sm:text-7xl text-white">
          COMMISSION RECEIVED!
        </h1>
        <p className="font-body text-white/60 text-lg leading-relaxed">
          We'll review your request and get back to you within 24–48 hours.
        </p>
        <div className="inline-block bg-brand-green/10 border border-brand-green/30 px-6 py-3 rounded-sm my-4">
          <p className="font-body text-xs text-white/40 uppercase tracking-widest mb-0.5">
            Your Reference Number
          </p>
          <p className="font-heading text-3xl text-brand-green tracking-widest">
            {refNumber}
          </p>
        </div>
        <p className="font-body text-sm text-white/40">
          Keep this reference number for your records.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-wrap gap-4 mt-10 justify-center"
      >
        <Link
          to="/"
          className="border border-white/25 hover:border-white text-white/70 hover:text-white
                     font-body font-semibold text-sm px-8 py-4 tracking-widest uppercase
                     transition-all duration-200 rounded-sm flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        <Link
          to="/gallery"
          className="bg-brand-green hover:bg-brand-green-dark text-black font-body font-bold
                     text-sm px-8 py-4 tracking-widest uppercase transition-colors duration-200
                     rounded-sm flex items-center gap-2"
        >
          View Gallery
          <ArrowRight size={16} />
        </Link>
      </motion.div>
    </motion.div>
  )
}

// ── Main Commission Page ─────────────────────────────────────────────────────

const initialStep1 = {
  selectedParts: [],
  description: '',
  refImages: [],
  baseShoe: '',
  baseShoeOther: '',
  styleThemes: [],
}

const initialStep2 = {
  ukSize: '',
  gender: '',
  isGift: 'No',
  recipientName: '',
  howHeard: '',
}

const initialStep3 = {
  fullName: '',
  email: '',
  phone: '',
  preferredContact: 'Email',
  additionalNotes: '',
  agreedTerms: false,
}

export default function Commission() {
  const [searchParams] = useSearchParams()
  const preFilledDesign = searchParams.get('design') || ''

  const [currentStep, setCurrentStep] = useState(1)
  const [step1Data, setStep1Data] = useState({ ...initialStep1, description: preFilledDesign ? `Similar to: ${preFilledDesign}` : '' })
  const [step2Data, setStep2Data] = useState(initialStep2)
  const [step3Data, setStep3Data] = useState(initialStep3)

  // Visualizer state (shared with form)
  const [selectedZones, setSelectedZones] = useState(new Set())
  const [selectedColors, setSelectedColors] = useState(new Set())
  const [addText, setAddText] = useState(false)
  const [initialsText, setInitialsText] = useState('')

  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [success, setSuccess] = useState(false)
  const [refNumber] = useState(generateRef)

  const formRef = useRef(null)

  // Sync visualizer zones → step1 selectedParts
  useEffect(() => {
    const zoneToPartMap = {
      'toe-box': 'Toe Box',
      'side-panel': 'Swoosh / Side Panel',
      'heel': 'Heel',
      'tongue': 'Tongue',
      'laces': 'Laces',
      'collar': 'Collar',
      'eyestay': 'Eyestay',
    }
    const parts = [...selectedZones].map((id) => zoneToPartMap[id]).filter(Boolean)
    setStep1Data((prev) => ({ ...prev, selectedParts: parts }))
  }, [selectedZones])

  const updateStep1 = (key, value) => setStep1Data((prev) => ({ ...prev, [key]: value }))
  const updateStep2 = (key, value) => setStep2Data((prev) => ({ ...prev, [key]: value }))
  const updateStep3 = (key, value) => setStep3Data((prev) => ({ ...prev, [key]: value }))

  // ── Validation ──
  const validateStep = (step) => {
    const errs = {}
    if (step === 1) {
      if (step1Data.selectedParts.length === 0) errs.selectedParts = 'Please select at least one shoe part.'
      if (!step1Data.description.trim()) errs.description = 'Please describe your design.'
      if (!step1Data.baseShoe) errs.baseShoe = 'Please select a base shoe.'
      if (step1Data.styleThemes.length === 0) errs.styleThemes = 'Please select at least one style or theme.'
    }
    if (step === 2) {
      if (!step2Data.ukSize) errs.ukSize = 'Please select your shoe size.'
      if (!step2Data.gender) errs.gender = 'Please select a gender option.'
    }
    if (step === 3) {
      if (!step3Data.fullName.trim()) errs.fullName = 'Full name is required.'
      if (!step3Data.email.trim()) {
        errs.email = 'Email address is required.'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(step3Data.email)) {
        errs.email = 'Please enter a valid email address.'
      }
      if (!step3Data.agreedTerms) errs.agreedTerms = 'Please agree to the terms before submitting.'
    }
    return errs
  }

  const handleNext = () => {
    const errs = validateStep(currentStep)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setCurrentStep((s) => s + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    setErrors({})
    setCurrentStep((s) => s - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ── Form submission via EmailJS ──
  const handleSubmit = async () => {
    const errs = validateStep(3)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setSubmitting(true)
    setSubmitError('')

    const colorNames = [...selectedColors]
      .map((hex) => {
        const c = COLOUR_PALETTE.find((c) => c.hex === hex)
        return c ? c.label : hex
      })
      .join(', ')

    const templateParams = {
      from_name:        step3Data.fullName,
      from_email:       step3Data.email,
      phone:            step3Data.phone || 'Not provided',
      preferred_contact: step3Data.preferredContact,
      base_shoe:        step1Data.baseShoe === 'Other' ? `Other: ${step1Data.baseShoeOther}` : step1Data.baseShoe,
      shoe_size_uk:     step2Data.ukSize ? `UK ${step2Data.ukSize}` : 'Not specified',
      shoe_size_us:     step2Data.ukSize ? `US ${getUsSize(step2Data.ukSize, step2Data.gender === "Women's" ? 'women' : 'men')}` : 'Not specified',
      gender:           step2Data.gender || 'Not specified',
      selected_parts:   step1Data.selectedParts.join(', ') || 'Not specified',
      chosen_colors:    colorNames || 'Not specified',
      text_initials:    addText ? initialsText || 'Yes (no text entered)' : 'No',
      style_theme:      step1Data.styleThemes.join(', ') || 'Not specified',
      description:      step1Data.description,
      is_gift:          step2Data.isGift,
      recipient_name:   step2Data.isGift === 'Yes' && step2Data.recipientName ? step2Data.recipientName : 'N/A',
      referral_source:  step2Data.howHeard || 'Not specified',
      additional_notes: step3Data.additionalNotes || 'None',
      reference_number: refNumber,
    }

    try {
      // CLIENT: Sign up at emailjs.com and fill in .env variables
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      setSuccess(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setSubmitError(`Something went wrong. Please email us directly at ${CONTACT_EMAIL}`)
    } finally {
      setSubmitting(false)
    }
  }

  // ── Render ──
  if (success) {
    return (
      <>
        <Helmet>
          <title>Commission Received | 5ives Art</title>
        </Helmet>
        <div className="min-h-screen bg-[#0a0a0a] pt-20">
          <div className="max-w-3xl mx-auto px-4">
            <SuccessScreen refNumber={refNumber} />
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Helmet>
        <title>Place a Commission | 5ives Art</title>
        <meta
          name="description"
          content="Place a custom shoe commission with 5ives Art. Fill in your design brief, size, and contact details. We'll get back to you within 24–48 hours."
        />
      </Helmet>

      {/* Page header */}
      <section className="pt-32 pb-16 bg-[#0a0a0a] border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-body text-xs tracking-[0.3em] text-brand-green uppercase mb-3 inline-block">
              Custom Orders
            </span>
            <h1 className="font-heading text-6xl sm:text-7xl lg:text-8xl text-white leading-none mb-4">
              PLACE YOUR<br />COMMISSION
            </h1>
            <p className="font-body text-white/50 text-lg max-w-2xl">
              Fill in the form below to start your custom order. We'll review
              and get back to you within 24–48 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Step indicator */}
          <div className="mb-12">
            <StepIndicator currentStep={currentStep} steps={STEPS} />
          </div>

          {/* Step content */}
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <Step1
                key="step1"
                data={step1Data}
                onChange={updateStep1}
                selectedZones={selectedZones}
                onZonesChange={setSelectedZones}
                selectedColors={selectedColors}
                onColorsChange={setSelectedColors}
                addText={addText}
                onAddTextChange={setAddText}
                initialsText={initialsText}
                onInitialsChange={setInitialsText}
                errors={errors}
              />
            )}
            {currentStep === 2 && (
              <Step2
                key="step2"
                data={step2Data}
                onChange={updateStep2}
                errors={errors}
              />
            )}
            {currentStep === 3 && (
              <Step3
                key="step3"
                data={step3Data}
                onChange={updateStep3}
                errors={errors}
              />
            )}
          </AnimatePresence>

          {/* Submit error */}
          {submitError && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex items-start gap-3 bg-red-900/20 border border-red-500/30
                         text-red-400 font-body text-sm px-4 py-3 rounded-sm"
            >
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              {submitError}
            </motion.div>
          )}

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-[#1f1f1f]">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 font-body text-sm tracking-wider uppercase px-6 py-3
                         border rounded-sm transition-all duration-200 ${
                currentStep === 1
                  ? 'border-white/10 text-white/20 cursor-not-allowed'
                  : 'border-white/25 text-white/60 hover:border-white hover:text-white'
              }`}
            >
              <ArrowLeft size={16} />
              Back
            </button>

            {currentStep < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 bg-brand-green hover:bg-brand-green-dark text-black
                           font-body font-bold text-sm tracking-widest uppercase px-8 py-3
                           transition-colors duration-200 rounded-sm"
              >
                Next
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className={`flex items-center gap-2 font-body font-bold text-sm tracking-widest uppercase
                           px-8 py-3 transition-all duration-200 rounded-sm ${
                  submitting
                    ? 'bg-brand-green/50 text-black/50 cursor-not-allowed'
                    : 'bg-brand-green hover:bg-brand-green-dark text-black hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]'
                }`}
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Submit Commission
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
