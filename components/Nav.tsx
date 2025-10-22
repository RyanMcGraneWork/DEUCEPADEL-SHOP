'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/useCart';
import { useTheme } from './ThemeProvider';

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { getCartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const cartCount = mounted ? getCartCount() : 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { href: '/shop', label: 'Shop' },
    { href: '/shop?collection=new-arrivals', label: 'New Arrivals' },
    { href: '/shop?collection=bestsellers', label: 'Bestsellers' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-28 relative">
          {/* Search - Very Left */}
          <div className="hidden md:flex items-center mr-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-all duration-300 hover:scale-110 relative overflow-hidden group"
              aria-label="Search"
            >
              <span className="relative z-10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-teal-400 opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Desktop Navigation - Left Side */}
          <div className="hidden md:flex items-center space-x-1 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-800 hover:text-gray-600 transition-all duration-300 hover:scale-110 transform origin-center"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Logo - Center (Desktop and Mobile) */}
          <Link href="/" className="absolute left-1/2 transform -translate-x-1/2 group z-10">
            <div className="w-24 h-24 relative transition-transform duration-300 group-hover:scale-105">
              <Image 
                src="/solologonobg-removebg-preview.png" 
                alt="Deuce Padel" 
                width={96} 
                height={96}
                className="object-contain filter drop-shadow-md"
                priority
              />
            </div>
          </Link>

          {/* Mobile Menu Button - Left Side on Mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-all duration-300 hover:scale-110 relative overflow-hidden group"
              aria-label="Toggle menu"
            >
              <span className="relative z-10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-400 opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Right Side Icons - Desktop: All Icons, Mobile: Cart Only */}
          <div className="flex items-center space-x-2 flex-1 justify-end">
            {/* Theme Toggle - Desktop Only */}
            {mounted && (
              <button
                onClick={toggleTheme}
                className="hidden md:block p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-all duration-300 hover:scale-110 hover:rotate-12 relative overflow-hidden group"
                aria-label="Toggle theme"
              >
                <span className="relative z-10">
                  {theme === 'light' ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300"></div>
              </button>
            )}

            {/* Favorites - Desktop Only */}
            <Link
              href="/wishlist"
              className="hidden md:block p-2 rounded-lg relative text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-all duration-300 hover:scale-110 hover:rotate-12 overflow-hidden group"
              aria-label="Favorites"
            >
              <span className="relative z-10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-red-400 opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300"></div>
            </Link>

            {/* Account - Desktop Only */}
            <Link
              href="/account"
              className="hidden md:block p-2 rounded-lg relative text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-all duration-300 hover:scale-110 hover:rotate-12 overflow-hidden group"
              aria-label="Account"
            >
              <span className="relative z-10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300"></div>
            </Link>

            {/* Cart - Always Visible on Desktop and Mobile */}
            <Link
              href="/cart"
              className="p-2 rounded-lg relative text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-all duration-300 hover:scale-110 hover:rotate-12 overflow-hidden group"
              aria-label="Shopping cart"
            >
              <span className="relative z-10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </span>
              {mounted && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-orange-400 opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300"></div>
            </Link>

          </div>
        </div>

        {/* Search Bar (Expandable) */}
        {searchOpen && (
          <div className="py-4 bg-white/95 backdrop-blur-md animate-slide-down">
            <input
              type="search"
              placeholder="Search products..."
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 bg-white text-gray-800 placeholder-gray-400 text-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-300 shadow-md"
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 animate-slide-down">
          {/* Mobile Search */}
          <div className="px-4 pt-4 pb-2">
            <div className="relative">
              <input
                type="search"
                placeholder="Search products..."
                className="w-full px-4 py-3 pl-10 rounded-lg border-2 border-gray-300 bg-white text-gray-800 placeholder-gray-400 text-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-300 shadow-md"
              />
              <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Mobile Navigation Links */}
          <div className="px-4 py-2 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-800 font-medium text-sm hover:bg-gray-100 rounded-lg transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Icon Buttons at Bottom */}
          <div className="px-4 py-4 border-t border-gray-200">
            <div className="flex items-center justify-around">
              {/* Theme Toggle */}
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="flex flex-col items-center p-3 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300"
                  aria-label="Toggle theme"
                >
                  {theme === 'light' ? (
                    <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  )}
                  <span className="text-xs font-medium">Theme</span>
                </button>
              )}

              {/* Favorites */}
              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="flex flex-col items-center p-3 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300"
                aria-label="Favorites"
              >
                <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="text-xs font-medium">Favorites</span>
              </Link>

              {/* Account */}
              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="flex flex-col items-center p-3 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300"
                aria-label="Account"
              >
                <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-xs font-medium">Account</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
