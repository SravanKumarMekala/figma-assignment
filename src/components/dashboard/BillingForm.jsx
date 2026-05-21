import React from 'react';
import { ChevronDown } from 'lucide-react';

// A reusable sub-component to keep our code clean and DRY
const InputField = ({ label, placeholder, isDropdown }) => (
  <div className="flex flex-col space-y-1.5 mb-5">
    <label className="text-sm font-medium text-brand-textMain">
      {label}
    </label>
    <div className="relative">
      <input
        type="text"
        placeholder={placeholder}
        className="w-full px-4 py-2.5 border border-brand-border rounded-md text-sm text-brand-textMain focus:outline-none focus:ring-1 focus:ring-brand-blue bg-white placeholder:text-gray-400"
      />
      {isDropdown && (
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-textMuted pointer-events-none" />
      )}
    </div>
  </div>
);

export default function BillingForm() {
  return (
    <div className="bg-brand-card p-8 rounded-xl shadow-sm border border-brand-border h-full flex flex-col">
      
      {/* Header Section */}
      <h2 className="text-2xl font-bold mb-6">Review your details</h2>
      <h3 className="text-lg font-semibold text-gray-700 mb-6">Billing Information</h3>

      {/* Form Grid */}
      <form className="flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <InputField label="Company Name" placeholder="abhigyan" />
          <InputField label="Email" placeholder="abhigyan.pandey@getreelax.com" />
          
          <InputField label="GST Number (Optional)" placeholder="GST Number" />
          <InputField label="PAN Number (Optional)" placeholder="PAN Number" />
          
          <InputField label="Premise/House no." placeholder="Premise/House no." />
          <InputField label="Street" placeholder="Street" />
          
          {/* Dropdowns */}
          <InputField label="State" placeholder="Select state" isDropdown={true} />
          <InputField label="City" placeholder="Select city" isDropdown={true} />
          
          <InputField label="Country" placeholder="India" />
          <InputField label="Pin Code" placeholder="Pincode" />
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-brand-border">
          <button 
            type="button" 
            className="px-6 py-2 border border-brand-border rounded-md text-sm font-semibold text-brand-textMain hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            type="button" 
            className="px-6 py-2 bg-brand-blue text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            Save Details
          </button>
        </div>
      </form>
    </div>
  );
}