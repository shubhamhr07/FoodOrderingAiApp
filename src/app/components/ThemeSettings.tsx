import { useTheme } from '../contexts/ThemeContext';
import { Palette } from 'lucide-react';

export function ThemeSettings() {
  const { theme } = useTheme();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Palette className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="font-bold text-lg">Theme Settings</h2>
          <p className="text-sm text-gray-500">Currently using Lime Fresh theme</p>
        </div>
      </div>

      {/* Current Theme Display */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Active Theme</h3>
        <div className="p-4 bg-gray-50 rounded-xl">
          <div className="flex gap-2 mb-3">
            <div 
              className="w-12 h-12 rounded-lg shadow-sm border border-gray-200"
              style={{ backgroundColor: theme.primary }}
            />
            <div 
              className="w-12 h-12 rounded-lg shadow-sm border border-gray-200"
              style={{ backgroundColor: theme.background }}
            />
            <div 
              className="w-12 h-12 rounded-lg shadow-sm border border-gray-200"
              style={{ backgroundColor: theme.dark }}
            />
            <div 
              className="w-12 h-12 rounded-lg shadow-sm border border-gray-200"
              style={{ backgroundColor: theme.surface }}
            />
          </div>
          <p className="font-semibold">Lime Fresh</p>
          <p className="text-xs text-gray-500 mt-1">
            Bright lime accent with warm beige backgrounds
          </p>
        </div>
      </div>

      {/* Info Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
        <p className="text-xs text-blue-800">
          💡 <strong>Note:</strong> The app is currently locked to the Lime Fresh theme for a consistent brand experience.
        </p>
      </div>
    </div>
  );
}