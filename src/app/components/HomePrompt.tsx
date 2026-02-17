import { useState } from 'react';
import { Plus, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import swiggyLogo from 'figma:asset/e81041394b7d85f9793e96e54f85220febe5cf1c.png';
import zomatoLogo from 'figma:asset/5dc37ee76c79ea7661fbbb70b9cd817cb63f039c.png';

interface HomePromptProps {
  onSubmit: (foodItem: string, place: string, app: string) => void;
}

const SAMPLE_FOODS = [
  'Zinger Burger',
  'Margherita Pizza',
  'Chicken Biryani',
  'Pasta Alfredo',
  'Sushi Platter',
  'Chocolate Brownie',
  'Hakka Noodles',
  'Paneer Tikka'
];

const SAMPLE_PLACES = [
  'KFC',
  'Pizza Hut',
  'Paradise Biryani',
  'Dominos',
  'McDonald\'s',
  'Burger King',
  'Subway',
  'Mainland China'
];

const APP_ICONS = [
  {
    name: 'Swiggy',
    color: 'bg-orange-500',
    initial: 'S',
    logo: swiggyLogo
  },
  {
    name: 'Zomato',
    color: 'bg-red-500',
    initial: 'Z',
    logo: zomatoLogo
  },
  {
    name: 'DoorDash',
    color: 'bg-rose-500',
    initial: 'D'
  }
];

export function HomePrompt({ onSubmit }: HomePromptProps) {
  const [foodItem, setFoodItem] = useState(SAMPLE_FOODS[Math.floor(Math.random() * SAMPLE_FOODS.length)]);
  const [place, setPlace] = useState(SAMPLE_PLACES[Math.floor(Math.random() * SAMPLE_PLACES.length)]);
  const [selectedApp, setSelectedApp] = useState(APP_ICONS[0].name);
  const [showAppMenu, setShowAppMenu] = useState(false);

  const handleSubmit = () => {
    onSubmit(foodItem || 'something', place || 'nearby', selectedApp);
  };

  const selectedAppIcon = APP_ICONS.find(app => app.name === selectedApp);

  const displayFood = foodItem || 'something';
  const displayPlace = place || 'nearby';

  return (
    <div className="flex-1 flex items-center justify-center p-8 bg-white">
      <div className="max-w-5xl w-full">
        {/* Beta Badge */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 text-xs text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
            <span className="bg-blue-500 text-white px-1.5 py-0.5 rounded text-[10px] font-semibold">BETA</span>
            AI-powered multi-platform food ordering
          </span>
        </div>

        {/* Main Prompt Text */}
        <div className="text-center mb-12">
          <div className="text-4xl md:text-5xl lg:text-6xl leading-relaxed font-light flex flex-wrap items-center justify-center">
            <span className="text-gray-400">I want to order</span>
            {' '}
            <input
              type="text"
              value={foodItem}
              onChange={(e) => setFoodItem(e.target.value)}
              className={`bg-transparent font-light text-4xl md:text-5xl lg:text-6xl outline-none p-0 m-0 border-b-2 border-transparent hover:border-blue-400/50 focus:border-blue-500 transition-colors text-center cursor-text min-w-[2ch] ${
                foodItem ? 'text-black' : 'text-gray-400'
              }`}
              style={{ width: `${displayFood.length || 9}ch` }}
              placeholder="something"
            />
            {' '}
            <span className="text-gray-400">from</span>
            {' '}
            <input
              type="text"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              className={`bg-transparent font-light text-4xl md:text-5xl lg:text-6xl outline-none p-0 m-0 border-b-2 border-transparent hover:border-purple-400/50 focus:border-purple-500 transition-colors text-center cursor-text min-w-[2ch] ${
                place ? 'text-black' : 'text-gray-400'
              }`}
              style={{ width: `${displayPlace.length || 6}ch` }}
              placeholder="nearby"
            />
            {' '}
            <span className="text-gray-400">using</span>
            {' '}
            <button
              onClick={() => setShowAppMenu(!showAppMenu)}
              className="inline-flex items-center gap-2 bg-transparent text-black font-light text-4xl md:text-5xl lg:text-6xl outline-none border-b-2 border-transparent hover:border-green-400/50 transition-colors cursor-pointer"
            >
              {selectedAppIcon && (
                selectedAppIcon.logo ? (
                  <img 
                    src={selectedAppIcon.logo} 
                    alt={selectedAppIcon.name}
                    className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-lg object-cover flex-shrink-0"
                  />
                ) : (
                  <span className={`w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-lg ${selectedAppIcon.color} text-white font-bold text-base md:text-lg lg:text-xl flex items-center justify-center flex-shrink-0`}>
                    {selectedAppIcon.initial}
                  </span>
                )
              )}
            </button>
            {' '}
            <span className="text-gray-400">app</span>
          </div>
        </div>

        {/* App Selection Menu */}
        {showAppMenu && (
          <div className="flex justify-center mb-8">
            <div className="bg-white border border-gray-200 rounded-xl p-2 inline-flex items-center gap-2 shadow-lg">
              {APP_ICONS.map((app) => (
                <button
                  key={app.name}
                  onClick={() => {
                    setSelectedApp(app.name);
                    setShowAppMenu(false);
                  }}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all hover:bg-gray-50 ${
                    selectedApp === app.name ? 'bg-gray-50' : ''
                  }`}
                >
                  {app.logo ? (
                    <img 
                      src={app.logo} 
                      alt={app.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  ) : (
                    <div className={`w-12 h-12 rounded-lg ${app.color} text-white font-bold text-xl flex items-center justify-center`}>
                      {app.initial}
                    </div>
                  )}
                  <span className="text-xs text-gray-700">{app.name}</span>
                </button>
              ))}
              <button
                className="flex flex-col items-center gap-1 p-2 rounded-lg transition-all hover:bg-gray-50"
              >
                <div className="w-12 h-12 rounded-lg border-2 border-dashed border-gray-300 text-gray-400 flex items-center justify-center">
                  <Plus className="w-6 h-6" />
                </div>
                <span className="text-xs text-gray-500">More</span>
              </button>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <Button
            size="lg"
            onClick={handleSubmit}
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Start ordering
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Helper Icons */}
        <div className="flex items-center justify-center gap-4 opacity-50">
          <button className="w-10 h-10 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <Sparkles className="w-5 h-5 text-gray-600" />
          </button>
          <button className="w-10 h-10 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}