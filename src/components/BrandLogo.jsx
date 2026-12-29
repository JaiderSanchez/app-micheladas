import { motion } from 'framer-motion';

export const BrandLogo = () => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Logo SVG animado: vaso/copa escarchada + rodaja cítrica + chispa picante */}
      <motion.div
        initial={{ rotate: -8, scale: 0.9 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 16 }}
        whileHover={{ rotate: [0, -5, 5, 0], transition: { duration: 0.5 } }}
        className="w-14 h-14 rounded-2xl bg-primario border-2 border-lima shadow-md flex items-center justify-center shrink-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 64 64"
          className="w-11 h-11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Rodaja cítrica (lima / mango) girando sobre su propio centro */}
          <g transform="translate(44, 18)">
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <circle
                cx="0"
                cy="0"
                r="10"
                fill="#FFB703"
                stroke="#FFF8ED"
                strokeWidth="2"
              />
              <circle
                cx="0"
                cy="0"
                r="7.5"
                stroke="#163D2B"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
            </motion.g>
          </g>

          {/* Copa / Vaso de michelada */}
          <path
            d="M16 20H40L36.5 49C36.2 51.5 34.1 53.5 31.5 53.5H24.5C21.9 53.5 19.8 51.5 19.5 49L16 20Z"
            fill="#FFF8ED"
            stroke="#18221B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Borde escarchado verde lima */}
          <path
            d="M14.5 20H41.5"
            stroke="#A3E635"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Contenido refrescante interno */}
          <path
            d="M18 31H38L36.2 48.5C36 50.2 34.6 51.5 32.8 51.5H23.2C21.4 51.5 20 50.2 19.8 48.5L18 31Z"
            fill="#FFB703"
            fillOpacity="0.85"
          />

          {/* Chispa de picante latiendo en su sitio */}
          <motion.path
            d="M49 34C52.5 37 53 41.5 50.5 45C48 48.5 44 49.5 41 48.5C44.5 47 46.5 44 46.5 40.5C46.5 37.5 47.5 35.5 49 34Z"
            fill="#A3E635"
            stroke="#18221B"
            strokeWidth="1.8"
            strokeLinejoin="round"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        </svg>
      </motion.div>

      {/* Nombre en tipografía cursiva/tropical */}
      <div>
        <h1
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-3xl sm:text-4xl md:text-5xl text-tinta tracking-wide leading-tight"
        >
          Micheladas <span className="text-primario">DyC</span>
        </h1>
      </div>
    </div>
  );
};
