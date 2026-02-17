import { motion } from 'motion/react';
import { X, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { Button } from './ui/button';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface OrderDetails {
  id: string;
  restaurant: string;
  total: number;
  date: string;
  time?: string;
  items: OrderItem[] | number;
  status?: string;
  pickupLocation?: string;
  chatHistory?: Array<{
    type: 'user' | 'ai';
    content: string;
    timestamp: string;
  }>;
}

interface OrderHistoryModalProps {
  order: OrderDetails | null;
  onClose: () => void;
}

export function OrderHistoryModal({ order, onClose }: OrderHistoryModalProps) {
  if (!order) return null;

  // Mock chat history for the order
  const mockChatHistory = [
    { type: 'user' as const, content: 'I want pizza', timestamp: '1:25 PM' },
    { type: 'ai' as const, content: 'Great! Found 5 pizza options from Pizza Corner 🍕', timestamp: '1:25 PM' },
    { type: 'user' as const, content: 'Show me vegetarian options', timestamp: '1:26 PM' },
    { type: 'ai' as const, content: 'Here are the veg pizzas available!', timestamp: '1:26 PM' },
  ];

  const orderItems = typeof order.items === 'number' 
    ? [
        { name: 'Margherita Pizza', quantity: 1, price: 299 },
        { name: 'Garlic Bread', quantity: 1, price: 99 },
      ]
    : order.items;

  return (
    <div className="fixed inset-0 z-50 flex items-end lg:items-center lg:justify-center">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="relative w-full lg:max-w-3xl bg-white rounded-t-3xl lg:rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-4 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="font-bold text-xl">{order.restaurant}</h2>
            <p className="text-sm text-gray-500">{order.date}</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {/* Order Status */}
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-green-900">Order Collected</h3>
                <p className="text-sm text-green-700">
                  {order.time || 'Today, 1:30 PM'}
                </p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="font-semibold mb-3">Order Items</h3>
            <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
              {orderItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-semibold text-sm">
                      {item.quantity}×
                    </div>
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span className="font-semibold">₹{item.price * item.quantity}</span>
                </div>
              ))}
              
              <div className="border-t pt-3 mt-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">Total</span>
                  <span className="font-bold text-xl text-orange-600">₹{order.total}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pickup Location */}
          <div>
            <h3 className="font-semibold mb-3">Pickup Location</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-900">{order.restaurant}</p>
                  <p className="text-sm text-blue-700">
                    Building A - Main Cafeteria, Counter 3
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chat History */}
          <div>
            <h3 className="font-semibold mb-3">Conversation History</h3>
            <div className="space-y-3">
              {mockChatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                      msg.type === 'user'
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        msg.type === 'user' ? 'text-gray-300' : 'text-gray-500'
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order ID */}
          <div className="text-center">
            <p className="text-xs text-gray-400">Order ID: {order.id}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-white border-t px-4 py-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 rounded-xl border-2 h-12"
              onClick={onClose}
            >
              Close
            </Button>
            <Button
              className="flex-1 rounded-xl h-12 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white"
            >
              Reorder
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
