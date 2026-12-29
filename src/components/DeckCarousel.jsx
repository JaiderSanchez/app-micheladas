import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from './ProductCard';

export const DeckCarousel = ({
  items,
  title,
  icon,
  label = 'productos',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items || items.length === 0) return null;

  const total = items.length;
  const safeIndex = activeIndex >= total ? 0 : activeIndex;

  const goToSlide = (nextIndex) => {
    if (nextIndex < 0) {
      setActiveIndex(total - 1);
    } else if (nextIndex >= total) {
      setActiveIndex(0);
    } else {
      setActiveIndex(nextIndex);
    }
  };

  // Calcula qué tan lejos está cada carta de la carta central (en modo circular)
  const getCardOffset = (index) => {
    let offset = index - safeIndex;
    const half = Math.floor(total / 2);
    if (offset > half) offset -= total;
    if (offset < -half) offset += total;
    return offset;
  };

  return (
    <div className="hidden md:block select-none">
      {/* Título a la izquierda y controles < 1 2 3 > a la derecha */}
      <div className="flex items-center justify-between gap-4 border-b border-tinta/15 pb-3 mb-6">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-tinta flex items-center gap-2"
        >
          {icon}
          {title}
        </motion.h2>

        {total > 1 && (
          <div
            className="flex items-center gap-2"
            role="navigation"
            aria-label={`Controles de ${label}`}
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => goToSlide(safeIndex - 1)}
              aria-label={`Anterior ${label}`}
              className="w-9 h-9 rounded-lg bg-white border border-tinta/15 text-tinta hover:border-primario hover:text-primario shadow-xs flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>

            <div className="flex items-center gap-1.5">
              {items.map((producto, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <motion.button
                    key={producto.id}
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Ir a ${producto.nombre}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-9 h-9 rounded-lg text-sm font-bold border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-primario text-white border-primario shadow-md'
                        : 'bg-white text-tinta border-tinta/15 hover:border-primario hover:text-primario shadow-xs'
                    }`}
                  >
                    {idx + 1}
                  </motion.button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => goToSlide(safeIndex + 1)}
              aria-label={`Siguiente ${label}`}
              className="w-9 h-9 rounded-lg bg-white border border-tinta/15 text-tinta hover:border-primario hover:text-primario shadow-xs flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        )}
      </div>

      {/* Escenario del mazo de cartas con perspectiva 3D */}
      <div
        className="relative h-112 flex items-center justify-center overflow-hidden"
        style={{ perspective: '1200px' }}
      >
        {items.map((producto, idx) => {
          const offset = getCardOffset(idx);
          const absOffset = Math.abs(offset);
          const isActive = offset === 0;
          const isVisibleSide = absOffset === 1;

          // Posición, escala, ángulo y profundidad según la distancia al centro
          let x = '0%';
          let scale = 1;
          let opacity = 1;
          let rotateY = 0;
          let zIndex = 30;

          if (isVisibleSide) {
            x = `${offset * 58}%`;
            scale = 0.85;
            opacity = 0.72;
            rotateY = offset * -14;
            zIndex = 20;
          } else if (absOffset >= 2) {
            x = offset > 0 ? '95%' : '-95%';
            scale = 0.72;
            opacity = 0;
            rotateY = offset > 0 ? -24 : 24;
            zIndex = 10;
          }

          return (
            <motion.div
              key={producto.id}
              initial={false}
              animate={{ x, scale, opacity, rotateY }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 26,
                mass: 0.9,
              }}
              style={{
                zIndex,
                transformStyle: 'preserve-3d',
              }}
              className={`absolute w-80 lg:w-96 rounded-2xl ${
                !isActive && !isVisibleSide ? 'pointer-events-none' : ''
              }`}
            >
              <div
                className={`rounded-2xl transition-shadow duration-300 ${
                  isActive ? 'shadow-2xl ring-2 ring-lima' : 'shadow-md'
                } ${!isActive ? 'pointer-events-none' : ''}`}
              >
                <ProductCard producto={producto} index={0} />
              </div>

              {/* Capa clicable en cartas laterales: las trae al frente sin activar "Agregar" por accidente */}
              {isVisibleSide && (
                <button
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Traer al frente ${producto.nombre}`}
                  className="absolute inset-0 z-20 rounded-2xl bg-crema/20 hover:bg-transparent transition-colors cursor-pointer"
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};