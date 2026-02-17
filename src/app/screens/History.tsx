import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle2,
  ShoppingBag,
  Star,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

const MOCK_ORDERS = [
  {
    id: 'ORD1234567',
    date: '2026-02-09',
    time: '7:30 PM',
    items: [
      { name: 'Margherita Pizza', quantity: 1, price: 299 },
      { name: 'Garlic Bread', quantity: 1, price: 99 },
    ],
    total: 438,
    platform: 'Swiggy',
    status: 'delivered',
    restaurant: 'Pizza Hut',
    rating: 5
  },
  {
    id: 'ORD1234566',
    date: '2026-02-08',
    time: '2:15 PM',
    items: [
      { name: 'Chicken Biryani', quantity: 2, price: 250 },
      { name: 'Raita', quantity: 1, price: 40 },
    ],
    total: 585,
    platform: 'Zomato',
    status: 'delivered',
    restaurant: 'Paradise Biryani',
    rating: 4
  },
  {
    id: 'ORD1234565',
    date: '2026-02-07',
    time: '9:00 PM',
    items: [
      { name: 'McSpicy Burger', quantity: 2, price: 189 },
      { name: 'French Fries', quantity: 2, price: 99 },
    ],
    total: 621,
    platform: 'Swiggy',
    status: 'delivered',
    restaurant: 'McDonald\'s',
    rating: 0
  },
];

export function History() {
  const navigate = useNavigate();
  const [orders] = useState(MOCK_ORDERS);

  const handleReorder = (order: any) => {
    navigate('/chat', { state: { reorder: order } });
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-white border-b px-4 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate('/chat')}
          className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="font-bold text-xl">Order History</h1>
          <p className="text-sm text-gray-500">{orders.length} past orders</p>
        </div>
      </header>

      {/* Orders List */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 mb-2">No orders yet</p>
              <p className="text-sm text-gray-400 mb-6">
                Start ordering to see your history here
              </p>
              <Button
                onClick={() => navigate('/chat')}
                className="bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl"
              >
                Start Ordering
              </Button>
            </div>
          ) : (
            orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border-2 border-gray-100 rounded-2xl p-4 hover:border-orange-200 transition-colors"
              >
                {/* Order Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{order.restaurant}</h3>
                    <p className="text-sm text-gray-500">
                      {order.date} • {order.time}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    Delivered
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-1 mb-3 pb-3 border-b">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.quantity}x {item.name}
                      </span>
                      <span className="text-gray-800">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-500">Total paid</span>
                    <p className="font-bold text-lg text-orange-600">₹{order.total}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {order.rating === 0 ? (
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-2"
                      >
                        <Star className="w-4 h-4 mr-1" />
                        Rate
                      </Button>
                    ) : (
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{order.rating}.0</span>
                      </div>
                    )}
                    
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white rounded-xl"
                      onClick={() => handleReorder(order)}
                    >
                      <RefreshCw className="w-4 h-4 mr-1" />
                      Reorder
                    </Button>
                  </div>
                </div>

                {/* Order ID */}
                <p className="text-xs text-gray-400 mt-3">Order #{order.id}</p>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
