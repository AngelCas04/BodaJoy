import { motion } from 'framer-motion'

/* ─── Marco ornamental dorado con filigrana en las 4 esquinas ─── */
function OrnateGoldFrame() {
  // Color del marco dorado
  const gold = '#BE8A29'
  const goldLight = '#D6A648'
  const goldDark = '#966D20'

  return (
    <svg
      viewBox="0 0 600 900"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={goldLight} />
          <stop offset="50%" stopColor={gold} />
          <stop offset="100%" stopColor={goldDark} />
        </linearGradient>
        <linearGradient id="goldGradV" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={goldLight} />
          <stop offset="50%" stopColor={gold} />
          <stop offset="100%" stopColor={goldDark} />
        </linearGradient>
      </defs>

      {/* Borde exterior doble linea */}
      <rect x="28" y="28" width="544" height="844" rx="4" stroke={gold} strokeWidth="2.5" opacity="0.7" />
      <rect x="38" y="38" width="524" height="824" rx="3" stroke={gold} strokeWidth="1" opacity="0.4" />

      {/* ESQUINA SUPERIOR IZQUIERDA */}
      <g opacity="0.9">
        <path d="M28 90 C28 55, 35 35, 90 28" stroke="url(#goldGrad)" strokeWidth="2.5" fill="none" />
        <path d="M28 110 C22 80, 30 50, 60 35 C45 55, 35 75, 38 95" stroke={gold} strokeWidth="2" fill="none" />
        <path d="M110 28 C80 22, 50 30, 35 60 C55 45, 75 35, 95 38" stroke={gold} strokeWidth="2" fill="none" />
        <path d="M45 70 C42 58, 50 48, 62 45 C55 52, 50 60, 52 68" stroke={gold} strokeWidth="1.8" fill="none" />
        <path d="M70 45 C58 42, 48 50, 45 62 C52 55, 60 50, 68 52" stroke={gold} strokeWidth="1.8" fill="none" />
        <path d="M55 55 C50 48, 55 42, 62 45 C58 47, 55 50, 56 54" stroke={goldDark} strokeWidth="1.2" fill="none" />
        <path d="M58 58 L54 52 L58 46 L62 52 Z" fill={gold} opacity="0.7" />
        <circle cx="58" cy="52" r="2" fill={goldLight} opacity="0.8" />
        <path d="M35 85 C30 78, 32 70, 40 68 C36 74, 34 80, 37 84" stroke={gold} strokeWidth="1.2" fill="none" />
        <path d="M85 35 C78 30, 70 32, 68 40 C74 36, 80 34, 84 37" stroke={gold} strokeWidth="1.2" fill="none" />
        <circle cx="42" cy="42" r="1.8" fill={gold} opacity="0.6" />
        <circle cx="75" cy="32" r="1.2" fill={gold} opacity="0.5" />
        <circle cx="32" cy="75" r="1.2" fill={gold} opacity="0.5" />
        <path d="M30 100 C28 95, 30 90, 35 88" stroke={gold} strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M100 30 C95 28, 90 30, 88 35" stroke={gold} strokeWidth="1" fill="none" opacity="0.6" />
      </g>

      {/* ESQUINA SUPERIOR DERECHA */}
      <g opacity="0.9">
        <path d="M572 90 C572 55, 565 35, 510 28" stroke="url(#goldGrad)" strokeWidth="2.5" fill="none" />
        <path d="M572 110 C578 80, 570 50, 540 35 C555 55, 565 75, 562 95" stroke={gold} strokeWidth="2" fill="none" />
        <path d="M490 28 C520 22, 550 30, 565 60 C545 45, 525 35, 505 38" stroke={gold} strokeWidth="2" fill="none" />
        <path d="M555 70 C558 58, 550 48, 538 45 C545 52, 550 60, 548 68" stroke={gold} strokeWidth="1.8" fill="none" />
        <path d="M530 45 C542 42, 552 50, 555 62 C548 55, 540 50, 532 52" stroke={gold} strokeWidth="1.8" fill="none" />
        <path d="M545 55 C550 48, 545 42, 538 45 C542 47, 545 50, 544 54" stroke={goldDark} strokeWidth="1.2" fill="none" />
        <path d="M542 58 L546 52 L542 46 L538 52 Z" fill={gold} opacity="0.7" />
        <circle cx="542" cy="52" r="2" fill={goldLight} opacity="0.8" />
        <path d="M565 85 C570 78, 568 70, 560 68 C564 74, 566 80, 563 84" stroke={gold} strokeWidth="1.2" fill="none" />
        <path d="M515 35 C522 30, 530 32, 532 40 C526 36, 520 34, 516 37" stroke={gold} strokeWidth="1.2" fill="none" />
        <circle cx="558" cy="42" r="1.8" fill={gold} opacity="0.6" />
        <circle cx="525" cy="32" r="1.2" fill={gold} opacity="0.5" />
        <circle cx="568" cy="75" r="1.2" fill={gold} opacity="0.5" />
        <path d="M570 100 C572 95, 570 90, 565 88" stroke={gold} strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M500 30 C505 28, 510 30, 512 35" stroke={gold} strokeWidth="1" fill="none" opacity="0.6" />
      </g>

      {/* ESQUINA INFERIOR IZQUIERDA */}
      <g opacity="0.9">
        <path d="M28 810 C28 845, 35 865, 90 872" stroke="url(#goldGrad)" strokeWidth="2.5" fill="none" />
        <path d="M28 790 C22 820, 30 850, 60 865 C45 845, 35 825, 38 805" stroke={gold} strokeWidth="2" fill="none" />
        <path d="M110 872 C80 878, 50 870, 35 840 C55 855, 75 865, 95 862" stroke={gold} strokeWidth="2" fill="none" />
        <path d="M45 830 C42 842, 50 852, 62 855 C55 848, 50 840, 52 832" stroke={gold} strokeWidth="1.8" fill="none" />
        <path d="M70 855 C58 858, 48 850, 45 838 C52 845, 60 850, 68 848" stroke={gold} strokeWidth="1.8" fill="none" />
        <path d="M55 845 C50 852, 55 858, 62 855 C58 853, 55 850, 56 846" stroke={goldDark} strokeWidth="1.2" fill="none" />
        <path d="M58 842 L54 848 L58 854 L62 848 Z" fill={gold} opacity="0.7" />
        <circle cx="58" cy="848" r="2" fill={goldLight} opacity="0.8" />
        <path d="M35 815 C30 822, 32 830, 40 832 C36 826, 34 820, 37 816" stroke={gold} strokeWidth="1.2" fill="none" />
        <path d="M85 865 C78 870, 70 868, 68 860 C74 864, 80 866, 84 863" stroke={gold} strokeWidth="1.2" fill="none" />
        <circle cx="42" cy="858" r="1.8" fill={gold} opacity="0.6" />
        <circle cx="75" cy="868" r="1.2" fill={gold} opacity="0.5" />
        <circle cx="32" cy="825" r="1.2" fill={gold} opacity="0.5" />
        <path d="M30 800 C28 805, 30 810, 35 812" stroke={gold} strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M100 870 C95 872, 90 870, 88 865" stroke={gold} strokeWidth="1" fill="none" opacity="0.6" />
      </g>

      {/* ESQUINA INFERIOR DERECHA */}
      <g opacity="0.9">
        <path d="M572 810 C572 845, 565 865, 510 872" stroke="url(#goldGrad)" strokeWidth="2.5" fill="none" />
        <path d="M572 790 C578 820, 570 850, 540 865 C555 845, 565 825, 562 805" stroke={gold} strokeWidth="2" fill="none" />
        <path d="M490 872 C520 878, 550 870, 565 840 C545 855, 525 865, 505 862" stroke={gold} strokeWidth="2" fill="none" />
        <path d="M555 830 C558 842, 550 852, 538 855 C545 848, 550 840, 548 832" stroke={gold} strokeWidth="1.8" fill="none" />
        <path d="M530 855 C542 858, 552 850, 555 838 C548 845, 540 850, 532 848" stroke={gold} strokeWidth="1.8" fill="none" />
        <path d="M545 845 C550 852, 545 858, 538 855 C542 853, 545 850, 544 846" stroke={goldDark} strokeWidth="1.2" fill="none" />
        <path d="M542 842 L546 848 L542 854 L538 848 Z" fill={gold} opacity="0.7" />
        <circle cx="542" cy="848" r="2" fill={goldLight} opacity="0.8" />
        <path d="M565 815 C570 822, 568 830, 560 832 C564 826, 566 820, 563 816" stroke={gold} strokeWidth="1.2" fill="none" />
        <path d="M515 865 C522 870, 530 868, 532 860 C526 864, 520 866, 516 863" stroke={gold} strokeWidth="1.2" fill="none" />
        <circle cx="558" cy="858" r="1.8" fill={gold} opacity="0.6" />
        <circle cx="525" cy="868" r="1.2" fill={gold} opacity="0.5" />
        <circle cx="568" cy="825" r="1.2" fill={gold} opacity="0.5" />
        <path d="M570 800 C572 805, 570 810, 565 812" stroke={gold} strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M500 870 C505 872, 510 870, 512 865" stroke={gold} strokeWidth="1" fill="none" opacity="0.6" />
      </g>

      {/* Ornamentos centrales superior e inferior */}
      <g opacity="0.5">
        <path d="M280 28 C285 20, 295 16, 300 16 C305 16, 315 20, 320 28" stroke={gold} strokeWidth="1.5" fill="none" />
        <circle cx="300" cy="18" r="2.5" fill={gold} opacity="0.6" />
        <path d="M288 26 L300 14 L312 26" stroke={gold} strokeWidth="1" fill="none" opacity="0.5" />
      </g>
      <g opacity="0.5">
        <path d="M280 872 C285 880, 295 884, 300 884 C305 884, 315 880, 320 872" stroke={gold} strokeWidth="1.5" fill="none" />
        <circle cx="300" cy="882" r="2.5" fill={gold} opacity="0.6" />
        <path d="M288 874 L300 886 L312 874" stroke={gold} strokeWidth="1" fill="none" opacity="0.5" />
      </g>
    </svg>
  )
}

/* ─── Separador decorativo dorado ─── */
export function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-2">
      <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-wedding-gold/40" />
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-wedding-gold/50" fill="currentColor">
        <path d="M12 2L9 9H2l6 4.5L5.5 22 12 17l6.5 5L16 13.5 22 9h-7z" />
      </svg>
      <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-wedding-gold/40" />
    </div>
  )
}

/* ─── Separador con doble linea y rombo central ─── */
function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-0 w-full max-w-[280px] sm:max-w-xs mx-auto my-4">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-wedding-gold/50 to-wedding-gold/60" />
      <div className="mx-3 flex items-center gap-1.5">
        <div className="w-1 h-1 rotate-45 bg-wedding-gold/40" />
        <div className="w-1.5 h-1.5 rotate-45 bg-wedding-gold/70" />
        <div className="w-1 h-1 rotate-45 bg-wedding-gold/40" />
      </div>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-wedding-gold/50 to-wedding-gold/60" />
    </div>
  )
}

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25, delayChildren: 0.3 }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0, opacity: 1,
      transition: { duration: 0.9, ease: 'easeOut' }
    }
  }

  const frameVariants = {
    hidden: { opacity: 0, scale: 0.97 },
    visible: {
      opacity: 1, scale: 1,
      transition: { duration: 1.8, ease: 'easeOut', delay: 0.1 }
    }
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-3 sm:px-4 py-12 sm:py-16 text-center overflow-hidden">

      {/* Fondo sutil con gradiente calido */}
      <div className="absolute inset-0 bg-gradient-to-b from-wedding-cream/40 via-transparent to-wedding-cream/30 pointer-events-none" />

      {/* Marco ornamental dorado */}
      <motion.div
        variants={frameVariants}
        initial="hidden"
        animate="visible"
        className="absolute inset-2 sm:inset-4 md:inset-6 pointer-events-none"
      >
        <OrnateGoldFrame />
      </motion.div>

      {/* Contenido Central */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 relative flex flex-col items-center w-[88%] max-w-md sm:max-w-lg mx-auto py-8 sm:py-14 px-4 sm:px-10"
      >

        {/* "Te invitamos cordialmente a" */}
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg text-wedding-brown-light uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-1 sm:mb-2 font-medium leading-relaxed"
        >
          Te invitamos cordialmente a
        </motion.p>

        {/* "NUESTRA BODA" */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl font-serif text-wedding-brown font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] mb-6 sm:mb-8"
        >
          Nuestra Boda
        </motion.h2>

        <motion.div variants={itemVariants}>
          <OrnamentalDivider />
        </motion.div>

        {/* Nombres en script — Joy & Carlos */}
        <motion.h1
          variants={itemVariants}
          className="font-script text-[3.2rem] sm:text-7xl md:text-8xl text-wedding-gold leading-[1.1] py-4 sm:py-6 drop-shadow-[0_2px_8px_rgba(190,138,41,0.2)]"
        >
          Joy
          <br />
          <span className="text-3xl sm:text-5xl inline-block text-wedding-gold-light font-serif italic my-1 sm:my-2">&</span>
          <br />
          Carlos
        </motion.h1>

        <motion.div variants={itemVariants}>
          <OrnamentalDivider />
        </motion.div>

        {/* Fecha */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center w-full my-4 sm:my-6"
        >
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 sm:gap-3 text-wedding-brown">
              <span className="text-sm sm:text-base md:text-lg font-bold tracking-[0.15em] uppercase">
                Domingo
              </span>
              <span className="text-wedding-gold text-lg sm:text-xl font-light">|</span>
              <span className="text-sm sm:text-base md:text-lg font-bold tracking-[0.15em] uppercase">
                19 de Abril
              </span>
              <span className="text-wedding-gold text-lg sm:text-xl font-light">|</span>
              <span className="text-sm sm:text-base md:text-lg font-bold tracking-[0.15em] uppercase">
                11:00 AM
              </span>
            </div>
            <span className="text-xs sm:text-sm tracking-[0.3em] text-wedding-brown-light/70 mt-2 uppercase font-medium">
              2026
            </span>
          </div>
        </motion.div>

        {/* Separador fino */}
        <motion.div variants={itemVariants} className="my-4 sm:my-6">
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-wedding-gold/40 to-transparent mx-auto" />
        </motion.div>

        {/* Lugar */}
        <motion.div variants={itemVariants} className="mt-2 sm:mt-4">
          <p className="text-sm sm:text-base md:text-lg text-wedding-brown font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em]">
            Hotel y Restaurante El Faro
          </p>
          <p className="text-xs sm:text-sm text-wedding-brown-light tracking-[0.18em] uppercase mt-1.5">
            Ilopango, El Salvador
          </p>
        </motion.div>

      </motion.div>
    </section>
  )
}
