import { Message } from '../types/food';
import { MessageCircle, User, RefreshCw } from 'lucide-react';
import { FoodItemCard } from './FoodItemCard';
import { OrderConfirmationMessage } from './OrderConfirmationMessage';
import { motion } from 'motion/react';
import { CartItem } from '../types/food';

interface ChatMessageProps {
  message: Message;
  onAddToCart: (itemId: string) => void;
  cart?: CartItem[];
  onUpdateQuantity?: (itemId: string, quantity: number) => void;
  onItemClick?: (item: any) => void;
  onReorder?: (items: CartItem[]) => void;
}

export function ChatMessage({ message, onAddToCart, cart, onUpdateQuantity, onItemClick, onReorder }: ChatMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <div className={`flex flex-col gap-3 ${message.type === 'user' ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl px-4 py-3 shadow-sm ${
          message.type === 'user' 
            ? 'bg-[#1a1a1a] text-white max-w-[85%]' 
            : 'bg-white border border-gray-200 max-w-[85%]'
        }`}>
          <p className="text-base leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
        
        {message.foodItems && message.foodItems.length > 0 && (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3">
            {message.foodItems.map((item, index) => {
              const cartItem = cart?.find(c => c.id === item.id);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="w-full"
                >
                  <FoodItemCard 
                    item={item} 
                    onAddToCart={() => onAddToCart(item.id)}
                    quantity={cartItem?.quantity}
                    onUpdateQuantity={(quantity) => onUpdateQuantity && onUpdateQuantity(item.id, quantity)}
                    onItemClick={onItemClick}
                  />
                </motion.div>
              );
            })}
          </div>
        )}

        {message.orderConfirmation && (
          <div className="w-full max-w-md">
            <OrderConfirmationMessage 
              confirmation={message.orderConfirmation}
            />
          </div>
        )}

        {message.reorderData && onReorder && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => onReorder(message.reorderData!.items)}
            className="bg-[#DFFF32] text-[#1C2120] font-bold py-3 px-5 rounded-xl flex items-center gap-2 shadow-md hover:shadow-lg transition-shadow"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Reorder</span>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}