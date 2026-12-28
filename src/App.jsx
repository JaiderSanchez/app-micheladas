import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Citrus } from 'lucide-react';
import { productos } from './data/productos';
import { BrandLogo } from './components/BrandLogo';
import { ProductCard } from './components/ProductCard';
import { MobileCarousel } from './components/MobileCarousel';
import { CartButton } from './components/CartButton';
import { CartModal } from './components/CartModal';

function App() {
  const clasicas = productos.filter((p) => p.categoria === 'clasicas');
  const especiales = productos.filter((p) => p.categoria === 'especiales');
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-crema text-tinta p-4 md:p-8 max-w-7xl mx-auto font-sans relative pb-24">
      <motion.header
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-8 text-center md:text-left mt-4"
      >
        <BrandLogo />
        <p className="text-primario mt-2 text-lg font-medium">
          Bien frías, ácidas y con el toque perfecto para calmar el calor 🍋🍻
        </p>
      </motion.header>

      <main className="space-y-12">
        {/* Sección de Micheladas Clásicas */}
        {clasicas.length > 0 && (
          <section>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold text-tinta mb-6 border-b border-tinta/15 pb-2 flex items-center gap-2"
            >
              <Flame className="w-6 h-6 text-mango" /> Micheladas Clásicas
            </motion.h2>

            {/* Vista Móvil: Carrusel */}
            <MobileCarousel items={clasicas} label="micheladas clásicas" />

            {/* Vista Escritorio / Tablet: Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clasicas.map((producto, index) => (
                <ProductCard
                  key={producto.id}
                  producto={producto}
                  index={index}
                />
              ))}
            </div>
          </section>
        )}

        {/* Sección de Micheladas Especiales y Frutales */}
        {especiales.length > 0 && (
          <section>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold text-tinta mb-6 border-b border-tinta/15 pb-2 flex items-center gap-2"
            >
              <Citrus className="w-6 h-6 text-primario" /> Especiales y Frutales
            </motion.h2>

            {/* Vista Móvil: Carrusel */}
            <MobileCarousel items={especiales} label="micheladas especiales" />

            {/* Vista Escritorio / Tablet: Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {especiales.map((producto, index) => (
                <ProductCard
                  key={producto.id}
                  producto={producto}
                  index={index}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <CartButton onOpenCart={() => setIsCartOpen(true)} />

      <AnimatePresence>
        {isCartOpen && <CartModal onClose={() => setIsCartOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

export default App;
