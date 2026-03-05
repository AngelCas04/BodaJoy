import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import Preloader from './components/Preloader'
import HeroSection from './components/HeroSection'
import LocationInfo from './components/LocationInfo'
import DressCode from './components/DressCode'
import RSVPSection from './components/RSVPSection'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 4200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-wedding-bg font-serif overflow-hidden relative">
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" />}
      </AnimatePresence>

      <AnimatePresence>
        {!loading && (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              opacity: { duration: 1.8, ease: 'easeOut', delay: 1.0 },
              scale: { duration: 2.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 1.0 },
            }}
            className="relative z-0"
          >
            <div className="absolute inset-0 bg-paper-texture pointer-events-none z-[-1]" />

            <main className="max-w-2xl mx-auto bg-white/50 backdrop-blur-sm min-h-screen relative border-x border-wedding-gold/10 shadow-[0_0_60px_rgba(0,0,0,0.04)]">
              <HeroSection />
              <LocationInfo />
              <DressCode />
              <RSVPSection />

              {/* Footer */}
              <footer className="py-14 sm:py-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-wedding-cream/40 to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 mx-auto mb-4 text-wedding-gold/40" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    <p className="text-xs sm:text-sm text-wedding-brown-light tracking-[0.15em] uppercase">
                      Esperamos celebrar este gran dia contigo
                    </p>
                    <p className="mt-3 font-script text-2xl sm:text-3xl text-wedding-gold">
                      Joy & Carlos
                    </p>
                    <div className="flex items-center justify-center gap-3 mt-5">
                      <div className="h-px w-8 bg-wedding-gold/20" />
                      <span className="text-[10px] text-wedding-brown-light/50 tracking-[0.3em] uppercase">2026</span>
                      <div className="h-px w-8 bg-wedding-gold/20" />
                    </div>
                  </motion.div>
                </div>
              </footer>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
