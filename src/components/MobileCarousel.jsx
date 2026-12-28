import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from './ProductCard';

export const MobileCarousel = ({ items, label = 'productos' }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items || items.length === 0) return null;

  // Índice seguro sin necesidad de useEffect
  const safeIndex = activeIndex >= items.length ? 0 : activeIndex;

  const goToSlide = (nextIndex) => {
    if (nextIndex < 0) {
      setActiveIndex(items.length - 1);
    } else if (nextIndex >= items.length) {
      setActiveIndex(0);
    } else {
      setActiveIndex(nextIndex);
    }
  };

  const handleDragEnd = (_event, info) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold || info.velocity.x < -400) {
      goToSlide(safeIndex + 1);
    } else if (info.offset.x > swipeThreshold || info.velocity.x > 400) {
      goToSlide(safeIndex - 1);
    }
  };

  return (
    <div className="md:hidden relative select-none">
      {/* Ventana del carrusel */}
      <div className="overflow-hidden rounded-2xl">
        <motion.div
          className="flex cursor-grab active:cursor-grabbing"
          animate={{ x: `-${safeIndex * 100}%` }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={handleDragEnd}
        >
          {items.map((producto) => (
            <div key={producto.id} className="w-full shrink-0 px-1">
              <ProductCard producto={producto} index={0} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Controles laterales circulares */}
      {items.length > 1 && (
        <>
          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={() => goToSlide(safeIndex - 1)}
            aria-label={`Anterior ${label}`}
            className="absolute left-2 top-26 -translate-y-1/2 bg-white/95 hover:bg-white text-tinta border border-tinta/15 w-9 h-9 rounded-full shadow-md flex items-center justify-center z-10 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={() => goToSlide(safeIndex + 1)}
            aria-label={`Siguiente ${label}`}
            className="absolute right-2 top-26 -translate-y-1/2 bg-white/95 hover:bg-white text-tinta border border-tinta/15 w-9 h-9 rounded-full shadow-md flex items-center justify-center z-10 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </>
      )}

      {/* Indicadores de posición (puntos) */}
      {items.length > 1 && (
        <div
          className="flex items-center justify-center gap-2 mt-4"
          role="tablist"
          aria-label={`Indicadores de ${label}`}
        >
          {items.map((producto, idx) => {
            const isCurrent = idx === safeIndex;
            return (
              <button
                key={producto.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Ir a ${producto.nombre}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? 'w-7 bg-primario'
                    : 'w-2.5 bg-tinta/25 hover:bg-mango/70'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
