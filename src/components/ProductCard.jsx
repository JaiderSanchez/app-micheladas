import { motion } from 'framer-motion';
import { ShoppingCart, Play } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export const ProductCard = ({ producto, index = 0 }) => {
  const agregarAlCarrito = useCartStore((state) => state.agregarAlCarrito);

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl overflow-hidden shadow-md border border-tinta/10 flex flex-col justify-between"
    >
      {/* Contenedor multimedia: reproduce video corto si existe, o muestra la imagen */}
      <div className="relative w-full h-52 bg-tinta/5 overflow-hidden">
        {producto.video ? (
          <>
            <video
              src={producto.video}
              poster={producto.imagen}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-3 right-3 bg-tinta/75 backdrop-blur-xs text-lima text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
              <Play className="w-3 h-3 fill-lima" /> Clip
            </span>
          </>
        ) : (
          <img
            src={producto.imagen}
            alt={producto.nombre}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-tinta mb-1">{producto.nombre}</h3>
          <p className="text-tinta/75 text-sm mb-4 line-clamp-2">{producto.descripcion}</p>
        </div>

        <div className="flex justify-between items-center mt-4 pt-2 border-t border-tinta/5">
          <span className="text-lg font-extrabold text-primario bg-mango/25 px-3 py-1 rounded-lg">
            ${producto.precio.toLocaleString('es-CO')}
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            onClick={() => agregarAlCarrito(producto)}
            className="bg-primario hover:bg-tinta text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <ShoppingCart className="w-4 h-4 text-lima" />
            Agregar
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
