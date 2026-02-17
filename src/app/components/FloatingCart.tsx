import { Store, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';
import { CartItem } from '../types/food';

interface FloatingCartProps {
  cart: CartItem[];
  onClick: () => void;
  showPulse?: boolean;
}

export function FloatingCart({ cart, onClick, showPulse }: FloatingCartProps) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Get unique outlets
  const outlets = [...new Set(cart.map(item => item.restaurant))];
  const outletText = outlets.length === 1 
    ? outlets[0] 
    : `${outlets.length} outlets`;

  if (totalItems === 0) return null;

  return (
    <motion.button
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-40 ${
        showPulse ? 'animate-pulse' : ''
      }`}
    >
      <div className="bg-[#1a1a1a] text-white rounded-2xl shadow-md p-4 flex items-center justify-between">
        <div className="text-left">
          <div className="font-bold text-base">{totalItems} item{totalItems !== 1 ? 's' : ''}</div>
          <div className="text-xs text-white/70 flex items-center gap-1">
            <Store className="w-3 h-3" />
            {outletText}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="text-right">
            <div className="text-xs text-white/70">Total</div>
            <div className="font-bold text-lg text-[#CFFF04]">₹{totalPrice}</div>
          </div>
          <ChevronUp className="w-5 h-5 text-white" />
        </div>
      </div>
    </motion.button>
  );
}