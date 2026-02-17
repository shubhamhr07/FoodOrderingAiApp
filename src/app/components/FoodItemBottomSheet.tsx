import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Clock, MapPin, Star } from 'lucide-react';
import { FoodItem } from '../types/food';
import { Button } from './ui/button';
import { useTheme } from '../contexts/ThemeContext';
import { useState } from 'react';

interface FoodItemBottomSheetProps {
  item: FoodItem | null;
  onClose: () => void;
  onAddToCart: (itemId: string, quantity: number) => void;
  currentQuantity?: number;
}

export function FoodItemBottomSheet({ 
  item, 
  onClose, 
  onAddToCart,
  currentQuantity = 0
}: FoodItemBottomSheetProps) {
  const { theme } = useTheme();
  const [quantity, setQuantity] = useState(currentQuantity || 1);

  if (!item) return null;

  const handleAdd = () => {
    onAddToCart(item.id, quantity);
    onClose();
  };

  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Backdrop */}
          <motion.div
            key="fooditem-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Bottom Sheet - Responsive: Bottom on mobile, Right panel on desktop */}
          <motion.div
            key="fooditem-sheet"
            initial={{ 
              y: typeof window !== 'undefined' && window.innerWidth >= 1024 ? 0 : '100%',
              x: typeof window !== 'undefined' && window.innerWidth >= 1024 ? '100%' : 0
            }}
            animate={{ y: 0, x: 0 }}
            exit={{ 
              y: typeof window !== 'undefined' && window.innerWidth >= 1024 ? 0 : '100%',
              x: typeof window !== 'undefined' && window.innerWidth >= 1024 ? '100%' : 0
            }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 lg:bottom-0 lg:top-0 lg:right-0 lg:left-auto lg:w-[480px] z-50 rounded-t-2xl lg:rounded-none overflow-hidden shadow-2xl max-h-[85vh] lg:max-h-full lg:h-screen"
            style={{ backgroundColor: theme.surface }}
          >
            {/* Handle Bar - Mobile only */}
            <div className="flex justify-center pt-3 pb-2 lg:hidden">
              <div className="w-12 h-1 bg-gray-300 rounded-full" />
            </div>

            <div className="overflow-y-auto max-h-[calc(85vh-80px)] lg:max-h-[calc(100vh-80px)] pb-24">
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
                >
                  <X className="w-5 h-5" />
                </button>
                
                {/* Rating Badge */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-sm">{item.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="px-5 py-5">
                {/* Header */}
                <div className="mb-4">
                  <h2 className="text-2xl font-bold mb-2">{item.name}</h2>
                  <p className="text-gray-500 mb-3">{item.description}</p>
                  
                  {/* Restaurant & Time */}
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{item.restaurant}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{item.prepTime}</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {item.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: `${theme.primary}20`,
                          color: theme.dark
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Price */}
                <div className="text-3xl font-bold mb-6" style={{ color: theme.dark }}>
                  ₹{item.price}
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div 
              className="absolute bottom-0 left-0 right-0 px-5 py-4 border-t shadow-2xl"
              style={{ backgroundColor: theme.surface }}
            >
              <div className="flex items-center gap-3">
                {/* Quantity Selector */}
                <div className="flex items-center gap-3 bg-gray-100 rounded-2xl px-2 py-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-2xl bg-white flex items-center justify-center shadow-sm"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-semibold w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-2xl bg-white flex items-center justify-center shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <Button
                  onClick={handleAdd}
                  className="flex-1 h-12 rounded-2xl text-base font-semibold"
                  style={{
                    backgroundColor: theme.primary,
                    color: theme.dark
                  }}
                >
                  Add to Cart • ₹{item.price * quantity}
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}