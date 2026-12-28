import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  X,
  Trash2,
  Minus,
  Plus,
  Smartphone,
} from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export const CartModal = ({ onClose }) => {
  const { carrito, agregarAlCarrito, disminuirCantidad, eliminarDelCarrito } =
    useCartStore();

  const [nombre, setNombre] = useState('');
  const [direccion, setDireccion] = useState('');
  const [notas, setNotas] = useState('');
  const [metodoPago, setMetodoPago] = useState('efectivo');

  const transferenciaRef = useRef(null);

  useEffect(() => {
    if (metodoPago === 'transferencia' && transferenciaRef.current) {
      setTimeout(() => {
        transferenciaRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }, 150);
    }
  }, [metodoPago]);

  const total = carrito.reduce(
    (sum, item) => sum + item.precio * item.cantidad,
    0
  );

  const enviarPedidoWhatsApp = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !direccion.trim()) {
      alert('Por favor, ingresa tu nombre y dirección para el domicilio.');
      return;
    }

    const numeroAmigos = '573012169853'; // Reemplazar con el número real de Micheladas DyC

    const detallesFormateados = carrito
      .map(
        (item) =>
          `- ${item.cantidad}x ${item.nombre} ($${(
            item.precio * item.cantidad
          ).toLocaleString('es-CO')})`
      )
      .join('\n');

    const textoBase = `¡Hola Micheladas DyC! Quiero hacer un pedido:\n\nCliente: ${nombre}\nDirección: ${direccion}\nNotas: ${
      notas || 'Ninguna'
    }\n\nDetalles del pedido:\n${detallesFormateados}\n\nTotal a pagar: $${total.toLocaleString(
      'es-CO'
    )}\nMétodo de pago: ${metodoPago.toUpperCase()}`;

    const textoCodificado = encodeURIComponent(textoBase);
    window.open(
      `https://wa.me/${numeroAmigos}?text=${textoCodificado}`,
      '_blank'
    );
  };

  if (carrito.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-tinta/60 backdrop-blur-xs flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="bg-white p-8 rounded-2xl border border-tinta/15 text-center w-full max-w-md shadow-xl"
        >
          <ShoppingCart className="w-16 h-16 text-mango mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-tinta mb-2">
            Tu carrito está vacío
          </h2>
          <p className="text-tinta/70 mb-6">
            Agrega unas micheladas bien frías para continuar.
          </p>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={onClose}
            className="bg-primario hover:bg-tinta text-white px-6 py-2.5 rounded-xl w-full font-semibold transition-colors cursor-pointer"
          >
            Volver al menú
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 bg-tinta/60 backdrop-blur-xs flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
        className="bg-white rounded-2xl border border-tinta/15 w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Cabecera */}
        <div className="flex justify-between items-center p-4 border-b border-tinta/10">
          <h2 className="text-xl font-bold text-tinta">Tu Pedido</h2>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="text-tinta/60 hover:text-tinta p-1 rounded-lg cursor-pointer"
          >
            <X className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Cuerpo Scrolleable */}
        <div className="p-4 overflow-y-auto flex-1">
          <div className="space-y-3 mb-6">
            <AnimatePresence initial={false}>
              {carrito.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                  className="flex gap-3 bg-crema p-3 rounded-xl border border-tinta/10 items-center"
                >
                  <img
                    src={item.imagen}
                    alt={item.nombre}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="text-tinta text-sm font-bold">
                      {item.nombre}
                    </h4>
                    <p className="text-primario font-bold text-sm">
                      ${(item.precio * item.cantidad).toLocaleString('es-CO')}
                    </p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => eliminarDelCarrito(item.id)}
                      aria-label={`Eliminar ${item.nombre}`}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                    <div className="flex items-center gap-2 bg-white border border-tinta/15 rounded-lg px-2 py-1">
                      <motion.button
                        whileTap={{ scale: 0.75 }}
                        onClick={() => disminuirCantidad(item.id)}
                        aria-label="Disminuir cantidad"
                        className="text-primario hover:text-tinta cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </motion.button>
                      <span className="text-tinta font-semibold text-sm min-w-[1rem] text-center">
                        {item.cantidad}
                      </span>
                      <motion.button
                        whileTap={{ scale: 0.75 }}
                        onClick={() => agregarAlCarrito(item)}
                        aria-label="Aumentar cantidad"
                        className="text-primario hover:text-tinta cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Formulario del cliente */}
          <form
            id="order-form"
            onSubmit={enviarPedidoWhatsApp}
            className="space-y-4"
          >
            <div>
              <label className="block text-tinta font-medium text-sm mb-1">
                Nombre completo *
              </label>
              <input
                type="text"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full bg-crema border border-tinta/20 text-tinta rounded-xl px-4 py-2 focus:outline-none focus:border-primario"
                placeholder="Ej: Carlos Gómez"
              />
            </div>
            <div>
              <label className="block text-tinta font-medium text-sm mb-1">
                Dirección / Barrio *
              </label>
              <input
                type="text"
                required
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                className="w-full bg-crema border border-tinta/20 text-tinta rounded-xl px-4 py-2 focus:outline-none focus:border-primario"
                placeholder="Ej: Calle 24 #18-40, Barrio Centro"
              />
            </div>
            <div>
              <label className="block text-tinta font-medium text-sm mb-1">
                Notas (Opcional)
              </label>
              <textarea
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
                className="w-full bg-crema border border-tinta/20 text-tinta rounded-xl px-4 py-2 focus:outline-none focus:border-primario resize-none h-20"
                placeholder="Ej: Sin picante, bastante limón o llamar al llegar."
              ></textarea>
            </div>

            <div>
              <label className="block text-tinta font-medium text-sm mb-2">
                Método de Pago *
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-tinta cursor-pointer">
                  <input
                    type="radio"
                    value="efectivo"
                    checked={metodoPago === 'efectivo'}
                    onChange={(e) => setMetodoPago(e.target.value)}
                    className="accent-primario"
                  />{' '}
                  Efectivo
                </label>
                <label className="flex items-center gap-2 text-tinta cursor-pointer">
                  <input
                    type="radio"
                    value="transferencia"
                    checked={metodoPago === 'transferencia'}
                    onChange={(e) => setMetodoPago(e.target.value)}
                    className="accent-primario"
                  />{' '}
                  Transferencia
                </label>
              </div>
            </div>

            <AnimatePresence>
              {metodoPago === 'transferencia' && (
                <motion.div
                  ref={transferenciaRef}
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="bg-crema p-4 rounded-xl border border-mango/60 mt-2"
                >
                  <h4 className="text-primario font-bold mb-2 flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-tinta" /> Datos para
                    Transferencia
                  </h4>
                  <p className="text-tinta text-sm">
                    <strong>Nequi:</strong> 301 216 9853
                  </p>
                  <p className="text-tinta text-sm">
                    <strong>Llave Bre-b:</strong> @llavebre-be
                  </p>
                  <p className="text-tinta/70 text-xs mt-2">
                    * Por favor, ten el comprobante listo para enviarlo por
                    WhatsApp.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

        {/* Footer de confirmación */}
        <div className="p-4 border-t border-tinta/10 bg-white">
          <div className="flex justify-between items-center mb-4">
            <span className="text-tinta/80 font-medium">Total a pagar:</span>
            <span className="text-2xl font-extrabold text-primario bg-mango/25 px-3 py-0.5 rounded-lg">
              ${total.toLocaleString('es-CO')}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            form="order-form"
            type="submit"
            className="w-full bg-primario hover:bg-tinta text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2.5 transition-colors shadow-md cursor-pointer"
            >

        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 text-lima shrink-0"
            aria-hidden="true"
        >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
            Confirmar y Enviar
        </motion.button>

        </div>
      </motion.div>
    </motion.div>
  );
};
