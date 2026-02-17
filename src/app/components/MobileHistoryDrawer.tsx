import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, ShoppingBag, ChefHat, UtensilsCrossed } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { Message } from '../types/food';

interface MobileHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNewChat: () => void;
}

export function MobileHistoryDrawer({ isOpen, onClose, onNewChat }: MobileHistoryDrawerProps) {
  const { theme } = useTheme();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="history-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            key="history-drawer"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 bottom-0 z-50 w-80 shadow-2xl lg:hidden flex flex-col"
            style={{ backgroundColor: theme.surface }}
          >
            {/* Header */}
            <div className="border-b px-4 py-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: theme.primary, color: theme.dark }}
                  >
                    🍜
                  </div>
                  <div>
                    <h1 className="font-bold text-xl">Foodie</h1>
                    <p className="text-xs text-gray-500">Cafeteria Ordering</p>
                  </div>
                </div>
                
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center rounded-2xl hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Chat History Heading with New Chat Button */}
            <div className="px-4 py-3 border-b flex items-center justify-between">
              <h2 className="font-semibold text-sm text-gray-500">CHAT</h2>
              <button
                onClick={() => {
                  onNewChat();
                  onClose();
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                style={{ backgroundColor: theme.primary, color: theme.dark }}
                title="Start New Chat"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm font-semibold">New</span>
              </button>
            </div>
            
            {/* Chat History List */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="space-y-3">
                {/* Mock chat history items - matching desktop */}
                {[
                  { id: '1', title: 'Pizza and Garlic Bread', time: 'Today, 1:30 PM', status: 'ready' },
                  { id: '2', title: 'Biryani Lunch', time: 'Yesterday', status: 'preparing' },
                  { id: '3', title: 'Healthy Salad Bowl', time: 'Feb 9', status: 'cart', cartCount: 3 },
                  { id: '4', title: 'Burger Combo', time: 'Feb 8', status: 'cart', cartCount: 2 },
                  { id: '5', title: 'South Indian Breakfast', time: 'Feb 7' },
                ].map((chat) => (
                  <div
                    key={chat.id}
                    onClick={onClose}
                    className="bg-gray-50 hover:bg-gray-100 rounded-2xl p-3 cursor-pointer transition-colors border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-sm line-clamp-1 flex-1">{chat.title}</h3>
                      {chat.status === 'cart' && (
                        <div 
                          className="flex items-center gap-1 px-2 py-0.5 rounded-md ml-2 flex-shrink-0 bg-gray-200"
                        >
                          <ShoppingBag className="w-3 h-3 text-gray-700" />
                          <span className="text-xs font-semibold text-gray-700">{chat.cartCount}</span>
                        </div>
                      )}
                      {chat.status === 'preparing' && (
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-md ml-2 flex-shrink-0 bg-orange-100">
                          <ChefHat className="w-3 h-3 text-orange-600" />
                          <span className="text-xs font-semibold text-orange-600">Preparing</span>
                        </div>
                      )}
                      {chat.status === 'ready' && (
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-md ml-2 flex-shrink-0 bg-green-100">
                          <UtensilsCrossed className="w-3 h-3 text-green-600" />
                          <span className="text-xs font-semibold text-green-600">Ready</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">{chat.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer - Settings/Theme */}
            <div className="border-t p-4">
              <button 
                onClick={onClose}
                className="w-full py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 transition-colors font-medium text-sm"
              >
                Settings & Theme
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}