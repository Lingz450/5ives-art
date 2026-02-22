import { Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AnimatePresence } from 'framer-motion'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Commission from './pages/Commission'
import NotFound from './pages/NotFound'

import { useScrollTop } from './hooks/useScrollTop'

// Layout wrapper — auto-scrolls to top on route change
function Layout({ children }) {
  useScrollTop()
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/gallery"
          element={
            <Layout>
              <Gallery />
            </Layout>
          }
        />
        <Route
          path="/commission"
          element={
            <Layout>
              <Commission />
            </Layout>
          }
        />
        {/* 404 — no layout so it fills the whole screen cleanly */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HelmetProvider>
  )
}
