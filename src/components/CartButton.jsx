import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export const CartButton = ({ onOpenCart }) => {
  const carrito = useCartStore((state) => state.carrito);
  const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);

  if (totalItems === 0) return null;

  return (
    <button
      onClick={onOpenCart}
      aria-label="Abrir carrito de compras"
      className="fixed bottom-6 right-6 bg-primario hover:bg-tinta text-white p-4 rounded-full shadow-xl transition-transform hover:scale-110 flex items-center justify-center z-50 cursor-pointer"
    >
      <ShoppingCart className="w-7 h-7 text-lima" />
      <span className="absolute -top-2 -right-2 bg-mango text-tinta text-xs font-extrabold w-6 h-6 rounded-full flex items-center justify-center border-2 border-crema shadow-xs">
        {totalItems}
      </span>
    </button>
  );
};
