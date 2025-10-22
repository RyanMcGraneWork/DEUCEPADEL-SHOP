'use client';

import { useState, useEffect } from 'react';

export default function TopBar() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const messages = [
    { text: '🚀 Quick Delivery - Get your gear in 2-3 days!', emoji: '🚀' },
    { text: '🎉 10% off with code: NEWTOPADELDP', emoji: '🎉' },
    { text: '⭐ Sign up and receive exclusive discounts & rewards!', emoji: '⭐' },
    { text: '🎾 Free shipping on orders over €50', emoji: '🎾' },
    { text: '💎 Premium quality materials guaranteed', emoji: '💎' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
        setIsAnimating(false);
      }, 500);
    }, 15000); // Change message every 15 seconds

    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="bg-black text-white py-2 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Social Media Icons - Left Side - Mobile shows only Instagram & Facebook */}
          <div className="flex items-center space-x-1.5 md:space-x-2">
            {/* Email - Hidden on mobile */}
            <a
              href="mailto:info@deucepadel.com"
              className="hidden md:block p-1.5 rounded-lg text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 hover:rotate-12 group"
              aria-label="Email"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>

            {/* Instagram - Smaller on mobile */}
            <a
              href="https://instagram.com/deucepadel"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 md:p-1.5 rounded-lg text-white hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:scale-110 hover:rotate-12 group"
              aria-label="Instagram"
            >
              <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            {/* Facebook - Smaller on mobile */}
            <a
              href="https://facebook.com/deucepadel"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 md:p-1.5 rounded-lg text-white hover:bg-gradient-to-br hover:from-blue-500 hover:to-blue-600 transition-all duration-300 hover:scale-110 hover:rotate-12 group"
              aria-label="Facebook"
            >
              <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>

          {/* Center Message - Smaller text on mobile */}
          <div className="flex-1 flex items-center justify-center px-2">
            <div
              className={`text-xs md:text-sm font-medium transition-all duration-500 ${
                isAnimating ? 'opacity-0 transform -translate-y-2' : 'opacity-100 transform translate-y-0'
              }`}
            >
              {messages[currentMessageIndex].text}
            </div>
          </div>

          {/* Spacer for balance - Adjusted for mobile */}
          <div className="flex items-center space-x-1.5 md:space-x-2 opacity-0 pointer-events-none">
            <div className="w-3.5 h-3.5 md:w-4 md:h-4"></div>
            <div className="w-3.5 h-3.5 md:w-4 md:h-4"></div>
            <div className="hidden md:block w-4 h-4"></div>
          </div>
        </div>
      </div>
      
      {/* Subtle animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse pointer-events-none"></div>
    </div>
  );
}
