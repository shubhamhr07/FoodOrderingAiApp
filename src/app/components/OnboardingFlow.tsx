import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Zap, MessageSquare, Clock, MapPin, Store } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { CafeteriaSelector } from './CafeteriaSelector';

interface OnboardingFlowProps {
  isOpen: boolean;
  onClose: () => void;
  onCafeteriaSelect?: (cafeteria: any) => void;
  selectedCafeteria?: any;
}

export function OnboardingFlow({ isOpen, onClose, onCafeteriaSelect, selectedCafeteria }: OnboardingFlowProps) {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [isCafeteriaSelectorOpen, setIsCafeteriaSelectorOpen] = useState(false);
  const [localSelectedCafeteria, setLocalSelectedCafeteria] = useState(selectedCafeteria || {
    id: '1',
    name: 'Main Cafeteria',
    building: 'Building A',
    outlets: 10,
    distance: '50m'
  });

  const screens = [
    {
      emoji: '🍽️',
      icon: Zap,
      title: 'Order food in seconds',
      subtitle: 'Skip queues. Just chat or tap to order from your cafeteria.',
      support: 'No browsing. No waiting.',
      illustration: (
        <div className="relative w-full max-w-xs mx-auto">
          {/* Simplified chat interface illustration */}
          <div className="bg-white rounded-3xl p-4 shadow-2xl border-2 border-gray-100">
            {/* Message bubbles */}
            <div className="space-y-3 mb-4">
              <div className="bg-gray-100 rounded-2xl px-4 py-2.5 max-w-[80%]">
                <p className="text-sm text-gray-700">Show me today's specials</p>
              </div>
              <div className="bg-[#DFFF32] rounded-2xl px-4 py-2.5 max-w-[80%] ml-auto">
                <p className="text-sm text-[#1C2120] font-medium">Found 5 items! 🎉</p>
              </div>
            </div>
            {/* Food card preview */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-3 flex items-center gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-200 to-orange-300 rounded-xl flex items-center justify-center text-2xl">
                🍕
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm">Margherita Pizza</p>
                <p className="text-xs text-gray-600">₹120</p>
              </div>
              <div className="bg-[#DFFF32] rounded-xl px-3 py-1.5">
                <p className="text-xs font-bold text-[#1C2120]">Add</p>
              </div>
            </div>
          </div>
          {/* Floating speed indicator */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -right-4 bg-gradient-to-br from-[#DFFF32] to-[#CFFF04] rounded-2xl px-4 py-2 shadow-lg"
          >
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#1C2120]" />
              <span className="text-sm font-bold text-[#1C2120]">30 sec</span>
            </div>
          </motion.div>
        </div>
      )
    },
    {
      emoji: '📍',
      icon: MapPin,
      title: 'Choose your cafeteria',
      subtitle: 'Select your preferred pickup location',
      support: 'You can change this anytime',
      isCafeteriaSelect: true,
      illustration: (
        <div className="relative w-full max-w-xs mx-auto">
          {/* Cafeteria selection preview */}
          <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-gray-100">
            <div className="space-y-4">
              {/* Selected cafeteria card */}
              <button
                onClick={() => setIsCafeteriaSelectorOpen(true)}
                className="w-full p-4 rounded-2xl border-2 border-[#CFFF04] bg-[#CFFF04]/10 text-left transition-all hover:scale-105"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Store className="w-4 h-4 text-gray-600" />
                      <h3 className="font-bold text-base">{localSelectedCafeteria.name}</h3>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2">{localSelectedCafeteria.building}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{localSelectedCafeteria.outlets} outlets</span>
                      {localSelectedCafeteria.distance && (
                        <>
                          <span>•</span>
                          <span>{localSelectedCafeteria.distance} away</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </button>

              {/* Tap to change hint */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-center"
              >
                <p className="text-sm font-semibold text-[#1C2120]">👆 Tap to change location</p>
              </motion.div>
            </div>
          </div>
        </div>
      )
    },
    {
      emoji: '💬',
      icon: MessageSquare,
      title: 'Tap. Don\'t type.',
      subtitle: 'Use quick suggestions like:',
      bullets: ['My usual', 'Today\'s specials', 'Combos', 'Fast pickup'],
      support: 'We remember what you like.',
      illustration: (
        <div className="relative w-full max-w-xs mx-auto">
          {/* Chat interface with suggestion chips */}
          <div className="bg-white rounded-3xl p-4 shadow-2xl border-2 border-gray-100">
            {/* Chat bubbles */}
            <div className="space-y-3 mb-4">
              <div className="bg-gray-100 rounded-2xl px-4 py-2.5 max-w-[70%]">
                <p className="text-sm text-gray-700">What are you craving? 👋</p>
              </div>
            </div>
            {/* Suggestion chips */}
            <div className="space-y-2">
              <div className="flex gap-2">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                  className="bg-[#DFFF32] rounded-full px-4 py-2 shadow-sm"
                >
                  <p className="text-sm font-semibold text-[#1C2120]">My usual</p>
                </motion.div>
                <div className="bg-gray-50 border-2 border-gray-200 rounded-full px-4 py-2">
                  <p className="text-sm font-medium text-gray-700">Combos</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="bg-gray-50 border-2 border-gray-200 rounded-full px-4 py-2">
                  <p className="text-sm font-medium text-gray-700">Today's specials</p>
                </div>
                <div className="bg-gray-50 border-2 border-gray-200 rounded-full px-4 py-2">
                  <p className="text-sm font-medium text-gray-700">Fast pickup</p>
                </div>
              </div>
            </div>
          </div>
          {/* Floating tap indicator */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -top-2 -left-2 w-12 h-12 bg-gradient-to-br from-[#DFFF32] to-[#CFFF04] rounded-full flex items-center justify-center shadow-lg"
          >
            <span className="text-2xl">👆</span>
          </motion.div>
        </div>
      )
    },
    {
      emoji: '⏱️',
      icon: Clock,
      title: 'Ready when you are',
      subtitle: 'Choose a pickup time and collect fresh food without waiting.',
      support: 'Track status → Preparing → Ready',
      illustration: (
        <div className="relative w-full max-w-xs mx-auto">
          {/* Order status timeline */}
          <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-gray-100">
            {/* Status steps */}
            <div className="space-y-6">
              {/* Step 1 - Confirmed */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Order Confirmed</p>
                  <p className="text-xs text-gray-500">12:30 PM</p>
                </div>
              </div>

              {/* Connecting line */}
              <div className="w-0.5 h-6 bg-gradient-to-b from-green-500 to-orange-500 ml-6"></div>

              {/* Step 2 - Preparing */}
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0"
                >
                  <div className="w-6 h-6 bg-orange-500 rounded-full"></div>
                </motion.div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Preparing</p>
                  <p className="text-xs text-gray-500">10 mins</p>
                </div>
              </div>

              {/* Connecting line */}
              <div className="w-0.5 h-6 bg-gray-200 ml-6"></div>

              {/* Step 3 - Ready */}
              <div className="flex items-center gap-4 opacity-40">
                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Ready for Pickup</p>
                  <p className="text-xs text-gray-500">Counter 3</p>
                </div>
              </div>
            </div>
          </div>
          {/* Floating notification */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -right-4 bg-gradient-to-br from-[#DFFF32] to-[#CFFF04] rounded-2xl px-4 py-3 shadow-lg"
          >
            <p className="text-sm font-bold text-[#1C2120]">🔔 Order ready!</p>
          </motion.div>
        </div>
      )
    }
  ];

  const currentScreenData = screens[currentScreen];
  const isLastScreen = currentScreen === screens.length - 1;

  const handleNext = () => {
    if (isLastScreen) {
      onClose();
    } else {
      setCurrentScreen(currentScreen + 1);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0">
          {/* Base white background */}
          <div className="absolute inset-0 bg-white"></div>
          
          {/* Animated gradient overlay */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'radial-gradient(circle at 20% 30%, rgba(223, 255, 50, 0.15) 0%, rgba(255, 255, 255, 0) 50%)',
                'radial-gradient(circle at 80% 70%, rgba(223, 255, 50, 0.15) 0%, rgba(255, 255, 255, 0) 50%)',
                'radial-gradient(circle at 40% 80%, rgba(223, 255, 50, 0.15) 0%, rgba(255, 255, 255, 0) 50%)',
                'radial-gradient(circle at 60% 20%, rgba(223, 255, 50, 0.15) 0%, rgba(255, 255, 255, 0) 50%)',
                'radial-gradient(circle at 20% 30%, rgba(223, 255, 50, 0.15) 0%, rgba(255, 255, 255, 0) 50%)',
              ],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Secondary animated gradient for depth */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'radial-gradient(circle at 70% 50%, rgba(197, 193, 172, 0.08) 0%, rgba(255, 255, 255, 0) 60%)',
                'radial-gradient(circle at 30% 60%, rgba(197, 193, 172, 0.08) 0%, rgba(255, 255, 255, 0) 60%)',
                'radial-gradient(circle at 50% 30%, rgba(197, 193, 172, 0.08) 0%, rgba(255, 255, 255, 0) 60%)',
                'radial-gradient(circle at 70% 70%, rgba(197, 193, 172, 0.08) 0%, rgba(255, 255, 255, 0) 60%)',
                'radial-gradient(circle at 70% 50%, rgba(197, 193, 172, 0.08) 0%, rgba(255, 255, 255, 0) 60%)',
              ],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col p-6 pb-8 max-w-md mx-auto">
          {/* Skip button */}
          <div className="flex justify-end mb-4">
            <button
              onClick={handleSkip}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-4 py-2"
            >
              Skip
            </button>
          </div>

          {/* Main content */}
          <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {/* Illustration */}
                <div className={currentScreenData.isSplash ? "" : "mb-8"}>
                  {currentScreenData.illustration}
                </div>

                {/* Text content - only show if not splash screen */}
                {!currentScreenData.isSplash && (
                  <div className="text-center space-y-4 px-4">
                    {/* Title */}
                    <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                      {currentScreenData.title} {currentScreenData.emoji}
                    </h1>

                    {/* Subtitle */}
                    <p className="text-base text-gray-700 leading-relaxed">
                      {currentScreenData.subtitle}
                    </p>

                    {/* Bullets if available */}
                    {currentScreenData.bullets && (
                      <div className="flex flex-wrap justify-center gap-2 pt-2">
                        {currentScreenData.bullets.map((bullet, index) => (
                          <div
                            key={index}
                            className="bg-[#DFFF32]/20 border-2 border-[#DFFF32]/40 rounded-full px-4 py-2"
                          >
                            <span className="text-sm font-semibold text-[#1C2120]">
                              {bullet}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Support text */}
                    <p className="text-sm text-gray-500">
                      {currentScreenData.support}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom section */}
          <div className="space-y-6">
            {/* Pagination dots */}
            <div className="flex justify-center gap-2">
              {screens.map((_, index) => (
                <div
                  key={`dot-${index}`}
                  className="transition-all"
                >
                  <div
                    className={`rounded-full transition-all ${
                      index === currentScreen
                        ? 'w-8 h-2 bg-[#DFFF32]'
                        : 'w-2 h-2 bg-gray-300'
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Button
              onClick={handleNext}
              className="w-full h-14 text-lg font-bold rounded-2xl bg-[#DFFF32] hover:bg-[#CFFF04] text-[#1C2120] shadow-lg"
            >
              {isLastScreen ? 'Start Ordering' : (
                <span className="flex items-center justify-center gap-2">
                  Next
                  <ArrowRight className="w-5 h-5" />
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* CafeteriaSelector Bottom Sheet */}
      <CafeteriaSelector
        isOpen={isCafeteriaSelectorOpen}
        onClose={() => setIsCafeteriaSelectorOpen(false)}
        selectedCafeteria={localSelectedCafeteria}
        onSelect={(cafeteria) => {
          setLocalSelectedCafeteria(cafeteria);
          onCafeteriaSelect?.(cafeteria);
        }}
      />
    </>
  );
}