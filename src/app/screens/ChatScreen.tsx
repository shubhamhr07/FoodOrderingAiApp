import { ChipScroller } from '../components/ChipSystem';
import { OrderHistoryModal } from '../components/OrderHistoryModal';
import { FoodItemBottomSheet } from '../components/FoodItemBottomSheet';
import { CafeteriaSelector } from '../components/CafeteriaSelector';
import { MobileHistoryDrawer } from '../components/MobileHistoryDrawer';
import { OnboardingFlow } from '../components/OnboardingFlow';
import { CheckoutFlow } from '../components/CheckoutFlow';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useTheme } from '../contexts/ThemeContext';
import { 
  MapPin, 
  User, 
  Send, 
  Mic, 
  MessageCircle,
  Pizza,
  Flame,
  Leaf,
  Tag,
  Clock,
  Menu,
  ShoppingBag,
  Star,
  RotateCcw,
  ChefHat,
  UtensilsCrossed,
  Building2,
  ChevronDown,
  CreditCard
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Message, CartItem } from '../types/food';
import { searchFoodItems, FOOD_DATABASE } from '../data/mockFoodData';
import { ChatMessage } from '../components/ChatMessage';
import { FloatingCart } from '../components/FloatingCart';
import { CartDrawer } from '../components/CartDrawer';

export function ChatScreen() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showCartPulse, setShowCartPulse] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [selectedFoodItem, setSelectedFoodItem] = useState<any>(null);
  const [isCafeteriaSelectorOpen, setIsCafeteriaSelectorOpen] = useState(false);
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);
  const [selectedCafeteria, setSelectedCafeteria] = useState(() => {
    const stored = localStorage.getItem('selected_cafeteria');
    return stored ? JSON.parse(stored) : {
      id: '1',
      name: 'Main Cafeteria',
      building: 'Building A',
      outlets: 10,
      distance: '50m'
    };
  });
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Onboarding state
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [isCheckoutFlowOpen, setIsCheckoutFlowOpen] = useState(false);

  // Mock yesterday's order for "Repeat Yesterday" functionality
  const yesterdayOrder: CartItem[] = [
    {
      id: '1',
      name: 'Margherita Pizza',
      restaurant: 'Italian Corner',
      platform: 'Swiggy',
      price: 299,
      rating: 4.5,
      deliveryTime: '15-20 mins',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
      category: 'Italian',
      description: 'Classic pizza with tomato, mozzarella, and basil',
      quantity: 1
    },
    {
      id: '15',
      name: 'Garlic Bread',
      restaurant: 'Italian Corner',
      platform: 'Swiggy',
      price: 129,
      rating: 4.3,
      deliveryTime: '15-20 mins',
      image: 'https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=400',
      category: 'Sides',
      description: 'Crispy garlic bread with herbs',
      quantity: 1
    },
    {
      id: '14',
      name: 'Coke',
      restaurant: 'Beverages Hub',
      platform: 'Zomato',
      price: 40,
      rating: 4.8,
      deliveryTime: '5-10 mins',
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
      category: 'Beverages',
      description: 'Chilled Coca-Cola',
      quantity: 2
    }
  ];

  const handleCompleteOnboarding = () => {
    setShowOnboarding(false);
  };

  // Rotating placeholder prompts
  const placeholders = [
    'Order coffee',
    'Repeat yesterday',
    'Add 2 thali',
    'Show healthy options',
    'Something quick',
  ];

  // Rotate placeholder every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Welcome message
  useEffect(() => {
    const timer = setTimeout(() => {
      const welcomeMessage: Message = {
        id: 'welcome',
        type: 'ai',
        content: "Hey! 👋 What are you craving from the cafeteria today?",
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const generateAIResponse = (userQuery: string): string => {
    const searchResults = searchFoodItems(userQuery);
    
    if (searchResults.length === 0) {
      return "Hmm, couldn't find that! Try pizza, burger, or biryani? 🍕";
    }

    return `Found ${searchResults.length} items from the cafeteria! 🎉`;
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      const searchResults = searchFoodItems(messageText);
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(messageText),
        foodItems: searchResults,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 800);
  };

  const handleAddToCart = (itemId: string) => {
    const item = FOOD_DATABASE.find(i => i.id === itemId);
    if (!item) return;

    // Check if adding from a different outlet
    const existingOutlets = [...new Set(cart.map(i => i.restaurant))];
    const isNewOutlet = existingOutlets.length > 0 && !existingOutlets.includes(item.restaurant);

    setCart(prev => {
      const existingItem = prev.find(i => i.id === itemId);
      if (existingItem) {
        toast.success(`Added another ${item.name}!`);
        return prev.map(i => 
          i.id === itemId 
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      
      // Show different toast for new outlet
      if (isNewOutlet) {
        toast.success(`${item.name} from ${item.restaurant} added!`, {
          description: `You'll need to collect from ${existingOutlets.length + 1} different outlets`,
          duration: 3000,
        });
      } else {
        toast.success(`${item.name} added to cart!`);
      }
      
      return [...prev, { ...item, quantity: 1 }];
    });
    
    setShowCartPulse(true);
    setTimeout(() => setShowCartPulse(false), 600);
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === itemId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (itemId: string) => {
    const item = cart.find(i => i.id === itemId);
    if (item) {
      toast.success(`${item.name} removed`);
    }
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const handleReorder = (items: CartItem[]) => {
    // Clear current cart and add all reorder items
    setCart(items);
    
    // Show success message
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const outlets = [...new Set(items.map(item => item.restaurant))];
    
    toast.success(`${totalItems} items added to cart!`, {
      description: `From ${outlets.length} outlet${outlets.length > 1 ? 's' : ''}`,
      duration: 3000,
    });
    
    // Pulse cart
    setShowCartPulse(true);
    setTimeout(() => setShowCartPulse(false), 600);
    
    // Open cart drawer
    setIsCartOpen(true);
  };

  const handleCheckout = () => {
    // Cart is already cleared by CheckoutFlow after confirmation
    setIsCartOpen(false);
  };

  // Dynamic suggestion chips based on context
  const getContextualChips = () => {
    // PRIORITY: Show checkout chip if cart has items
    if (cart.length > 0) {
      return [
        { 
          label: '💳 Checkout', 
          icon: <CreditCard className="w-4 h-4" />, 
          onClick: () => setIsCheckoutFlowOpen(true), 
          variant: 'checkout' as const 
        },
      ];
    }

    if (messages.length === 0 || messages.length === 1) {
      // Get current hour for time-based suggestions
      const currentHour = new Date().getHours();
      
      // Memory/Quick Action Chips (always show first)
      const memoryChips = [
        { label: 'My Usual', icon: <Star className="w-4 h-4" />, onClick: () => handleSendMessage('Order my usual'), variant: 'memory' as const },
        { label: 'Repeat Yesterday', icon: <RotateCcw className="w-4 h-4" />, onClick: () => handleReorder(yesterdayOrder), variant: 'memory' as const },
      ];

      // Time-based chips
      let timeBasedChips: any[] = [];
      
      if (currentHour >= 6 && currentHour < 11) {
        // Morning (6 AM - 11 AM)
        timeBasedChips = [
          { label: 'Coffee', onClick: () => handleSendMessage('Show me coffee options'), variant: 'time' as const },
          { label: 'Breakfast', onClick: () => handleSendMessage('Show breakfast menu'), variant: 'time' as const },
          { label: 'Quick Bites', onClick: () => handleSendMessage('Something quick for breakfast'), variant: 'time' as const },
        ];
      } else if (currentHour >= 11 && currentHour < 16) {
        // Lunch (11 AM - 4 PM)
        timeBasedChips = [
          { label: 'Thali', onClick: () => handleSendMessage('Show me thali options'), variant: 'time' as const },
          { label: 'Combos', onClick: () => handleSendMessage('Show combo meals'), variant: 'time' as const },
          { label: 'Healthy', onClick: () => handleSendMessage('Show healthy lunch options'), variant: 'time' as const },
          { label: 'Fast Pickup', onClick: () => handleSendMessage('Quick lunch ready in 10 mins'), variant: 'time' as const },
        ];
      } else {
        // Evening/Snacks (4 PM onwards)
        timeBasedChips = [
          { label: 'Snacks', onClick: () => handleSendMessage('Show evening snacks'), variant: 'time' as const },
          { label: 'Tea', onClick: () => handleSendMessage('Tea with something'), variant: 'time' as const },
          { label: 'Light Food', onClick: () => handleSendMessage('Something light'), variant: 'time' as const },
        ];
      }

      return [...memoryChips, ...timeBasedChips];
    }

    const lastMessage = messages[messages.length - 1];
    if (lastMessage.type === 'ai' && lastMessage.foodItems && lastMessage.foodItems.length > 0) {
      return [
        { label: 'Add drink', icon: <ShoppingBag className="w-4 h-4" />, onClick: () => handleSendMessage('Add coke or pepsi'), variant: 'upsell' as const },
        { label: 'Show desserts', onClick: () => handleSendMessage('Show desserts'), variant: 'upsell' as const },
        { label: 'Veg only', onClick: () => handleSendMessage('Show only veg'), variant: 'filter' as const },
        { label: 'Top rated', onClick: () => handleSendMessage('Top rated only'), variant: 'filter' as const },
      ];
    }

    return [];
  };

  const chips = getContextualChips();

  return (
    <div className="h-screen flex flex-col lg:flex-row" style={{ backgroundColor: theme.background }}>
      {/* Desktop Sidebar - Chat History */}
      <aside className="hidden lg:flex lg:flex-col w-80 xl:w-96 border-r overflow-hidden" style={{ backgroundColor: theme.surface }}>
        {/* Logo and App Name */}
        <div className="border-b px-4 h-[73px] flex items-center">
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: theme.primary, color: theme.dark }}
            >
              🍜
            </div>
            <div>
              <h1 className="font-bold text-xl">Foodie</h1>
              <p className="text-xs text-gray-500">Cafeteria Ordering</p>
            </div>
          </div>
        </div>
        
        {/* Chat History with New Chat Button */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-sm text-gray-500">CHAT</h2>
            <button
              onClick={() => {
                setMessages([]);
                setCart([]);
                // Show welcome message after a brief delay
                setTimeout(() => {
                  const welcomeMessage: Message = {
                    id: 'welcome',
                    type: 'ai',
                    content: "Hey! 👋 What are you craving from the cafeteria today?",
                    timestamp: new Date()
                  };
                  setMessages([welcomeMessage]);
                }, 300);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all hover:scale-105"
              style={{ backgroundColor: theme.primary, color: theme.dark }}
              title="Start New Chat"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-semibold">New</span>
            </button>
          </div>
          
          <div className="space-y-3">
            {/* Mock chat history items */}
            {[
              { id: '1', title: 'Pizza and Garlic Bread', time: 'Today, 1:30 PM', status: 'ready' },
              { id: '2', title: 'Biryani Lunch', time: 'Yesterday', status: 'preparing' },
              { id: '3', title: 'Healthy Salad Bowl', time: 'Feb 9', status: 'cart', cartCount: 3 },
              { id: '4', title: 'Burger Combo', time: 'Feb 8', status: 'cart', cartCount: 2 },
              { id: '5', title: 'South Indian Breakfast', time: 'Feb 7' },
            ].map((chat) => (
              <div 
                key={chat.id}
                className="bg-gray-50 hover:bg-gray-100 rounded-xl p-3 cursor-pointer transition-colors border border-gray-200"
              >
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-sm line-clamp-1 flex-1">{chat.title}</h3>
                  {chat.status === 'cart' && (
                    <div 
                      className="flex items-center gap-1 px-2 py-0.5 rounded-lg ml-2 flex-shrink-0 bg-gray-200"
                    >
                      <ShoppingBag className="w-3 h-3 text-gray-700" />
                      <span className="text-xs font-semibold text-gray-700">{chat.cartCount}</span>
                    </div>
                  )}
                  {chat.status === 'preparing' && (
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg ml-2 flex-shrink-0 bg-orange-100">
                      <ChefHat className="w-3 h-3 text-orange-600" />
                      <span className="text-xs font-semibold text-orange-600">Preparing</span>
                    </div>
                  )}
                  {chat.status === 'ready' && (
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg ml-2 flex-shrink-0 bg-green-100">
                      <UtensilsCrossed className="w-3 h-3 text-green-600" />
                      <span className="text-xs font-semibold text-green-600">Ready</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-400">{chat.time}</p>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: theme.background }}>
        {/* Header */}
        <header className="border-b h-[73px] flex items-center" style={{ backgroundColor: theme.surface }}>
          <div className="max-w-5xl mx-auto flex items-center justify-between w-full px-4 lg:px-0">
            {/* Desktop: Cafeteria only */}
            <button 
              onClick={() => setIsCafeteriaSelectorOpen(true)}
              className="hidden lg:flex items-center gap-2 transition-colors"
            >
              <div className="text-left">
                <p className="text-sm font-bold text-gray-900">{selectedCafeteria.building}</p>
                <p className="text-xs text-gray-600">{selectedCafeteria.name}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            {/* Mobile: Logo + Cafeteria */}
            <button 
              onClick={() => setIsCafeteriaSelectorOpen(true)}
              className="flex lg:hidden items-center gap-3 transition-colors"
            >
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{ backgroundColor: theme.primary, color: theme.dark }}
              >
                🍜
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-gray-900">{selectedCafeteria.building}</p>
                <p className="text-xs text-gray-600">{selectedCafeteria.name}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            
            <button
              onClick={() => setIsHistoryDrawerOpen(true)}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 lg:hidden"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </header>

        {/* Conversational Greeting */}
        <div className="px-4 pt-6 pb-3" style={{ backgroundColor: theme.background }}>
          <div className="max-w-5xl mx-auto">
            <p className="text-base font-medium text-gray-900">
              {(() => {
                const hour = new Date().getHours();
                if (hour < 12) return 'Good morning 👋';
                if (hour < 17) return 'Good afternoon 👋';
                return 'Good evening 👋';
              })()}
            </p>
            <p className="text-sm text-gray-600 mt-1">What would you like from {selectedCafeteria.name} today?</p>
          </div>
        </div>

        {/* Chat Messages */}
        <div 
          className="flex-1 overflow-y-auto px-4 py-6 transition-all duration-300"
          style={{ 
            paddingBottom: cart.length > 0 ? '200px' : '128px'
          }}
        >
          <div className="max-w-5xl mx-auto space-y-4">
            {/* Empty State - Show when no messages */}
            {messages.length === 0 && !isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center py-16 px-4"
              >
                <div className="inline-block mb-6 text-8xl">🍜</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Ready to order?
                </h2>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Tell me what you're craving or choose from the suggestions below!
                </p>
                
                {/* Quick action cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-2xl mx-auto">
                  {[
                    { emoji: '🍕', label: 'Pizza', query: 'Show me pizza' },
                    { emoji: '🍜', label: 'Noodles', query: 'I want noodles' },
                    { emoji: '🥗', label: 'Healthy', query: 'Something healthy' },
                    { emoji: '☕', label: 'Coffee', query: 'Get me coffee' },
                  ].map((option) => (
                    <button
                      key={option.label}
                      onClick={() => {
                        setInput(option.query);
                        handleSendMessage(option.query);
                      }}
                      className="bg-white border-2 border-gray-200 hover:border-gray-900 rounded-2xl p-4 transition-all hover:scale-105 hover:shadow-lg"
                    >
                      <div className="text-4xl mb-2">{option.emoji}</div>
                      <div className="font-semibold text-sm text-gray-900">{option.label}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            <AnimatePresence>
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  onAddToCart={handleAddToCart}
                  cart={cart}
                  onUpdateQuantity={handleUpdateQuantity}
                  onItemClick={(item) => setSelectedFoodItem(item)}
                  onReorder={handleReorder}
                />
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2"
              >
                <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Bar with Cart */}
        <div className="fixed bottom-0 left-0 right-0 lg:left-80 xl:left-96 px-4 py-3 pb-safe" style={{ backgroundColor: theme.background }}>
          <div className="max-w-5xl mx-auto">
            {/* Suggestion Chips - Outside box */}
            {chips.length > 0 && (
              <div className="mb-2">
                <ChipScroller chips={chips} />
              </div>
            )}
            
            <div className="bg-gray-100 rounded-2xl shadow-lg px-2 py-2">
              {/* Cart Summary - Only show when cart has items */}
              {cart.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mb-2"
                >
                  <button
                    onClick={() => setIsCartOpen(true)}
                    className="w-full px-3 py-2.5 hover:bg-gray-200/50 rounded-2xl transition-colors text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: theme.primary }}
                        >
                          <ShoppingBag className="w-5 h-5" style={{ color: theme.dark }} />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">
                            {cart.reduce((sum, item) => sum + item.quantity, 0)} item{cart.reduce((sum, item) => sum + item.quantity, 0) !== 1 ? 's' : ''}
                          </div>
                          <div className="text-xs text-gray-500">
                            {[...new Set(cart.map(item => item.restaurant))].length} outlet{[...new Set(cart.map(item => item.restaurant))].length !== 1 ? 's' : ''} • Tap to view
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-base" style={{ color: theme.dark }}>
                          ₹{cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
                        </div>
                        <div className="text-xs font-bold text-gray-700">
                          VIEW CART
                        </div>
                      </div>
                    </div>
                  </button>
                </motion.div>
              )}

              {/* Input Field */}
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={placeholders[placeholderIndex]}
                  className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-0 text-base flex-1"
                />
                
                {/* Mic Button */}
                <button
                  className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors flex-shrink-0"
                  onClick={() => toast.info('Voice input coming soon!')}
                >
                  <Mic className="w-5 h-5 text-gray-600" />
                </button>
                
                {/* Send Button */}
                <motion.button
                  onClick={() => handleSendMessage()}
                  disabled={!input.trim()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md transition-all flex-shrink-0"
                  style={{ 
                    backgroundColor: theme.primary,
                    color: theme.dark
                  }}
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Cart Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
          onAddMore={() => setIsCartOpen(false)}
          onAddCheckoutMessage={(cartItems, total) => {
            // Add user message initiating checkout
            const userMessage: Message = {
              id: Date.now().toString(),
              type: 'user',
              content: '💳 Checkout',
              timestamp: new Date()
            };
            setMessages(prev => [...prev, userMessage]);

            // Add AI response with cart summary
            const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
            const outlets = [...new Set(cartItems.map(item => item.restaurant))];
            
            const aiMessage: Message = {
              id: (Date.now() + 1).toString(),
              type: 'ai',
              content: `Perfect! You have ${itemCount} item${itemCount > 1 ? 's' : ''} from ${outlets.length} outlet${outlets.length > 1 ? 's' : ''}. Total: ₹${total}\n\nLet's proceed with payment 👇`,
              timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMessage]);
          }}
          onAddPaymentMessage={(method) => {
            // Add user message showing selected payment method (right side)
            const userMessage: Message = {
              id: Date.now().toString(),
              type: 'user',
              content: `${method}`,
              timestamp: new Date()
            };
            setMessages(prev => [...prev, userMessage]);
            
            // Add AI response confirming processing
            const aiMessage: Message = {
              id: (Date.now() + 1).toString(),
              type: 'ai',
              content: `Processing your order...`,
              timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMessage]);
          }}
          onAddOrderConfirmation={(orderId, paymentMethod, outlets, total) => {
            // Add AI message with full order confirmation
            const aiMessage: Message = {
              id: Date.now().toString(),
              type: 'ai',
              content: `Your order has been confirmed! 🎉`,
              orderConfirmation: {
                orderId,
                total,
                paymentMethod,
                outlets,
                timestamp: new Date()
              },
              timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMessage]);
            
            // Clear cart and close checkout
            setCart([]);
            setIsCheckoutFlowOpen(false);
            
            // After 10 seconds, send "Ready to collect" message
            setTimeout(() => {
              const readyMessage: Message = {
                id: (Date.now() + 1).toString(),
                type: 'ai',
                content: `🎉 Your order is ready to collect!\n\nPlease proceed to the counters and show your token numbers.`,
                timestamp: new Date()
              };
              setMessages(prev => [...prev, readyMessage]);
              
              // After another 10 seconds (order collected), show reorder chip
              setTimeout(() => {
                const reorderChipMessage: Message = {
                  id: (Date.now() + 2).toString(),
                  type: 'ai',
                  content: `Hope you enjoyed your meal! 😊`,
                  reorderData: {
                    orderId,
                    items: outlets.flatMap(o => o.items)
                  },
                  timestamp: new Date()
                };
                setMessages(prev => [...prev, reorderChipMessage]);
              }, 10000);
            }, 10000);
          }}
        />
      </div>

      {/* Order History Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <OrderHistoryModal
            order={selectedOrder}
            onClose={() => setSelectedOrder(null)}
          />
        )}
      </AnimatePresence>

      {/* Food Item Bottom Sheet */}
      <FoodItemBottomSheet
        item={selectedFoodItem}
        onClose={() => setSelectedFoodItem(null)}
        onAddToCart={(itemId, quantity) => {
          for (let i = 0; i < quantity; i++) {
            handleAddToCart(itemId);
          }
        }}
        currentQuantity={cart.find(i => i.id === selectedFoodItem?.id)?.quantity}
      />

      {/* Cafeteria Selector */}
      <CafeteriaSelector
        isOpen={isCafeteriaSelectorOpen}
        onClose={() => setIsCafeteriaSelectorOpen(false)}
        selectedCafeteria={selectedCafeteria}
        onSelect={(cafeteria) => {
          setSelectedCafeteria(cafeteria);
          localStorage.setItem('selected_cafeteria', JSON.stringify(cafeteria));
          toast.success(`Switched to ${cafeteria.building} - ${cafeteria.name}`);
        }}
      />

      {/* Mobile History Drawer */}
      <MobileHistoryDrawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        onNewChat={() => {
          setMessages([]);
          setCart([]);
          setTimeout(() => {
            const welcomeMessage: Message = {
              id: 'welcome',
              type: 'ai',
              content: "Hey! 👋 What are you craving from the cafeteria today?",
              timestamp: new Date()
            };
            setMessages([welcomeMessage]);
          }, 300);
        }}
      />

      {/* Onboarding Flow */}
      <OnboardingFlow
        isOpen={showOnboarding}
        onClose={handleCompleteOnboarding}
        selectedCafeteria={selectedCafeteria}
        onCafeteriaSelect={(cafeteria) => {
          setSelectedCafeteria(cafeteria);
          localStorage.setItem('selected_cafeteria', JSON.stringify(cafeteria));
        }}
      />

      {/* Checkout Flow */}
      <CheckoutFlow
        isOpen={isCheckoutFlowOpen}
        onClose={() => setIsCheckoutFlowOpen(false)}
        cart={cart}
        total={cart.reduce((sum, item) => sum + item.price * item.quantity, 0) + Math.round(cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.05)}
        onConfirm={() => {
          setCart([]);
          setIsCheckoutFlowOpen(false);
        }}
        onAddCheckoutMessage={(cartItems, total) => {
          // Add user message initiating checkout
          const userMessage: Message = {
            id: Date.now().toString(),
            type: 'user',
            content: '💳 Checkout',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, userMessage]);

          // Add AI response with cart summary
          const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
          const outlets = [...new Set(cartItems.map(item => item.restaurant))];
          
          const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            type: 'ai',
            content: `Perfect! You have ${itemCount} item${itemCount > 1 ? 's' : ''} from ${outlets.length} outlet${outlets.length > 1 ? 's' : ''}. Total: ₹${total}\n\nLet's proceed with payment 👇`,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, aiMessage]);
        }}
        onAddPaymentMessage={(method) => {
          // Add user message showing selected payment method (right side)
          const userMessage: Message = {
            id: Date.now().toString(),
            type: 'user',
            content: `${method}`,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, userMessage]);
          
          // Add AI response confirming processing
          const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            type: 'ai',
            content: `Processing your order...`,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, aiMessage]);
        }}
        onAddOrderConfirmation={(orderId, paymentMethod, outlets, total) => {
          // Add AI message with full order confirmation
          const aiMessage: Message = {
            id: Date.now().toString(),
            type: 'ai',
            content: `Your order has been confirmed! 🎉`,
            orderConfirmation: {
              orderId,
              total,
              paymentMethod,
              outlets,
              timestamp: new Date()
            },
            timestamp: new Date()
          };
          setMessages(prev => [...prev, aiMessage]);
          
          // Clear cart and close checkout
          setCart([]);
          setIsCheckoutFlowOpen(false);
          
          // After 10 seconds, send "Ready to collect" message
          setTimeout(() => {
            const readyMessage: Message = {
              id: (Date.now() + 1).toString(),
              type: 'ai',
              content: `🎉 Your order is ready to collect!\n\nPlease proceed to the counters and show your token numbers.`,
              timestamp: new Date()
            };
            setMessages(prev => [...prev, readyMessage]);
            
            // After another 10 seconds (order collected), show reorder chip
            setTimeout(() => {
              const reorderChipMessage: Message = {
                id: (Date.now() + 2).toString(),
                type: 'ai',
                content: `Hope you enjoyed your meal! 😊`,
                reorderData: {
                  orderId,
                  items: outlets.flatMap(o => o.items)
                },
                timestamp: new Date()
              };
              setMessages(prev => [...prev, reorderChipMessage]);
            }, 10000);
          }, 10000);
        }}
      />
    </div>
  );
}