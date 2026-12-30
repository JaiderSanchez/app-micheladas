import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Citrus, Lock } from 'lucide-react';
import { productos } from './data/productos';
import { BrandLogo } from './components/BrandLogo';
import { MobileCarousel } from './components/MobileCarousel';
import { DeckCarousel } from './components/DeckCarousel';
import { CartButton } from './components/CartButton';
import { CartModal } from './components/CartModal';
import { AdminLogin } from './components/AdminLogin';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentPath === '/login' || currentPath === '/admin') {
    return <AdminLogin onBackToStore={() => navigateTo('/')} />;
  }

  const clasicas = productos.filter((p) => p.categoria === 'clasicas');
  const especiales = productos.filter((p) => p.categoria === 'especiales');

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
              className="md:hidden text-2xl font-bold text-tinta mb-6 border-b border-tinta/15 pb-2 flex items-center gap-2"
            >
              <Flame className="w-6 h-6 text-mango" /> Micheladas Clásicas
            </motion.h2>

            <MobileCarousel items={clasicas} label="micheladas clásicas" />

            <DeckCarousel
              items={clasicas}
              title="Micheladas Clásicas"
              icon={<Flame className="w-6 h-6 text-mango" />}
              label="micheladas clásicas"
            />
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
              className="md:hidden text-2xl font-bold text-tinta mb-6 border-b border-tinta/15 pb-2 flex items-center gap-2"
            >
              <Citrus className="w-6 h-6 text-primario" /> Especiales y Frutales
            </motion.h2>

            <MobileCarousel items={especiales} label="micheladas especiales" />

            <DeckCarousel
              items={especiales}
              title="Especiales y Frutales"
              icon={<Citrus className="w-6 h-6 text-primario" />}
              label="micheladas especiales"
            />
          </section>
        )}
      </main>

      {/* Enlace discreto para probar el acceso admin */}
      <footer className="mt-16 pt-6 border-t border-tinta/10 flex justify-center md:justify-end">
        <button
          type="button"
          onClick={() => navigateTo('/login')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-tinta/50 hover:text-primario transition-colors cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5" />
          Acceso administrador
        </button>
      </footer>

      <CartButton onOpenCart={() => setIsCartOpen(true)} />

      <AnimatePresence>
        {isCartOpen && <CartModal onClose={() => setIsCartOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

export default App;
