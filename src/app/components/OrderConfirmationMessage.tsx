import { Clock, CheckCircle2, ChefHat, UtensilsCrossed } from 'lucide-react';
import { OrderConfirmation } from '../types/food';

interface OrderConfirmationMessageProps {
  confirmation: OrderConfirmation;
}

export function OrderConfirmationMessage({ confirmation }: OrderConfirmationMessageProps) {
  // Sort outlets by readiness
  const sortedOutlets = [...confirmation.outlets].sort((a, b) => {
    const stateOrder = { ready: 0, preparing: 1, placed: 2 };
    return stateOrder[a.state as keyof typeof stateOrder] - stateOrder[b.state as keyof typeof stateOrder];
  });

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Order Confirmed! 🎉</h3>
            <p className="text-sm text-gray-600">Order #{confirmation.orderId}</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-green-200">
          <div className="text-sm text-gray-600">
            <span className="font-semibold">{confirmation.paymentMethod}</span>
          </div>
          <div className="text-xl font-bold text-gray-900">₹{confirmation.total}</div>
        </div>
      </div>

      {/* Pickup Details */}
      <div className="bg-[#DFFF32]/10 border border-[#DFFF32]/30 rounded-2xl p-3 shadow-sm">
        <p className="text-sm text-gray-700 text-center font-semibold">
          💡 Show your token numbers at pickup counters
        </p>
      </div>

      {/* Outlets */}
      <div className="space-y-2">
        {sortedOutlets.map((outlet) => (
          <div key={outlet.outlet} className="bg-white border-2 border-gray-200 rounded-2xl p-3 shadow-sm">
            {/* Outlet Header */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h4 className="font-bold text-sm text-gray-900">{outlet.outlet}</h4>
                <p className="text-xs text-gray-500">
                  {outlet.items.reduce((sum, item) => sum + item.quantity, 0)} items
                </p>
              </div>
              
              {/* State Badge */}
              {outlet.state === 'ready' && (
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-green-100 border border-green-300">
                  <UtensilsCrossed className="w-3 h-3 text-green-700" />
                  <span className="text-xs font-bold text-green-700">READY</span>
                </div>
              )}
              {outlet.state === 'preparing' && (
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-yellow-100 border border-yellow-300">
                  <ChefHat className="w-3 h-3 text-yellow-700" />
                  <span className="text-xs font-bold text-yellow-700">PREPARING</span>
                </div>
              )}
              {outlet.state === 'placed' && (
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-orange-100 border border-orange-300">
                  <Clock className="w-3 h-3 text-orange-700" />
                  <span className="text-xs font-bold text-orange-700">PLACED</span>
                </div>
              )}
            </div>

            {/* Token */}
            <div className="bg-[#1C2120] rounded-2xl p-2.5 mb-2 shadow-sm">
              <p className="text-xs text-[#DFFF32]/70">Token Number</p>
              <p className="text-2xl font-bold text-[#DFFF32]">#{outlet.token}</p>
            </div>

            {/* Ready Time */}
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <Clock className="w-3.5 h-3.5" />
              <span>
                {outlet.state === 'ready' 
                  ? <span className="font-semibold text-green-700">Ready now! 🎉</span>
                  : outlet.state === 'preparing'
                  ? `Ready in ~${outlet.readyIn} mins`
                  : `Ready by ${outlet.readyTime}`
                }
              </span>
            </div>

            {/* Items List */}
            <div className="mt-2 pt-2 border-t border-gray-200">
              <div className="space-y-1">
                {outlet.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <span className="text-gray-700">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-semibold text-gray-900">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}