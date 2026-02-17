import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Clock, CreditCard, Check, Store, Smartphone, Wallet, Building2, CheckCircle2, ChefHat, UtensilsCrossed } from 'lucide-react';
import { Button } from './ui/button';
import { CartItem, OutletPickupInfo } from '../types/food';

interface CheckoutFlowProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  total: number;
  onConfirm: () => void;
  onAddCheckoutMessage?: (cartItems: CartItem[], total: number) => void;
  onAddPaymentMessage?: (method: string) => void;
  onAddOrderConfirmation?: (orderId: string, paymentMethod: string, outlets: OutletPickupInfo[], total: number) => void;
  onAddTrackingMessage?: (orderId: string, status: 'confirmed' | 'preparing' | 'ready', outlets: OutletPickupInfo[]) => void;
}

type FlowScreen = 'payment' | 'processing' | 'confirmed';

interface OutletTracking {
  outlet: string;
  token: number;
  state: 'placed' | 'preparing' | 'ready';
  readyIn: number;
  readyTime: string;
}

export function CheckoutFlow({ 
  isOpen, 
  onClose, 
  cart, 
  total, 
  onConfirm, 
  onAddCheckoutMessage,
  onAddPaymentMessage,
  onAddOrderConfirmation,
  onAddTrackingMessage
}: CheckoutFlowProps) {
  const [screen, setScreen] = useState<FlowScreen>('payment');
  const [paymentMethod, setPaymentMethod] = useState<string>('');
  const [orderId, setOrderId] = useState<string>('');
  const [outletTracking, setOutletTracking] = useState<OutletTracking[]>([]);

  // Get unique outlets
  const outlets = [...new Set(cart.map(item => item.restaurant))];

  // Add checkout message when modal opens
  useEffect(() => {
    if (isOpen && screen === 'payment' && onAddCheckoutMessage) {
      onAddCheckoutMessage(cart, total);
    }
  }, [isOpen]); // Only trigger when modal opens

  // Generate order data ONCE when payment completes
  useEffect(() => {
    if (screen === 'confirmed' && outletTracking.length === 0) {
      // Generate order ID
      const newOrderId = `ORD${Math.floor(Math.random() * 10000)}`;
      setOrderId(newOrderId);

      // Generate outlet tracking data with stable token numbers
      const tracking = outlets.map((outlet, index) => {
        // All orders start in "preparing" state
        const state = 'preparing';
        
        // Generate token number (stable, won't change)
        const tokenNumber = Math.floor(100 + Math.random() * 900);
        
        // Generate ready time (5-15 minutes for preparing)
        const readyMinutes = 5 + Math.floor(Math.random() * 10);
        
        return {
          outlet,
          token: tokenNumber,
          state: state as 'placed' | 'preparing' | 'ready',
          readyIn: readyMinutes,
          readyTime: new Date(Date.now() + readyMinutes * 60000).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
        };
      });

      setOutletTracking(tracking);

      // Add order confirmation message to chat
      if (onAddOrderConfirmation) {
        const outletsWithItems: OutletPickupInfo[] = tracking.map(track => ({
          ...track,
          items: cart.filter(item => item.restaurant === track.outlet)
        }));
        onAddOrderConfirmation(newOrderId, paymentMethod, outletsWithItems, total);
      }
    }
  }, [screen, outlets, outletTracking.length]);

  const handlePaymentSelect = (method: string) => {
    const methodNames = {
      'upi': 'UPI',
      'card': 'Credit/Debit Card',
      'wallet': 'Wallet',
      'cash': 'Pay at Counter'
    };
    
    setPaymentMethod(method);
    
    // Add payment method message to chat
    if (onAddPaymentMessage) {
      onAddPaymentMessage(methodNames[method as keyof typeof methodNames] || method);
    }
    
    setScreen('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      setScreen('confirmed');
    }, 2000);
  };

  const handleDone = () => {
    onConfirm();
    // Reset all state
    setScreen('payment');
    setPaymentMethod('');
    setOrderId('');
    setOutletTracking([]);
    onClose();
  };

  const handleCloseAndReset = () => {
    setScreen('payment');
    setPaymentMethod('');
    setOrderId('');
    setOutletTracking([]);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="checkout-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={screen === 'processing' ? undefined : handleCloseAndReset}
            className="fixed inset-0 bg-black/40 z-50"
          />

          {/* Modal - Responsive: Bottom sheet on mobile, Right panel on desktop */}
          <motion.div
            key="checkout-modal"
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
            className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:right-0 lg:left-auto lg:w-[480px] bg-white rounded-t-3xl lg:rounded-none shadow-2xl z-50 h-screen flex flex-col"
          >
            {/* Payment Gateway Screen */}
            {screen === 'payment' && (
              <>
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <h2 className="text-2xl font-bold text-gray-900">Choose Payment</h2>
                  <button
                    onClick={handleCloseAndReset}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-700" />
                  </button>
                </div>

                {/* Payment Methods */}
                <div className="flex-1 overflow-y-auto px-6 py-6">
                  <div className="space-y-4">
                    {/* Total Amount Card */}
                    <div className="bg-gradient-to-br from-[#DFFF32]/20 to-[#C5C1AC]/20 rounded-2xl p-4 border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                      <p className="text-3xl font-bold text-gray-900">₹{total}</p>
                      <p className="text-xs text-gray-500 mt-2">{cart.reduce((sum, item) => sum + item.quantity, 0)} items from {outlets.length} outlet{outlets.length > 1 ? 's' : ''}</p>
                    </div>

                    {/* Payment Options */}
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-gray-700 mb-3">Select Payment Method</p>
                      
                      {/* UPI */}
                      <button
                        onClick={() => handlePaymentSelect('upi')}
                        className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-[#DFFF32] bg-white hover:bg-[#DFFF32]/5 transition-all"
                      >
                        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                          <Smartphone className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-bold text-gray-900">UPI</p>
                          <p className="text-sm text-gray-600">Google Pay, PhonePe, Paytm</p>
                        </div>
                      </button>

                      {/* Cards */}
                      <button
                        onClick={() => handlePaymentSelect('card')}
                        className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-[#DFFF32] bg-white hover:bg-[#DFFF32]/5 transition-all"
                      >
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                          <CreditCard className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-bold text-gray-900">Credit / Debit Card</p>
                          <p className="text-sm text-gray-600">Visa, Mastercard, Rupay</p>
                        </div>
                      </button>

                      {/* Wallet */}
                      <button
                        onClick={() => handlePaymentSelect('wallet')}
                        className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-[#DFFF32] bg-white hover:bg-[#DFFF32]/5 transition-all"
                      >
                        <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                          <Wallet className="w-6 h-6 text-orange-600" />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-bold text-gray-900">Wallets</p>
                          <p className="text-sm text-gray-600">Paytm, Amazon Pay, Others</p>
                        </div>
                      </button>

                      {/* Cash */}
                      <button
                        onClick={() => handlePaymentSelect('cash')}
                        className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-[#DFFF32] bg-white hover:bg-[#DFFF32]/5 transition-all"
                      >
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-green-600" />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-bold text-gray-900">Pay at Counter</p>
                          <p className="text-sm text-gray-600">Cash payment during pickup</p>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Processing Screen */}
            {screen === 'processing' && (
              <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 border-4 border-[#DFFF32] border-t-transparent rounded-full mb-6"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Processing Payment...</h3>
                <p className="text-gray-600 text-center">Please wait while we confirm your order</p>
              </div>
            )}

            {/* Confirmed Screen - MULTI-OUTLET PICKUP TRACKER */}
            {screen === 'confirmed' && (() => {
              // Sort by readiness (ready first)
              const sortedOutlets = [...outletTracking].sort((a, b) => {
                const stateOrder = { ready: 0, preparing: 1, placed: 2 };
                return stateOrder[a.state as keyof typeof stateOrder] - stateOrder[b.state as keyof typeof stateOrder];
              });

              return (
                <div className="flex-1 flex flex-col overflow-hidden">
                  {/* Header - Compact */}
                  <div className="px-6 pt-8 pb-4 border-b bg-white">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                      className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto"
                    >
                      <CheckCircle2 className="w-9 h-9 text-green-600" />
                    </motion.div>

                    <motion.h2
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-2xl font-bold text-gray-900 text-center mb-2"
                    >
                      Order Confirmed! 🎉
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-sm text-gray-500 text-center"
                    >
                      Order #{orderId}
                    </motion.p>
                  </div>

                  {/* Scrollable Outlet List - PRIMARY CONTENT */}
                  <div className="flex-1 overflow-y-auto px-6 py-6 bg-gray-50">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-3"
                    >
                      {/* Helper Text */}
                      <div className="bg-[#DFFF32]/20 border border-[#DFFF32]/30 rounded-2xl p-3 mb-4 shadow-sm">
                        <p className="text-sm text-gray-700 text-center">
                          💡 <span className="font-semibold">Show your token numbers at pickup counters</span>
                        </p>
                      </div>

                      {/* Outlet Rows - FLAT LIST */}
                      {sortedOutlets.map((tracking, index) => (
                        <motion.div
                          key={tracking.outlet}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 + index * 0.1 }}
                          className="bg-white rounded-2xl p-4 border-2 border-gray-200 shadow-sm"
                        >
                          {/* Outlet Name & State Badge */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-bold text-base text-gray-900">{tracking.outlet}</h3>
                            </div>
                            
                            {/* State Badge - Color Coded */}
                            {tracking.state === 'ready' && (
                              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-green-100 border border-green-300">
                                <UtensilsCrossed className="w-3.5 h-3.5 text-green-700" />
                                <span className="text-xs font-bold text-green-700">READY</span>
                              </div>
                            )}
                            {tracking.state === 'preparing' && (
                              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-yellow-100 border border-yellow-300">
                                <ChefHat className="w-3.5 h-3.5 text-yellow-700" />
                                <span className="text-xs font-bold text-yellow-700">PREPARING</span>
                              </div>
                            )}
                            {tracking.state === 'placed' && (
                              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-100 border border-orange-300">
                                <Clock className="w-3.5 h-3.5 text-orange-700" />
                                <span className="text-xs font-bold text-orange-700">PLACED</span>
                              </div>
                            )}
                          </div>

                          {/* Token Number - PROMINENT */}
                          <div className="bg-[#1C2120] rounded-2xl p-3 mb-3 shadow-sm">
                            <p className="text-xs text-[#DFFF32]/70 mb-0.5">Your Token</p>
                            <p className="text-3xl font-bold text-[#DFFF32] tracking-tight">#{tracking.token}</p>
                          </div>

                          {/* Ready Time */}
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span className="text-gray-700">
                              {tracking.state === 'ready' 
                                ? <span className="font-semibold text-green-700">Ready now! 🎉</span>
                                : tracking.state === 'preparing'
                                ? `Ready in ~${tracking.readyIn} mins`
                                : `Ready by ${tracking.readyTime}`
                              }
                            </span>
                          </div>
                        </motion.div>
                      ))}

                      {/* Reassurance Text */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="text-center pt-4"
                      >
                        <p className="text-sm text-gray-500">
                          We'll notify you when everything is ready 🔔
                        </p>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Footer - Action Button */}
                  <div className="p-6 border-t bg-white">
                    <Button
                      onClick={handleDone}
                      className="w-full bg-[#DFFF32] hover:bg-[#c5e62a] text-[#1C2120] rounded-xl h-14 text-base font-bold"
                    >
                      Got it!
                    </Button>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}