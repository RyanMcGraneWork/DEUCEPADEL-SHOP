import Image from 'next/image';

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-brand-lavender via-brand-orange to-brand-pink overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
        
        {/* Animated Background */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-brand-mint/40 rounded-full blur-3xl animate-pulse"></div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <div className="mb-8 flex justify-center animate-fade-in">
            <Image 
              src="/deucelogo.png" 
              alt="Deuce Padel" 
              width={120}
              height={120}
              className="object-contain drop-shadow-2xl animate-pulse"
            />
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 drop-shadow-2xl">About Deuce Padel</h1>
          <p className="text-2xl md:text-3xl font-semibold drop-shadow-lg">Performance meets passion 🎾</p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-5xl font-bold mb-10">
          <span className="bg-gradient-to-r from-brand-orange via-brand-pink to-brand-lavender bg-clip-text text-transparent">
            Our Story
          </span>
        </h2>
        <div className="space-y-8">
          <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed p-6 bg-gradient-to-r from-brand-lavender/10 to-brand-mint/10 rounded-2xl border-l-4 border-brand-orange">
            Deuce Padel was born from a simple belief: athletes deserve sportswear that matches their dedication. Founded by professional padel players, we understand the unique demands of the sport and the importance of high-quality, comfortable gear.
          </p>
          <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed p-6 bg-gradient-to-r from-brand-mint/10 to-brand-pink/10 rounded-2xl border-l-4 border-brand-pink">
            Every piece in our collection is designed with performance in mind. From moisture-wicking fabrics to strategic ventilation, we've engineered our apparel to help you play your best game, whether you're training or competing at the highest level.
          </p>
          <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed p-6 bg-gradient-to-r from-brand-pink/10 to-brand-lavender/10 rounded-2xl border-l-4 border-brand-mint">
            We're committed to sustainability without compromising on quality. Our materials are responsibly sourced, and we partner with manufacturers who share our values of ethical production and environmental stewardship.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gradient-to-br from-gray-50 via-brand-mint/5 to-brand-lavender/10 dark:bg-gradient-to-br dark:from-brand-slate dark:to-brand-slate-dark py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-brand-mint via-brand-orange to-brand-pink bg-clip-text text-transparent">
              Our Values
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group card-hover bg-white dark:bg-brand-slate p-8 rounded-2xl shadow-lg">
              <div className="w-20 h-20 bg-gradient-to-br from-brand-orange to-brand-pink rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon-orange transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-brand-orange">✨ Quality</h3>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                We never compromise on materials or craftsmanship. Every stitch, every fabric choice is made with excellence in mind.
              </p>
            </div>
            <div className="text-center group card-hover bg-white dark:bg-brand-slate p-8 rounded-2xl shadow-lg">
              <div className="w-20 h-20 bg-gradient-to-br from-brand-mint to-brand-lavender rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon-pink transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-brand-mint">🌱 Sustainability</h3>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                Protecting the planet is as important as protecting your game. We use eco-friendly materials and ethical manufacturing.
              </p>
            </div>
            <div className="text-center group card-hover bg-white dark:bg-brand-slate p-8 rounded-2xl shadow-lg">
              <div className="w-20 h-20 bg-gradient-to-br from-brand-pink to-brand-lavender rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon-pink transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Community</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We're more than a brand—we're a community of passionate players dedicated to growing the sport of padel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">Meet the Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Alex Rivera', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80' },
            { name: 'Sofia Martinez', role: 'Head of Design', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80' },
            { name: 'Marcus Chen', role: 'Product Director', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
          ].map((member) => (
            <div key={member.name} className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
