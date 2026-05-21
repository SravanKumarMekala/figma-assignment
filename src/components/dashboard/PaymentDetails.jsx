import React from 'react';
import { Wallet, Tag, ChevronUp } from 'lucide-react';

export default function PaymentDetails() {
  return (
    <div className="space-y-4">
      
      {/* Wallet Section (Standalone Card) */}
      <div className="flex items-center justify-between p-4 bg-white border border-brand-border rounded-lg shadow-sm">
        <div className="flex items-center space-x-3">
          <Wallet className="h-5 w-5 text-brand-blue" />
          <div>
            <p className="text-sm font-bold text-brand-textMain">Wallet Balance</p>
            <p className="text-xs text-brand-textMuted mt-0.5">₹500.00 available</p>
          </div>
        </div>
        <button className="px-4 py-1.5 border border-blue-200 text-brand-blue bg-blue-50/30 rounded-md text-sm font-semibold hover:bg-blue-50 transition-colors">
          Apply
        </button>
      </div>

      {/* Coupon Section (Standalone Card) */}
      <div className="bg-white border border-brand-border rounded-lg overflow-hidden shadow-sm">
        {/* Accordion Header */}
        <div className="flex items-center justify-between p-4 border-b border-brand-border">
          <div className="flex items-center space-x-3">
            <Tag className="h-4 w-4 text-brand-textMain" />
            <p className="text-sm font-bold text-brand-textMain">Apply Coupon</p>
          </div>
          <ChevronUp className="h-5 w-5 text-brand-textMuted" />
        </div>
        
        {/* Accordion Body */}
        <div className="p-4 space-y-4">
          <div className="flex space-x-3">
            <input 
              type="text" 
              placeholder="Enter coupon code" 
              className="flex-1 px-3 py-2 border border-brand-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue placeholder:text-gray-400" 
            />
            <button className="px-5 py-2 border border-blue-200 text-brand-blue bg-blue-50/30 rounded-md text-sm font-semibold hover:bg-blue-50 transition-colors">
              Apply
            </button>
          </div>

          {/* Custom Radio Options */}
          <div className="space-y-3">
            {/* Selected Radio */}
            <div className="flex items-center justify-between p-3 border border-brand-blue rounded-md bg-blue-50/10">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-bold text-brand-textMain">WELCOME20</span>
                <span className="text-[11px] text-brand-textMuted">20% off on your first month</span>
              </div>
              <div className="h-4 w-4 rounded-full border-[4px] border-brand-blue bg-white"></div>
            </div>
            
            {/* Unselected Radio */}
            <div className="flex items-center justify-between p-3 border border-brand-border rounded-md">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-bold text-brand-textMain">ANNUAL50</span>
                <span className="text-[11px] text-brand-textMuted">50% off on annual plans</span>
              </div>
              <div className="h-4 w-4 rounded-full border border-gray-300 bg-white"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Totals Section */}
      <div className="pt-4 pb-2 space-y-3 px-1">
        <div className="flex justify-between items-center text-sm">
          <span className="text-brand-textMuted font-medium">Subtotal</span>
          <span className="font-bold text-brand-textMain">₹14,999.00</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-brand-textMuted font-medium">Tax (18% GST)</span>
          <span className="font-bold text-brand-textMain">₹1,079.64</span>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-brand-border" />

      {/* Total Due */}
      <div className="flex justify-between items-center py-2 px-1">
        <span className="text-[15px] font-bold text-brand-textMain">Total due today</span>
        <span className="text-2xl font-bold text-brand-blue">16,078.64</span>
      </div>

      {/* Proceed Button */}
      <button className="w-full py-3.5 mt-2 bg-brand-blue text-white rounded-md text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm">
        Proceed to Payment
      </button>

    </div>
  );
}