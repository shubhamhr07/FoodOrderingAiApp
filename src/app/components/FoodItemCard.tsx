import { FoodItem } from '../types/food';
import { Clock, Plus, Flame, Minus, Leaf, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface FoodItemCardProps {
  item: FoodItem;
  onAddToCart: () => void;
  quantity?: number;
  onUpdateQuantity?: (quantity: number) => void;
  onItemClick?: (item: FoodItem) => void;
}

export function FoodItemCard({ item, onAddToCart, quantity = 0, onUpdateQuantity, onItemClick }: FoodItemCardProps) {
  // Clicking card opens detail page
  const handleCardClick = (e: React.MouseEvent) => {
    // Don't trigger if clicking stepper or add button
    if ((e.target as HTMLElement).closest('.stepper-control, .add-button')) {
      return;
    }
    // Open detail page
    onItemClick?.(item);
  };

  // Quick tags for internal cafeteria (not ratings!)
  const getQuickTag = () => {
    if (item.tags?.includes('veg') || item.tags?.includes('healthy')) {
      return { icon: Leaf, label: 'Healthy', color: 'text-green-600 bg-green-50' };
    }
    if (item.tags?.includes('spicy')) {
      return { icon: Flame, label: 'Spicy', color: 'text-orange-600 bg-orange-50' };
    }
    // Default: show prep time
    return { icon: Zap, label: item.prepTime || '5 min', color: 'text-blue-600 bg-blue-50' };
  };

  const tag = getQuickTag();

  return (
    <motion.div
      onClick={handleCardClick}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer active:bg-gray-50"
    >
      {/* Compact horizontal layout */}
      <div className="flex gap-3 p-3">
        {/* Small clean image */}
        <div className="relative flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-16 h-16 object-cover rounded-lg"
          />
        </div>
        
        {/* Content - Minimal */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          {/* Name + Quick tag */}
          <div>
            <h3 className="font-semibold text-sm leading-tight mb-1 text-gray-900 line-clamp-1">
              {item.name}
            </h3>
            
            {/* Quick useful tag */}
            <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${tag.color}`}>
              <tag.icon className="w-3 h-3" />
              <span>{tag.label}</span>
            </div>
          </div>

          {/* Price + Add/Stepper */}
          <div className="flex items-center justify-between gap-2 mt-1">
            <span className="font-bold text-lg text-gray-900">₹{item.price}</span>
            
            {/* Conditional: Add button or Stepper */}
            {quantity === 0 ? (
              // Show simple Add button when quantity is 0
              <motion.button
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart();
                }}
                className="add-button h-9 px-4 bg-white hover:bg-[#DFFF32] border-2 border-gray-900 text-gray-900 rounded-full font-bold transition-all shadow-sm text-sm"
              >
                Add
              </motion.button>
            ) : (
              // Show stepper when quantity > 0 with animation
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="stepper-control flex items-center gap-1 bg-gray-100 rounded-full border border-gray-300 shadow-sm"
              >
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateQuantity?.(quantity - 1);
                  }}
                  className="h-9 w-9 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors"
                >
                  <Minus className="w-4 h-4 stroke-[2.5]" />
                </motion.button>
                
                <motion.span
                  key={quantity}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-sm font-bold min-w-[24px] text-center text-gray-900"
                >
                  {quantity}
                </motion.span>
                
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ backgroundColor: '#DFFF32' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateQuantity?.(quantity + 1);
                  }}
                  className="h-9 w-9 flex items-center justify-center hover:bg-[#DFFF32] rounded-full transition-colors"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                </motion.button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}