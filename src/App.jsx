import React from 'react';
import Header from './components/layout/Header';
import BillingForm from './components/dashboard/BillingForm';
import OrderSummary from './components/dashboard/OrderSummary';   // <-- New import
import PaymentDetails from './components/dashboard/PaymentDetails'; // <-- New import
import { ArrowLeft } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg font-sans text-brand-textMain">
      <Header />

      <main className="max-w-[1200px] mx-auto px-6 py-8">
        <button className="flex items-center space-x-2 text-brand-textMuted hover:text-brand-textMain mb-6 text-sm font-medium transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to plans</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Side: Billing Details (Takes up 2/3 width) */}
          <div className="lg:col-span-2">
            <BillingForm />
          </div>

          {/* Right Side: Order & Payment Info (Takes up 1/3 width) */}
          <div className="lg:col-span-1 space-y-6">
            <OrderSummary />
            <PaymentDetails />
          </div>

        </div>
      </main>
    </div>
  );
}