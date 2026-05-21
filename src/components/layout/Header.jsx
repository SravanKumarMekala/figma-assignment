import React from 'react';
import { Search, Diamond, Plus, Menu, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-brand-border h-16 flex items-center justify-between px-6">
      {/* Left Side: Search Bar */}
      <div className="relative w-96">
        <input
          type="text"
          placeholder="Find influencers to collaborate with"
          className="w-full pl-10 pr-4 py-2 border border-brand-border rounded-md focus:outline-none focus:ring-1 focus:ring-brand-blue text-sm"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-textMuted" />
      </div>

      {/* Right Side: Actions & Profile */}
      <div className="flex items-center space-x-4">
        <button className="flex items-center space-x-2 bg-brand-gold text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-yellow-600 transition-colors">
          <Diamond className="h-4 w-4" />
          <span>Upgrade</span>
        </button>
        
        <button className="flex items-center space-x-2 bg-brand-blue text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
          <Plus className="h-4 w-4" />
          <span>Create Campaign</span>
        </button>

        {/* Profile and Menu */}
        <div className="flex items-center space-x-3 pl-4 border-l border-brand-border ml-2">
          <div className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
            <User className="h-5 w-5 text-gray-500" />
          </div>
          <Menu className="h-5 w-5 text-brand-textMuted cursor-pointer hover:text-brand-textMain" />
        </div>
      </div>
    </header>
  );
}