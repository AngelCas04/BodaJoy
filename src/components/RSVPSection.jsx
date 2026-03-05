import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { GoldDivider } from './HeroSection'

export default function RSVPSection() {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut', staggerChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  }

  const phoneNumber = '50379611783'

  const messageYes =
    '¡Hola! Confirmo mi asistencia a la boda. ¡Estoy muy emocionado/a de celebrar con ustedes! 🥂'
  const messageNo =
    '¡Hola! Les agradezco de corazon la invitacion a la boda. Lamentablemente no podre asistir, pero les deseo toda la felicidad del mundo. ❤️'

  const handleRSVP = (status) => {
    const text = status === 'yes' ? messageYes : messageNo
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  return (
    <section className="py-16 sm:py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-wedding-cream/15 to-wedding-cream/30 pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-sm sm:max-w-md mx-auto text-center relative z-10"
      >
        <motion.div variants={itemVariants}>
          <GoldDivider />
        </motion.div>

        {/* Icono de sobre */}
        <motion.div variants={itemVariants} className="flex justify-center my-6">
          <div className="w-14 h-14 rounded-full bg-wedding-gold/10 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-wedding-gold" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </motion.div>

        <motion.h2
          variants={itemVariants}
          className="text-4xl sm:text-5xl font-script text-wedding-gold mb-3"
        >
          RSVP
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-xs sm:text-sm text-wedding-brown/70 mb-10 tracking-[0.15em] uppercase font-medium"
        >
          Por favor, confirma tu asistencia
        </motion.p>

        {/* Botones de Confirmacion */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col gap-4 w-full max-w-xs mx-auto"
        >
          <button
            onClick={() => handleRSVP('yes')}
            className="group relative overflow-hidden w-full flex items-center justify-center gap-3 px-6 py-4 bg-wedding-gold text-white rounded-full shadow-lg hover:shadow-xl hover:bg-wedding-gold-dark transition-all duration-300"
          >
            {/* Efecto shimmer */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
            <FaWhatsapp className="text-xl text-white/90 group-hover:scale-110 transition-transform relative z-10" />
            <span className="font-semibold tracking-wider text-sm uppercase relative z-10">
              Si, asistire
            </span>
          </button>

          <button
            onClick={() => handleRSVP('no')}
            className="group w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border border-wedding-gold/40 text-wedding-gold rounded-full hover:bg-wedding-gold hover:text-white transition-all duration-300"
          >
            <span className="font-medium tracking-wider text-xs sm:text-sm uppercase">
              No podre asistir
            </span>
          </button>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-[10px] sm:text-xs text-wedding-brown-light/60 mt-8 italic"
        >
          Seras redirigido a WhatsApp para enviar tu confirmacion
        </motion.p>

        <motion.div variants={itemVariants} className="mt-8">
          <GoldDivider />
        </motion.div>
      </motion.div>
    </section>
  )
}
