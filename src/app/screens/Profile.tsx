import { useNavigate } from 'react-router';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { 
  ArrowLeft,
  User,
  MapPin,
  CreditCard,
  Bell,
  Shield,
  Heart,
  HelpCircle,
  LogOut,
  ChevronRight,
  Edit
} from 'lucide-react';

export function Profile() {
  const navigate = useNavigate();

  const menuItems = [
    {
      section: 'Account',
      items: [
        { icon: User, label: 'Edit Profile', onClick: () => {} },
        { icon: MapPin, label: 'Saved Addresses', badge: '3', onClick: () => {} },
        { icon: CreditCard, label: 'Payment Methods', onClick: () => {} },
      ]
    },
    {
      section: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', onClick: () => {} },
        { icon: Shield, label: 'Privacy Settings', onClick: () => {} },
        { icon: Heart, label: 'Food Preferences', badge: 'Veg', onClick: () => {} },
      ]
    },
    {
      section: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & Support', onClick: () => {} },
      ]
    },
  ];

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-orange-50/30 to-white">
      {/* Header */}
      <header className="bg-white border-b px-4 py-4">
        <button
          onClick={() => navigate('/chat')}
          className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Profile Card */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            S
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">Saurabh Kumar</h1>
            <p className="text-gray-500">saurabh@example.com</p>
          </div>
          <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
            <Edit className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-3 text-center">
            <p className="text-2xl font-bold text-orange-600">42</p>
            <p className="text-xs text-gray-600">Orders</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-3 text-center">
            <p className="text-2xl font-bold text-purple-600">₹8.5k</p>
            <p className="text-xs text-gray-600">Spent</p>
          </div>
          <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-3 text-center">
            <p className="text-2xl font-bold text-pink-600">12</p>
            <p className="text-xs text-gray-600">Favorites</p>
          </div>
        </div>
      </header>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {menuItems.map((section) => (
            <div key={section.section}>
              <h2 className="text-sm font-semibold text-gray-500 mb-3 px-2">
                {section.section}
              </h2>
              <div className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden">
                {section.items.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={item.onClick}
                      className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                        index < section.items.length - 1 ? 'border-b border-gray-100' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-gray-600" />
                        </div>
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.badge && (
                          <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs font-semibold">
                            {item.badge}
                          </span>
                        )}
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Logout Button */}
          <Button
            variant="outline"
            className="w-full border-2 border-red-200 text-red-600 hover:bg-red-50 rounded-2xl h-14"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>

          {/* Version */}
          <p className="text-center text-sm text-gray-400 pb-6">
            Foodie v1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}