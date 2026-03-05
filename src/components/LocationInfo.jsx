import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaWaze } from 'react-icons/fa'
import { SiGooglemaps } from 'react-icons/si'
import { GoldDivider } from './HeroSection'

export default function LocationInfo() {
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut', staggerChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  }

  const googleMapsUrl = 'https://maps.app.goo.gl/Eg33wXobqEFwR7PHA'
  const wazeUrl = 'https://waze.com/ul?q=Hotel+y+Restaurante+El+Faro+Ilopango&navigate=yes'

  return (
    <section className="py-16 sm:py-24 px-6 relative overflow-hidden">
      {/* Fondo decorativo sutil */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-wedding-cream/20 to-transparent pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-md mx-auto text-center relative z-10"
      >
        <motion.div variants={itemVariants}>
          <GoldDivider />
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center my-6">
          <div className="w-14 h-14 rounded-full bg-wedding-gold/10 flex items-center justify-center">
            <FaMapMarkerAlt className="text-2xl text-wedding-gold" />
          </div>
        </motion.div>

        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl font-serif text-wedding-brown font-bold mb-2 tracking-[0.15em] uppercase"
        >
          Ceremonia & Recepcion
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-xs sm:text-sm text-wedding-brown-light tracking-widest uppercase mb-8"
        >
          Te esperamos en
        </motion.p>

        <motion.div variants={itemVariants} className="mb-10">
          <p className="text-lg sm:text-xl text-wedding-brown font-semibold uppercase tracking-[0.1em]">
            Hotel y Restaurante El Faro
          </p>
          <p className="text-sm sm:text-base text-wedding-brown-light tracking-[0.15em] uppercase mt-1">
            Ilopango, El Salvador
          </p>
        </motion.div>

        {/* Botones de Navegacion */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full"
        >
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 bg-white border border-wedding-gold/30 text-wedding-brown rounded-full shadow-sm hover:shadow-md hover:border-wedding-gold/60 transition-all duration-300"
          >
            <SiGooglemaps className="text-lg text-wedding-gold group-hover:scale-110 transition-transform" />
            <span className="font-semibold tracking-wider text-xs sm:text-sm uppercase">Google Maps</span>
          </a>

          <a
            href={wazeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 bg-wedding-gold text-white rounded-full shadow-sm hover:bg-wedding-gold-dark hover:shadow-md transition-all duration-300"
          >
            <FaWaze className="text-xl group-hover:scale-110 transition-transform" />
            <span className="font-semibold tracking-wider text-xs sm:text-sm uppercase">Waze</span>
          </a>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-10">
          <GoldDivider />
        </motion.div>
      </motion.div>
    </section>
  )
}
