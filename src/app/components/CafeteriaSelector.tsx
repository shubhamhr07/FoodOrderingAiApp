import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Check, Store } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface Cafeteria {
  id: string;
  name: string;
  building: string;
  outlets: number;
  distance?: string;
}

interface CafeteriaSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCafeteria: Cafeteria;
  onSelect: (cafeteria: Cafeteria) => void;
}

const CAFETERIAS: Cafeteria[] = [
  { id: '1', name: 'Main Cafeteria', building: 'Building A', outlets: 10, distance: '50m' },
  { id: '2', name: 'Express Cafe', building: 'Building B', outlets: 5, distance: '120m' },
  { id: '3', name: 'Food Court', building: 'Building C', outlets: 8, distance: '200m' },
  { id: '4', name: 'Executive Lounge', building: 'Tower 1', outlets: 4, distance: '300m' },
];

export function CafeteriaSelector({ isOpen, onClose, selectedCafeteria, onSelect }: CafeteriaSelectorProps) {
  const { theme } = useTheme();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cafeteria-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
          />

          {/* Bottom Sheet - Responsive: Bottom on mobile, Right panel on desktop */}
          <motion.div
            key="cafeteria-sheet"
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
            className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:right-0 lg:left-auto lg:w-[480px] rounded-t-2xl lg:rounded-none overflow-hidden shadow-2xl max-h-[75vh] lg:max-h-screen z-50"
            style={{ backgroundColor: theme.surface }}
          >
            {/* Drag Handle */}
            <div className="flex justify-center py-3 border-b">
              <div className="w-12 h-1 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="px-6 py-4 border-b">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <MapPin className="w-5 h-5" style={{ color: theme.primary }} />
                Select Cafeteria
              </h2>
              <p className="text-sm text-gray-500 mt-1">Choose your pickup location</p>
            </div>

            {/* Cafeteria List */}
            <div className="overflow-y-auto max-h-[calc(75vh-120px)] p-4">
              <div className="space-y-3">
                {CAFETERIAS.map((cafeteria) => {
                  const isSelected = cafeteria.id === selectedCafeteria.id;
                  
                  return (
                    <motion.button
                      key={cafeteria.id}
                      onClick={() => {
                        onSelect(cafeteria);
                        onClose();
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${
                        isSelected
                          ? 'border-[#CFFF04] bg-[#CFFF04]/10'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Store className="w-4 h-4 text-gray-600" />
                            <h3 className="font-bold text-base">{cafeteria.name}</h3>
                          </div>
                          
                          <p className="text-sm text-gray-600 mb-2">{cafeteria.building}</p>
                          
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>{cafeteria.outlets} outlets</span>
                            {cafeteria.distance && (
                              <>
                                <span>•</span>
                                <span>{cafeteria.distance} away</span>
                              </>
                            )}
                          </div>
                        </div>

                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: theme.primary }}
                          >
                            <Check className="w-4 h-4" style={{ color: theme.dark }} />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}