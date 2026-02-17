import { motion } from 'motion/react';

interface ChipProps {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'action' | 'filter' | 'upsell' | 'memory' | 'time' | 'checkout';
}

export function Chip({ label, icon, onClick, variant = 'default' }: ChipProps) {
  const variants = {
    default: 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50',
    action: 'bg-gradient-to-r from-orange-500 to-pink-500 border-orange-500 text-white hover:from-orange-600 hover:to-pink-600',
    filter: 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300',
    upsell: 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300',
    memory: 'bg-[#DFFF32] border-[#DFFF32] text-[#1C2120] hover:bg-[#d0f020] font-semibold shadow-sm',
    time: 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400',
    checkout: 'bg-[#1C2120] border-[#1C2120] text-[#DFFF32] hover:bg-[#2a332f] font-bold shadow-lg',
  };

  // Size based on variant
  const isPrimary = variant === 'memory' || variant === 'checkout';
  const sizeClasses = isPrimary 
    ? 'px-5 py-2.5 text-sm font-semibold' 
    : 'px-4 py-2 text-sm font-medium';

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border-2 transition-all whitespace-nowrap shadow-sm ${sizeClasses} ${variants[variant]}`}
    >
      {icon}
      {label}
    </motion.button>
  );
}

interface ChipScrollerProps {
  chips: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    variant?: 'default' | 'action' | 'filter' | 'upsell' | 'memory' | 'time' | 'checkout';
  }>;
}

export function ChipScroller({ chips }: ChipScrollerProps) {
  return (
    <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
      <div className="flex gap-2 pb-2">
        {chips.map((chip, index) => (
          <Chip key={index} {...chip} />
        ))}
      </div>
    </div>
  );
}