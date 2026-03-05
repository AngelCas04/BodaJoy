import { motion } from 'framer-motion'
import { GoldDivider } from './HeroSection'

/* --- SVG de traje minimalista (paleta marron/dorada) --- */
function SuitIcon() {
  return (
    <svg viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-12 sm:w-12 sm:h-14">
      <path d="M32 0L22 12L26 14L24 80H40L38 14L42 12L32 0Z" fill="#313131" opacity="0.8" />
      <path d="M30 14L32 26L34 14" stroke="#BE8A29" strokeWidth="1.5" />
      <rect x="29" y="28" width="6" height="1.5" rx="0.75" fill="#BE8A29" opacity="0.6" />
      <rect x="29" y="34" width="6" height="1.5" rx="0.75" fill="#BE8A29" opacity="0.5" />
      <rect x="29" y="40" width="6" height="1.5" rx="0.75" fill="#BE8A29" opacity="0.4" />
      <path d="M22 12L16 16L24 80" stroke="#313131" strokeWidth="2" fill="none" opacity="0.3" />
      <path d="M42 12L48 16L40 80" stroke="#313131" strokeWidth="2" fill="none" opacity="0.3" />
    </svg>
  )
}

function DressIcon() {
  return (
    <svg viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-12 sm:w-12 sm:h-14">
      <path d="M32 0C28 0 26 4 26 8L22 20L32 18L42 20L38 8C38 4 36 0 32 0Z" fill="#BE8A29" opacity="0.7" />
      <path d="M22 20Q14 50 10 80H54Q50 50 42 20Z" fill="#313131" opacity="0.6" />
      <path d="M22 20Q14 50 10 80H54Q50 50 42 20Z" stroke="#BE8A29" strokeWidth="1" fill="none" opacity="0.4" />
      <ellipse cx="32" cy="12" rx="2" ry="2" fill="#BE8A29" opacity="0.8" />
      <path d="M20 45Q32 40 44 45" stroke="#BE8A29" strokeWidth="0.8" fill="none" opacity="0.3" />
      <path d="M16 60Q32 54 48 60" stroke="#BE8A29" strokeWidth="0.8" fill="none" opacity="0.25" />
    </svg>
  )
}

/* --- Paleta de colores para sugerencia --- */
function ColorSwatch({ color, label }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white/80 shadow-md"
        style={{ backgroundColor: color }}
      />
      <span className="text-[9px] sm:text-[10px] tracking-wider uppercase text-wedding-brown-light font-medium">
        {label}
      </span>
    </div>
  )
}

export default function DressCode() {
  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut', staggerChildren: 0.15 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  }

  return (
    <section className="py-16 sm:py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-wedding-cream/30 via-transparent to-wedding-cream/20 pointer-events-none" />

      <motion.div
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-sm sm:max-w-md mx-auto text-center relative z-10 border border-wedding-gold/15 p-8 sm:p-12 rounded-2xl bg-white/40 backdrop-blur-sm shadow-[0_8px_40px_rgba(0,0,0,0.02)]"
      >
        {/* Iconos de traje y vestido */}
        <motion.div variants={itemVariants} className="flex items-end justify-center gap-6 sm:gap-8 mb-6">
          <SuitIcon />
          <DressIcon />
        </motion.div>

        <motion.h2
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl font-serif text-wedding-brown font-bold uppercase tracking-[0.2em] mb-3"
        >
          Dress Code
        </motion.h2>

        <motion.div variants={itemVariants}>
          <div className="w-10 h-px bg-wedding-gold/50 mx-auto my-5" />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl md:text-2xl text-wedding-brown font-semibold tracking-[0.25em] uppercase"
        >
          Formal
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-xs sm:text-sm text-wedding-brown-light mt-3 italic leading-relaxed max-w-xs mx-auto"
        >
          Nos encantara verte luciendo espectacular en nuestro gran dia.
        </motion.p>

        {/* Paleta de colores sugeridos */}
        <motion.div variants={itemVariants} className="mt-8">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-wedding-brown-light mb-4 font-medium">
            Colores sugeridos
          </p>
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <ColorSwatch color="#313131" label="Carbon" />
            <ColorSwatch color="#BE8A29" label="Dorado" />
            <ColorSwatch color="#F7F2E6" label="Crema" />
            <ColorSwatch color="#1a1a1a" label="Negro" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
