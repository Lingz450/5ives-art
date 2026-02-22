import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | 5ives Art</title>
      </Helmet>

      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 max-w-lg"
        >
          {/* Large 404 */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-[180px] sm:text-[220px] leading-none text-brand-green
                       drop-shadow-[0_0_60px_rgba(34,197,94,0.4)] select-none"
          >
            404
          </motion.h1>

          <div className="space-y-3">
            <h2 className="font-heading text-4xl sm:text-5xl text-white tracking-wider">
              THIS PAGE GOT PAINTED OVER.
            </h2>
            <p className="font-body text-white/40 text-base leading-relaxed">
              Looks like this page doesn't exist — or maybe it did, and we gave
              it a fresh coat of paint. Either way, it's gone now.
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-dark
                       text-black font-body font-bold text-sm px-8 py-4 tracking-widest uppercase
                       transition-all duration-200 rounded-sm
                       hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </motion.div>
      </div>
    </>
  )
}
