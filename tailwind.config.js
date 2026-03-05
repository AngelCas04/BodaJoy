/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wedding-gold': '#BE8A29',        // Dorado clasico (marco/nombres) exacto de la referencia
        'wedding-gold-dark': '#966D20',   // Dorado oscuro para acentos
        'wedding-gold-light': '#D6A648',  // Dorado claro
        'wedding-bg': '#F7F2E6',          // Marfil calido (fondo principal) exacto de la referencia
        'wedding-cream': '#F2EBDC',       // Crema sutilmente mas oscuro
        'wedding-brown': '#313131',       // Gris carbon oscuro (texto principal) exacto de la referencia
        'wedding-brown-light': '#555555', // Gris medio (texto secundario) exacto de la referencia
      },
      fontFamily: {
        'serif': ['Cormorant Garamond', 'serif'],
        'script': ['Great Vibes', 'cursive'],
      },
      backgroundImage: {
         'paper-texture': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E\")"
      }
    },
  },
  plugins: [],
}
