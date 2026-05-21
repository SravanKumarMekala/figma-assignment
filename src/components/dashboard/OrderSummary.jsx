import React from 'react';
import { ArrowUpCircle } from 'lucide-react';

export default function OrderSummary() {
  return (
    <div className="bg-brand-card p-6 rounded-xl shadow-sm border border-brand-border">
      <h2 className="text-xl font-bold mb-6 text-brand-textMain">Order Summary</h2>

      {/* Selected Plan Box */}
      <div className="border border-brand-blue/30 rounded-lg p-5 mb-6 bg-white">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold text-brand-textMain">₹4,999</span>
              <span className="text-brand-textMuted ml-1 text-sm font-medium">/month</span>
            </div>
            <p className="text-sm text-brand-textMuted mt-2">Includes 5,000 credits/mo.</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-brand-blue tracking-wider uppercase mb-1">Selected Plan</p>
            <p className="font-bold text-brand-textMain text-lg">Startup</p>
          </div>
        </div>
      </div>

      {/* Upgrade Button */}
      <button className="w-full py-2.5 flex items-center justify-center space-x-2 border border-brand-blue text-brand-blue rounded-full text-sm font-semibold hover:bg-blue-50 transition-colors">
        <ArrowUpCircle className="h-4 w-4" />
        <span>Upgrade to Growth Plan</span>
      </button>
    </div>
  );
}