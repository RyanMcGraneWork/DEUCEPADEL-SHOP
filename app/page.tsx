import Image from 'next/image';
import { getProducts } from '@/lib/medusa';
import ProductCarousel from '@/components/ProductCarousel';
import { mensShorts } from '@/data/mens-shorts';
import { mensTshirts } from '@/data/mens-tshirts';
import { matchingSets } from '@/data/matching-sets';

export default async function Home() {
  const products = await getProducts();
  const featuredProducts = products.filter(p => p.featured).slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-16 md:pt-20">
        {/* 4K Padel Court Background Image */}
        <div className="absolute inset-0 z-0">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image 
              src="/4kbg.PNG" 
              alt="Padel Court Background" 
              fill
              className="object-cover"
              priority
              quality={100}
            />
          </div>
          
          {/* Subtle Modern Light Grey Tint Overlays for Text Readability */}
          <div className="absolute inset-0 bg-gray-200/40"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-gray-100/30 via-gray-200/40 to-gray-300/50"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20"></div>
        </div>
        
        <div className="relative z-40 text-center px-4 max-w-6xl mx-auto">
          {/* Logo Image - No bottom margin, tight spacing */}
          <div className="animate-fade-in flex justify-center">
            <div className="relative w-[400px] h-[80px] md:w-[600px] md:h-[120px] transform hover:scale-105 transition-transform duration-500">
              <Image 
                src="/logonameonlyg-removebg.png" 
                alt="Deuce Padel" 
                width={600}
                height={120}
                className="object-contain filter drop-shadow-xl"
                priority
              />
            </div>
          </div>
          
          {/* Championship Slogan Image - Extremely close to logo with larger negative margin */}
          <div className="mb-10 animate-slide-up -mt-8 md:-mt-12 flex justify-center">
            <div className="relative w-full max-w-[280px] sm:max-w-[500px] md:max-w-[700px] lg:max-w-[900px] h-auto">
              <Image 
                src="/moves-removebg-preview.png" 
                alt="Look like a Champion | Feel like a Champion | Play like a Champion" 
                width={900}
                height={75}
                className="object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
                priority
              />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-scale-in">
            {/* Primary Shop Button - Modern Gradient with #6BF0DD */}
            <button className="group relative px-10 py-4 bg-gradient-to-r from-white via-[#6BF0DD]/20 to-white text-black text-lg font-bold rounded-lg overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-110 cursor-pointer border border-[#6BF0DD]/30">
              <span className="relative z-10">SHOP COLLECTION</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#6BF0DD]/10 to-[#6BF0DD]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#6BF0DD]/40 to-transparent"></div>
            </button>
            
            {/* Secondary Learn More Button - Modern Light Grey */}
            <button className="group relative px-10 py-5 bg-[#DADADA] text-white font-bold text-lg rounded-xl overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl transform hover:scale-110 cursor-pointer border-2 border-white">
              <span className="relative z-10">Learn More</span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-40">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gradient-to-br from-[#F6F6F6] via-[#F0F0F0] to-[#E6E6E6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-black">
              Featured Collection
            </h2>
            <p className="text-lg text-gray-800">
              Discover our top-rated performance wear
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 max-w-6xl mx-auto">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="relative aspect-[4/3.2] overflow-hidden">
                  <Image 
                    src={product.images?.[0] || `/featured-product-${index + 1}.png`}
                    alt={product.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading={index < 3 ? "eager" : "lazy"}
                  />
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-bold mb-1 text-black">{product.title}</h3>
                  <p className="text-gray-600 text-xs mb-2">Premium comfort and style</p>
                  <p className="text-lg font-bold text-black">
                    €{(product.price / 100).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <button className="group relative px-10 py-4 bg-gradient-to-r from-white via-[#6BF0DD]/20 to-white text-black text-lg font-bold rounded-lg overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-110 cursor-pointer border border-[#6BF0DD]/30">
              <span className="relative z-10">VIEW ALL PRODUCTS</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#6BF0DD]/10 to-[#6BF0DD]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#6BF0DD]/40 to-transparent"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Full Background Banner Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/shop-by-category-full-bg.png" 
            alt="Luxury Padel Performance Sets" 
            fill
            className="object-cover object-top"
            priority
            quality={100}
          />
          {/* Subtle dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 h-full min-h-screen flex items-end">
          <div className="px-8 md:px-12 lg:px-16 pb-8 md:pb-10 lg:pb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] whitespace-nowrap">
              Luxury Padel Performance Sets (Couples/Family)
            </h2>
            <button className="group relative px-8 py-3 bg-gradient-to-r from-white via-[#6BF0DD]/20 to-white text-black text-base font-bold rounded-lg overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-110 cursor-pointer border border-[#6BF0DD]/30">
              <span className="relative z-10">SHOP NOW</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#6BF0DD]/10 to-[#6BF0DD]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#6BF0DD]/40 to-transparent"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Women's Luxury Dresses Section */}
      <section className="bg-gradient-to-br from-[#F6F6F6] via-[#F0F0F0] to-[#E6E6E6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-black">
              DEUCE | Padel - Women Padel Dresses
            </h2>
            <p className="text-lg text-gray-800">
              Elegance meets performance on the court | Luxury | Quality | Comfort | Sporty
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 max-w-6xl mx-auto">
            {/* Dress Card 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative aspect-[4/3.2] overflow-hidden">
                <Image 
                  src="/woman-in-dress-crop.png" 
                  alt="DEUCE | Padel - Women's Luxury Padel Dress" 
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm font-bold mb-1 text-black">DEUCE | Padel - Women's Luxury Padel Dress</h3>
                <p className="text-gray-600 text-xs mb-2">Premium comfort and style</p>
                <p className="text-lg font-bold text-black">€89.99</p>
              </div>
            </div>

            {/* Dress Card 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative aspect-[4/3.2] overflow-hidden">
                <Image 
                  src="/yellowdressmodel.png" 
                  alt="DEUCE | Padel - Women's Luxury Padel Dress" 
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm font-bold mb-1 text-black">DEUCE | Padel - Women's Luxury Padel Dress</h3>
                <p className="text-gray-600 text-xs mb-2">Premium comfort and style</p>
                <p className="text-lg font-bold text-black">€89.99</p>
              </div>
            </div>

            {/* Dress Card 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative aspect-[4/3.2] overflow-hidden">
                <Image 
                  src="/brownmodelgirl.png" 
                  alt="DEUCE | Padel - Women's Luxury Padel Dress" 
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm font-bold mb-1 text-black">DEUCE | Padel - Women's Luxury Padel Dress</h3>
                <p className="text-gray-600 text-xs mb-2">Premium comfort and style</p>
                <p className="text-lg font-bold text-black">€89.99</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button className="group relative px-10 py-4 bg-gradient-to-r from-white via-[#6BF0DD]/20 to-white text-black text-lg font-bold rounded-lg overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-110 cursor-pointer border border-[#6BF0DD]/30">
              <span className="relative z-10">SHOP DRESSES</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#6BF0DD]/10 to-[#6BF0DD]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#6BF0DD]/40 to-transparent"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Dresses Full Background Banner Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/woman-in-dress.PNG" 
            alt="Women's Luxury Padel Dresses" 
            fill
            className="object-cover"
            priority
            quality={100}
          />
          {/* Subtle dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        </div>

        <div className="relative z-10 h-full min-h-screen flex items-end">
          <div className="px-8 md:px-12 lg:px-16 pb-8 md:pb-10 lg:pb-12">
            <div className="max-w-md">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] tracking-tight">
                Dresses
              </h2>
              <button className="group relative px-8 py-3 bg-gradient-to-r from-white via-[#6BF0DD]/20 to-white text-black text-base font-bold rounded-lg overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-110 cursor-pointer border border-[#6BF0DD]/30">
                <span className="relative z-10">SHOP NOW</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#6BF0DD]/10 to-[#6BF0DD]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#6BF0DD]/40 to-transparent"></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Men's Shorts Carousel Section */}
      <ProductCarousel 
        products={mensShorts}
        title="DEUCE | Padel - Mens Quick Swift Shorts"
        subtitle="Performance meets style with our professional-grade shorts collection"
      />

      {/* Shorts Full Background Banner Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/padel_shorts_70B2B2_wide_lens_product_image.png" 
            alt="Men's Performance Shorts" 
            fill
            className="object-cover"
            priority
            quality={100}
          />
          {/* Subtle dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        </div>

        <div className="relative z-10 h-full min-h-screen flex items-end">
          <div className="px-8 md:px-12 lg:px-16 pb-8 md:pb-10 lg:pb-12">
            <div className="max-w-md">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] tracking-tight">
                Shorts
              </h2>
              <button className="group relative px-8 py-3 bg-gradient-to-r from-white via-[#6BF0DD]/20 to-white text-black text-base font-bold rounded-lg overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-110 cursor-pointer border border-[#6BF0DD]/30">
                <span className="relative z-10">SHOP COLLECTION</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#6BF0DD]/10 to-[#6BF0DD]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#6BF0DD]/40 to-transparent"></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Men's T-Shirts Carousel Section */}
      <ProductCarousel 
        products={mensTshirts}
        title="DEUCE | Padel - Mens Active Dry Fit Technical T-Shirts"
        subtitle="Advanced moisture-wicking technology meets professional-grade performance"
      />

      {/* T-Shirts Full Background Banner Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/padel_tshirt_70B2B2_wide_lens_product_image.png" 
            alt="Men's Active Dry Fit T-Shirts" 
            fill
            className="object-cover"
            priority
            quality={100}
          />
          {/* Subtle dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        </div>

        <div className="relative z-10 h-full min-h-screen flex items-end">
          <div className="px-8 md:px-12 lg:px-16 pb-8 md:pb-10 lg:pb-12">
            <div className="max-w-md">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] tracking-tight">
                Active Men's T-Shirts
              </h2>
              <button className="group relative px-8 py-3 bg-gradient-to-r from-white via-[#6BF0DD]/20 to-white text-black text-base font-bold rounded-lg overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-110 cursor-pointer border border-[#6BF0DD]/30">
                <span className="relative z-10">SHOP COLLECTION</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#6BF0DD]/10 to-[#6BF0DD]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#6BF0DD]/40 to-transparent"></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Matching Sets Carousel Section */}
      <ProductCarousel 
        products={matchingSets}
        title="DEUCE | Padel - Matching Sets"
        subtitle="Coordinate your style with matching performance gear for couples, families, and padel partners"
      />

      {/* Brand Values */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/shop-by-category-full-bg.png" 
            alt="Shop by Category Background" 
            fill
            className="object-cover object-center"
            priority
            quality={100}
            unoptimized
          />
          {/* Overlay for text readability */}
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-orange to-pink rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon-orange transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 animate-pulse-glow">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-orange drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">⚡ Performance First</h3>
            <p className="text-white/90 text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Engineered with cutting-edge fabrics for maximum comfort and performance
            </p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-lavender to-mint rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon-pink transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-mint drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">🌱 Sustainable Materials</h3>
            <p className="text-white/90 text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Made from eco-friendly, recycled materials without compromising quality
            </p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-pink to-slate rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon-orange transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-pink drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">❤️ Athlete Approved</h3>
            <p className="text-white/90 text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Tested and trusted by professional padel players worldwide
            </p>
          </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-gray-900 via-black to-gray-800 py-24 relative overflow-hidden">
        {/* Animated background elements - subtle and modern */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-4 -left-4 w-32 h-32 bg-white/5 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 -right-8 w-24 h-24 bg-white/5 rounded-full animate-bounce"></div>
          <div className="absolute bottom-8 left-1/3 w-16 h-16 bg-white/5 rounded-full animate-pulse"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
            Join the Deuce Community 🎾
          </h2>
          <p className="text-xl mb-10 text-gray-300 max-w-2xl mx-auto">
            Sign up for exclusive offers, product launches, and padel tips from the pros
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl text-gray-800 font-medium focus:outline-none focus:ring-4 focus:ring-gray-600/50 shadow-xl bg-white border border-gray-700"
            />
            <button className="group relative px-10 py-4 bg-[#DADADA] text-white font-bold text-lg rounded-xl overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl transform hover:scale-110 cursor-pointer border-2 border-white">
              <span className="relative z-10">Subscribe ✨</span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
