import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { MapPin, Store, Check, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface Cafeteria {
  id: string;
  name: string;
  building: string;
  outlets: number;
  distance?: string;
}

const CAFETERIAS: Cafeteria[] = [
  { id: '1', name: 'Main Cafeteria', building: 'Building A', outlets: 10, distance: '50m' },
  { id: '2', name: 'Express Cafe', building: 'Building B', outlets: 5, distance: '120m' },
  { id: '3', name: 'Food Court', building: 'Building C', outlets: 8, distance: '200m' },
  { id: '4', name: 'Executive Lounge', building: 'Tower 1', outlets: 4, distance: '300m' },
];

export function CafeteriaSelection() {
  const navigate = useNavigate();
  const [selectedCafeteria, setSelectedCafeteria] = useState<Cafeteria | null>(null);

  const handleContinue = () => {
    if (!selectedCafeteria) return;
    
    // Store selected cafeteria
    localStorage.setItem('selected_cafeteria', JSON.stringify(selectedCafeteria));
    localStorage.setItem('onboarding_complete', 'true');
    
    // Navigate to chat
    navigate('/chat');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5ED]">
      {/* Header */}
      <div className="bg-white border-b px-6 py-6">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-6 h-6 text-[#DFFF32] bg-[#1C2120] p-1 rounded" />
            <h1 className="text-2xl font-bold text-[#1C2120]">Select Cafeteria</h1>
          </div>
          <p className="text-gray-600">Choose your pickup location to get started</p>
        </motion.div>
      </div>

      {/* Cafeteria List */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto space-y-3">
          {CAFETERIAS.map((cafeteria, index) => {
            const isSelected = selectedCafeteria?.id === cafeteria.id;
            
            return (
              <motion.button
                key={cafeteria.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedCafeteria(cafeteria)}
                className={`w-full p-5 rounded-2xl border-2 text-left transition-all ${
                  isSelected
                    ? 'border-[#DFFF32] bg-[#DFFF32]/10 shadow-sm'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Store className={`w-5 h-5 ${isSelected ? 'text-[#1C2120]' : 'text-gray-600'}`} />
                      <h3 className="font-bold text-lg">{cafeteria.name}</h3>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">{cafeteria.building}</p>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-gray-600">{cafeteria.outlets} outlets</span>
                      </div>
                      {cafeteria.distance && (
                        <>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-600">{cafeteria.distance} away</span>
                        </>
                      )}
                    </div>
                  </div>

                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex-shrink-0 w-8 h-8 bg-[#DFFF32] rounded-full flex items-center justify-center"
                    >
                      <Check className="w-5 h-5 text-[#1C2120]" />
                    </motion.div>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t p-6">
        <div className="max-w-2xl mx-auto">
          <Button
            onClick={handleContinue}
            disabled={!selectedCafeteria}
            className="w-full bg-[#DFFF32] hover:bg-[#d0f020] text-[#1C2120] rounded-xl h-14 text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue to Order
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          
          <p className="text-center text-xs text-gray-500 mt-3">
            You can change this anytime from the chat screen
          </p>
        </div>
      </div>
    </div>
  );
}
