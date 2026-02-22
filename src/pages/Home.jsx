import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { galleryData } from '../data/galleryData'
import ShoeCard from '../components/ShoeCard'
import placeholderShoe from '../assets/placeholder-shoe.svg'

// Stagger container for child animations
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

// "How It Works" steps data
const HOW_IT_WORKS = [
  {
    emoji: '🎨',
    number: '01',
    title: 'BROWSE THE GALLERY',
    desc: 'Explore past custom designs for inspiration. See the range of styles, bases, and techniques available.',
  },
  {
    emoji: '📋',
    number: '02',
    title: 'PLACE YOUR COMMISSION',
    desc: 'Fill out our custom order form with your vision — colours, theme, base shoe, size, and references.',
  },
  {
    emoji: '💬',
    number: '03',
    title: 'WE GET IN TOUCH',
    desc: "We'll review your submission and contact you within 24–48 hours to confirm details, pricing and timeline.",
  },
  {
    emoji: '👟',
    number: '04',
    title: 'RECEIVE YOUR PAIR',
    desc: 'Your one-of-a-kind custom shoes, painted by hand and shipped directly to your door worldwide.',
  },
]

export default function Home() {
  // Take the 6 most recent gallery items for the featured section
  const featured = galleryData.slice(0, 6)

  return (
    <>
      <Helmet>
        <title>5ives Art | Custom Hand-Painted Shoes</title>
        <meta
          name="description"
          content="5ives Art creates fully custom hand-painted shoes — one of a kind, built for you. Browse the gallery and place your commission today."
        />
        {/* Open Graph */}
        <meta property="og:title" content="5ives Art | Custom Hand-Painted Shoes" />
        <meta
          property="og:description"
          content="Wearable art, custom made. Every pair tells your story."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]">
        {/* Animated SVG background — paint splash / gradient blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Main green radial glow */}
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-brand-green/5 blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-brand-green/8 blur-[100px]" />
          {/* Noise grain overlay using SVG filter */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <filter id="noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)" />
          </svg>
          {/* Paint-splash SVG decoration */}
          <svg
            className="absolute -right-24 top-1/2 -translate-y-1/2 w-[700px] opacity-10"
            viewBox="0 0 700 700"
            fill="none"
          >
            <circle cx="350" cy="350" r="320" stroke="#22c55e" strokeWidth="1" strokeDasharray="8 16" />
            <circle cx="350" cy="350" r="240" stroke="#22c55e" strokeWidth="0.5" strokeDasharray="4 20" />
            <circle cx="350" cy="350" r="160" fill="rgba(34,197,94,0.04)" />
            {/* Splash blobs */}
            <ellipse cx="200" cy="180" rx="50" ry="30" fill="#22c55e" opacity="0.08" transform="rotate(-30 200 180)" />
            <ellipse cx="520" cy="500" rx="40" ry="25" fill="#22c55e" opacity="0.06" transform="rotate(20 520 500)" />
            <ellipse cx="580" cy="200" rx="30" ry="18" fill="#22c55e" opacity="0.05" transform="rotate(-10 580 200)" />
          </svg>

          {/* Grid lines */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(34,197,94,0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34,197,94,0.5) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Hero content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.div variants={fadeUp}>
                <span className="inline-block font-body text-xs tracking-[0.3em] text-brand-green uppercase mb-4 border border-brand-green/30 px-3 py-1.5 rounded-sm">
                  Custom Hand-Painted Footwear
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-heading text-7xl sm:text-8xl lg:text-9xl leading-none text-white"
              >
                WEARABLE<br />
                <span className="text-gradient-green">ART.</span><br />
                CUSTOM<br />
                MADE.
              </motion.h1>

              <motion.p variants={fadeUp} className="font-body text-base sm:text-lg text-white/60 leading-relaxed max-w-lg">
                Every pair tells your story. 5ives Art creates fully custom
                hand-painted shoes — one of a kind, built for you.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Link
                  to="/commission"
                  className="bg-brand-green hover:bg-brand-green-dark text-black font-body font-bold
                             text-sm px-8 py-4 tracking-widest uppercase transition-all duration-200
                             hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] flex items-center gap-2 rounded-sm"
                >
                  Place a Commission
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/gallery"
                  className="border border-white/30 hover:border-white text-white font-body font-semibold
                             text-sm px-8 py-4 tracking-widest uppercase transition-all duration-200 rounded-sm"
                >
                  View Gallery
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Shoe image with glow frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="relative flex justify-center items-center"
            >
              {/* Outer glow ring */}
              <div className="absolute w-[380px] h-[380px] sm:w-[460px] sm:h-[460px] rounded-full
                              border border-brand-green/20 animate-pulse-slow" />
              <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full
                              bg-brand-green/5 blur-3xl" />

              {/* Shoe image container */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-[320px] sm:w-[420px]"
              >
                {/* CLIENT: Replace this with a real hero shoe image — e.g. <img src="/images/hero-shoe.jpg" ... /> */}
                <img
                  src={placeholderShoe}
                  alt="Custom painted shoe by 5ives Art"
                  className="w-full h-auto drop-shadow-[0_0_40px_rgba(34,197,94,0.3)]"
                />
                {/* Frame border */}
                <div className="absolute inset-0 border border-brand-green/20 rounded-sm pointer-events-none" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <span className="font-body text-xs text-white/30 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={16} className="text-white/30" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────── */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="font-body text-xs tracking-[0.3em] text-brand-green uppercase mb-3 inline-block">
              The Process
            </span>
            <h2 className="font-heading text-6xl sm:text-7xl text-white">
              HOW IT WORKS
            </h2>
          </motion.div>

          {/* Steps grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {HOW_IT_WORKS.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                className="relative bg-[#111111] border border-[#1f1f1f] border-l-brand-green border-l-2
                           rounded-sm p-6 space-y-4 hover:border-brand-green/50
                           hover:shadow-[0_0_20px_rgba(34,197,94,0.1)] transition-all duration-300"
              >
                {/* Step number */}
                <div className="font-heading text-5xl text-brand-green/30 leading-none">
                  {step.number}
                </div>
                {/* Emoji */}
                <div className="text-3xl">{step.emoji}</div>
                {/* Title */}
                <h3 className="font-heading text-xl tracking-wider text-white">
                  {step.title}
                </h3>
                {/* Description */}
                <p className="font-body text-sm text-white/50 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED WORK ─────────────────────────────────────── */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4"
          >
            <div>
              <span className="font-body text-xs tracking-[0.3em] text-brand-green uppercase mb-3 inline-block">
                Portfolio
              </span>
              <h2 className="font-heading text-6xl sm:text-7xl text-white">
                FEATURED<br />DESIGNS
              </h2>
            </div>
            <Link
              to="/gallery"
              className="self-start sm:self-auto border border-white/20 hover:border-brand-green text-white/60
                         hover:text-brand-green font-body text-xs tracking-widest uppercase px-6 py-3
                         transition-all duration-200 rounded-sm flex items-center gap-2 whitespace-nowrap"
            >
              View All
              <ArrowRight size={12} />
            </Link>
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((item, i) => (
              <ShoeCard key={item.id} item={item} index={i} />
            ))}
          </div>

          {/* View all CTA */}
          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-dark
                         text-black font-body font-bold text-sm px-8 py-4 tracking-widest uppercase
                         transition-colors duration-200 rounded-sm"
            >
              View All Designs
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT SNIPPET ─────────────────────────────────────── */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <span className="font-body text-xs tracking-[0.3em] text-brand-green uppercase mb-3 inline-block">
                  The Artist
                </span>
                <h2 className="font-heading text-6xl sm:text-7xl text-white leading-none">
                  MEET THE<br />ARTIST
                </h2>
              </div>

              {/*
                CLIENT: Replace this paragraph with your own bio / business summary.
                Keep it to 3-4 sentences for best visual balance.
              */}
              <p className="font-body text-white/60 leading-relaxed text-base">
                [CLIENT TO REPLACE THIS TEXT] — 5ives Art was born from a passion for
                combining street culture with fine art. Every pair is hand-painted using
                professional-grade acrylics on premium leather and canvas sneakers, then
                sealed for lasting durability.
              </p>
              <p className="font-body text-white/60 leading-relaxed text-base">
                [CLIENT TO REPLACE THIS TEXT] — From bold pop-art tributes to delicate
                botanical illustrations, each commission is a collaboration. Your story,
                your vision — painted on your feet.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-3">
                {['50+ Pairs Made', '100% Handmade', 'Worldwide Shipping'].map((stat) => (
                  <span
                    key={stat}
                    className="bg-brand-green/10 border border-brand-green/30 text-brand-green
                               font-body text-sm font-semibold px-4 py-2 rounded-sm tracking-wider"
                  >
                    {stat}
                  </span>
                ))}
              </div>

              <Link
                to="/commission"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-brand-green
                           text-white/70 hover:text-brand-green font-body text-sm tracking-widest
                           uppercase px-6 py-3 transition-all duration-200 rounded-sm"
              >
                Work With Me
                <ArrowRight size={14} />
              </Link>
            </motion.div>

            {/* Right: artist photo placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              {/* CLIENT: Replace this block with <img src="/images/artist.jpg" ... /> */}
              <div
                className="relative aspect-[4/5] w-full max-w-md mx-auto bg-[#111111] border border-[#1f1f1f]
                           rounded-sm overflow-hidden flex items-end justify-center"
              >
                {/* Placeholder visual */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-green/5 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-2 opacity-20">
                    <div className="w-24 h-24 rounded-full bg-brand-green/20 mx-auto flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-brand-green">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                    <p className="font-body text-white text-sm">Artist Photo</p>
                    <p className="font-body text-white/50 text-xs">[CLIENT TO ADD]</p>
                  </div>
                </div>

                {/* Green corner accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-green" />
              </div>

              {/* Decorative border offset */}
              <div className="absolute -bottom-3 -right-3 w-full max-w-md h-full border border-brand-green/20 rounded-sm pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── COMMISSION CTA BANNER ─────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-[#0d1f0d] via-[#0f1f10] to-[#0a0a0a] border-y border-brand-green/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h2 className="font-heading text-6xl sm:text-7xl lg:text-8xl text-white leading-none">
              READY TO GET YOUR<br />
              <span className="text-brand-green">CUSTOM PAIR?</span>
            </h2>
            <p className="font-body text-white/60 text-lg">
              Submit your commission request and let's bring your vision to life.
            </p>
            <Link
              to="/commission"
              className="inline-flex items-center gap-3 bg-brand-green hover:bg-brand-green-dark
                         text-black font-body font-bold text-sm px-10 py-5 tracking-widest uppercase
                         transition-all duration-200 hover:shadow-[0_0_40px_rgba(34,197,94,0.5)] rounded-sm"
            >
              Place a Commission
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
