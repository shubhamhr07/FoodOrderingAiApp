import { AnimatePresence, motion } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, Store } from 'lucide-react';
import { CartItem, OutletPickupInfo } from '../types/food';
import { Button } from './ui/button';
import { CheckoutFlow } from './CheckoutFlow';
import { useState } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onAddMore: () => void;
  onAddCheckoutMessage?: (cartItems: CartItem[], total: number) => void;
  onAddPaymentMessage?: (method: string) => void;
  onAddOrderConfirmation?: (orderId: string, paymentMethod: string, outlets: OutletPickupInfo[], total: number) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onAddMore,
  onAddCheckoutMessage,
  onAddPaymentMessage,
  onAddOrderConfirmation,
}: CartDrawerProps) {
  const [showCheckout, setShowCheckout] = useState(false);
  
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Group cart items by restaurant/outlet
  const groupedCart = cart.reduce((groups, item) => {
    const restaurant = item.restaurant;
    if (!groups[restaurant]) {
      groups[restaurant] = [];
    }
    groups[restaurant].push(item);
    return groups;
  }, {} as Record<string, CartItem[]>);

  const outlets = Object.keys(groupedCart);

  const handleProceedToCheckout = () => {
    setShowCheckout(true);
  };

  const handleConfirmOrder = () => {
    setShowCheckout(false);
    onCheckout();
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="cart-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/40 z-40"
            />

            {/* Drawer - Responsive: Bottom sheet on mobile, Right panel on desktop */}
            <motion.div
              key="cart-drawer"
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
              className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:right-0 lg:left-auto lg:w-[480px] lg:h-screen bg-white rounded-t-2xl lg:rounded-none shadow-md z-50 max-h-[85vh] lg:max-h-screen flex flex-col"
            >
              {/* Handle - Mobile only */}
              <div className="flex justify-center pt-3 pb-2 lg:hidden">
                <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-6 pb-3 pt-2 border-b">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Your Cart</h2>
                  <p className="text-xs text-gray-500 mt-1">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'}
                    {outlets.length > 1 && (
                      <> • {outlets.length} pickup locations</>
                    )}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-700" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto pb-24 lg:pb-28">
                {cart.length === 0 ? (
                  <div className="text-center py-12 px-6">
                    <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500 mb-4">Your cart is empty</p>
                    <Button
                      onClick={() => {
                        onClose();
                        onAddMore();
                      }}
                      className="bg-gradient-to-r from-orange-500 to-pink-500 text-white"
                    >
                      Start Shopping
                    </Button>
                  </div>
                ) : (
                  <>
                    {/* Grouped by Outlet - Flat Hierarchy Design */}
                    {outlets.map((outlet, outletIndex) => {
                      const outletItems = groupedCart[outlet];
                      const outletItemCount = outletItems.reduce((sum, item) => sum + item.quantity, 0);
                      
                      // Mock operational data
                      const counterNumber = outletIndex + 2;
                      const readyTime = outletIndex === 0 ? 5 : 8;
                      
                      return (
                        <div key={outlet} className="pt-5 pb-3">
                          {/* Outlet Section Header - Typography Hierarchy */}
                          <div className="px-6 mb-2.5">
                            {/* Large Outlet Title - Stronger Anchor */}
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{outlet}</h3>
                            
                            {/* Small Metadata Line */}
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span>Counter {counterNumber}</span>
                              <span className="text-gray-300">•</span>
                              <span className="text-green-600 font-medium">Ready in {readyTime} min</span>
                              <span className="text-gray-300">•</span>
                              <span>{outletItemCount} {outletItemCount === 1 ? 'item' : 'items'}</span>
                            </div>
                          </div>

                          {/* Thin Divider */}
                          <div className="h-px bg-gray-200 mx-6 mb-2" />

                          {/* Items - Compact Utility Rows */}
                          <div>
                            {outletItems.map((item, itemIndex) => (
                              <div
                                key={item.id}
                                className="flex items-center gap-3 px-6 py-2.5 hover:bg-gray-50 transition-colors"
                              >
                                {/* Small Image - 44px */}
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                                />
                                
                                {/* Name & Price */}
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-semibold text-sm text-gray-900 line-clamp-1 leading-tight">{item.name}</h4>
                                  <p className="font-bold text-base text-gray-900 mt-0.5">₹{item.price}</p>
                                </div>

                                {/* Stronger Stepper - Higher Contrast */}
                                <div className="flex items-center bg-gray-200 rounded-lg border border-gray-300">
                                  <button
                                    onClick={() => {
                                      if (item.quantity === 1) {
                                        onRemoveItem(item.id);
                                      } else {
                                        onUpdateQuantity(item.id, item.quantity - 1);
                                      }
                                    }}
                                    className="w-11 h-11 flex items-center justify-center hover:bg-gray-300 rounded-l-lg transition-colors active:bg-gray-400"
                                  >
                                    <Minus className="w-5 h-5 text-gray-800" strokeWidth={3} />
                                  </button>
                                  <span className="w-11 text-center font-bold text-base text-gray-900">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                    className="w-11 h-11 flex items-center justify-center hover:bg-gray-300 rounded-r-lg transition-colors active:bg-gray-400"
                                  >
                                    <Plus className="w-5 h-5 text-gray-800" strokeWidth={3} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>

              {/* Sticky Footer - Fixed Bottom */}
              {cart.length > 0 && (
                <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200">
                  {/* Unified Summary - Single Cohesive Surface */}
                  <div className="px-6 py-4">
                    {/* Bill Summary - Inline */}
                    <div className="flex items-center justify-between text-sm mb-3">
                      <div className="flex items-center gap-3 text-gray-600">
                        <span>Subtotal ₹{subtotal}</span>
                        <span className="text-gray-300">•</span>
                        <span>Tax ₹{tax}</span>
                      </div>
                      <div className="font-bold text-lg text-gray-900">₹{total}</div>
                    </div>
                    
                    {/* CTA Button */}
                    <Button
                      onClick={handleProceedToCheckout}
                      className="w-full bg-[#DFFF32] hover:bg-[#c5e62a] text-[#1C2120] rounded-xl h-14 text-base font-bold"
                    >
                      Pay Now
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
      
      {/* Checkout Flow - Outside main AnimatePresence */}
      <CheckoutFlow
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        cart={cart}
        total={total}
        onConfirm={handleConfirmOrder}
        onAddCheckoutMessage={onAddCheckoutMessage}
        onAddPaymentMessage={onAddPaymentMessage}
        onAddOrderConfirmation={onAddOrderConfirmation}
      />
    </>
  );
}