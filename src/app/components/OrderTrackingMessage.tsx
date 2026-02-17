import { OrderTracking } from '../types/food';
import { CheckCircle2, Clock, Store } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';

interface OrderTrackingMessageProps {
  tracking: OrderTracking;
}

export function OrderTrackingMessage({ tracking }: OrderTrackingMessageProps) {
  const { theme } = useTheme();
  
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: 'numeric',
      minute: '2-digit',
      hour12: true 
    });
  };

  // Get overall order status
  const allReady = tracking.outlets.every(o => o.state === 'ready');
  const somePreparing = tracking.outlets.some(o => o.state === 'preparing');
  
  const steps = [
    {
      id: 'confirmed',
      label: 'Order Confirmed',
      sublabel: formatTime(tracking.timestamp),
      state: 'completed' as const,
      color: '#10B981', // green-500
      bgColor: '#D1FAE5', // green-100
    },
    {
      id: 'preparing',
      label: somePreparing ? 'Preparing' : 'Prepared',
      sublabel: somePreparing ? `${Math.min(...tracking.outlets.map(o => o.readyIn))} mins` : 'Done',
      state: somePreparing ? 'active' : 'completed' as const,
      color: '#F97316', // orange-500
      bgColor: '#FFEDD5', // orange-100
    },
    {
      id: 'ready',
      label: 'Ready for Pickup',
      sublabel: tracking.outlets.length > 1 
        ? `${tracking.outlets.length} counters`
        : tracking.outlets[0].counter || `Counter ${tracking.outlets[0].token}`,
      state: allReady ? 'completed' : 'pending' as const,
      color: '#9CA3AF', // gray-400
      bgColor: '#F3F4F6', // gray-100
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden shadow-lg w-full"
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-base text-gray-900 truncate">Order {tracking.orderId}</h3>
            <p className="text-xs text-gray-500 mt-0.5">Track your order status</p>
          </div>
          {allReady && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.3 }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: theme.primary, color: theme.dark }}
            >
              <Store className="w-3.5 h-3.5" />
              <span className="text-xs font-bold">Order ready!</span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="p-6">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-10 bottom-10 w-0.5 bg-gray-200" />

          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 }}
                className="relative flex items-start gap-4"
              >
                {/* Icon */}
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
                  style={{ 
                    backgroundColor: step.state === 'pending' ? step.bgColor : step.color,
                  }}
                >
                  {step.state === 'completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : step.state === 'active' ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    >
                      <Clock className="w-5 h-5" style={{ color: step.color }} />
                    </motion.div>
                  ) : (
                    <div className="w-3 h-3 rounded-full bg-gray-300" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <h4 
                    className="font-bold text-base"
                    style={{ 
                      color: step.state === 'pending' ? '#9CA3AF' : '#1F2937'
                    }}
                  >
                    {step.label}
                  </h4>
                  <p 
                    className="text-sm mt-0.5"
                    style={{ 
                      color: step.state === 'pending' ? '#D1D5DB' : '#6B7280'
                    }}
                  >
                    {step.sublabel}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Outlet Details */}
        {tracking.outlets.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
            {tracking.outlets.map((outlet, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
                    <Store className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm text-gray-900">{outlet.outlet}</h5>
                    <p className="text-xs text-gray-500">
                      {outlet.items.length} item{outlet.items.length > 1 ? 's' : ''}
                      {outlet.counter && ` • ${outlet.counter}`}
                    </p>
                  </div>
                </div>
                
                {/* Token Number */}
                <div className="text-right">
                  <div 
                    className="text-2xl font-black"
                    style={{ color: theme.dark }}
                  >
                    #{outlet.token}
                  </div>
                  <div 
                    className={`text-xs font-bold ${
                      outlet.state === 'ready' 
                        ? 'text-green-600' 
                        : outlet.state === 'preparing'
                        ? 'text-orange-600'
                        : 'text-gray-600'
                    }`}
                  >
                    {outlet.state === 'ready' ? 'READY' : outlet.state === 'preparing' ? `${outlet.readyIn} mins` : 'PLACED'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}