'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  description: string;
}

interface ProductCarouselProps {
  products: Product[];
  title: string;
  subtitle?: string;
}

export default function ProductCarousel({ products, title, subtitle }: ProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    setIsMouseDown(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!carouselRef.current) return;
    setIsMouseDown(true);
    setStartX(e.touches[0].pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isMouseDown || !carouselRef.current) return;
    const x = e.touches[0].pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  if (!mounted) {
    return <div className="bg-gradient-to-br from-[#F6F6F6] via-[#F0F0F0] to-[#E6E6E6] py-16 h-96"></div>;
  }

  return (
    <section className="bg-gradient-to-br from-[#F6F6F6] via-[#F0F0F0] to-[#E6E6E6] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-black tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-gray-800">
              {subtitle}
            </p>
          )}
        </div>

        {/* Mobile Carousel - One product at 90% width */}
        <div className="lg:hidden relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 90}%)` }}
            >
              {products.map((product, index) => (
                <div key={product.id} className="w-[90%] flex-shrink-0 mr-[5%] ml-[5%]">
                  <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                    <div className="relative aspect-[4/3.2] overflow-hidden">
                      <Image 
                        src={product.image} 
                        alt={product.name} 
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        sizes="90vw"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-base font-bold mb-2 text-black line-clamp-2">{product.name}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                      <p className="text-xl font-bold text-black">{product.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                  index === currentIndex ? 'bg-black' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Mobile Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-2 right-2 flex justify-between pointer-events-none">
            <button
              onClick={prevSlide}
              className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-colors duration-200 pointer-events-auto"
            >
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-colors duration-200 pointer-events-auto"
            >
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop Carousel - 3 products with swipe */}
        <div className="hidden lg:block relative">
          <div 
            ref={carouselRef}
            className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex space-x-6 pb-4" style={{ width: `${(products.length * 320)}px` }}>
              {products.map((product) => (
                <div key={product.id} className="w-80 flex-shrink-0">
                  <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                    <div className="relative aspect-[4/3.2] overflow-hidden">
                      <Image 
                        src={product.image} 
                        alt={product.name} 
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        sizes="320px"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-base font-bold mb-2 text-black line-clamp-2">{product.name}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                      <p className="text-xl font-bold text-black">{product.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Shop Button */}
        <div className="text-center mt-12">
          <button className="group relative px-10 py-4 bg-gradient-to-r from-white via-[#6BF0DD]/20 to-white text-black text-lg font-bold rounded-lg overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-110 cursor-pointer border border-[#6BF0DD]/30">
            <span className="relative z-10">SHOP COLLECTION</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#6BF0DD]/10 to-[#6BF0DD]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#6BF0DD]/40 to-transparent"></div>
          </button>
        </div>
      </div>
    </section>
  );
}