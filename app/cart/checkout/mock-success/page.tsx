'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Button from '@/components/Button';

export default function CheckoutSuccessPage() {
  const [orderNumber, setOrderNumber] = useState('XXXXXX');

  useEffect(() => {
    setOrderNumber(Date.now().toString().slice(-6));
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="bg-white dark:bg-brand-slate-dark rounded-2xl p-12 shadow-xl">
        <div className="w-20 h-20 bg-gradient-pink-teal rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">
          Thank you for your purchase
        </p>
        <p className="text-gray-500 dark:text-gray-500 mb-8">
          Order #MOCK-{orderNumber}
        </p>

        <div className="bg-gray-50 dark:bg-brand-slate rounded-lg p-6 mb-8">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            This is a mock checkout flow. When you integrate with Medusa:
          </p>
          <ul className="text-sm text-left space-y-2 text-gray-600 dark:text-gray-400">
            <li className="flex items-start gap-2">
              <span className="text-brand-orange mt-0.5">•</span>
              <span>Real payment processing will be handled by Stripe</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-brand-orange mt-0.5">•</span>
              <span>Order confirmation emails will be sent automatically</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-brand-orange mt-0.5">•</span>
              <span>Customers will be redirected to Medusa checkout URL</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop">
            <Button variant="primary" size="lg">
              Continue Shopping
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" size="lg">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
