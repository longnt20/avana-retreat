import React from 'react';

const CTASection: React.FC = () => {
  return (
    <section className="py-32 px-4 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-float mb-12">
          <span className="inline-block bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent text-2xl font-bold px-8 py-4 rounded-full border border-white/20 backdrop-blur-sm">
            Limited Availability
          </span>
        </div>
        
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight">
          Ready to Transform
          <br />
          <span className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
            Your Life?
          </span>
        </h2>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join thousands who have discovered their best selves at Avana Retreat
        </p>
        
        <div className="flex flex-col lg:flex-row gap-6 justify-center items-center">
          <button className="group relative px-16 py-6 bg-gradient-to-r from-green-500 to-blue-600 text-white font-bold text-xl rounded-3xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden w-full lg:w-auto">
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            <span className="relative">Reserve Now</span>
          </button>
          <button className="px-16 py-6 border-2 border-white/40 backdrop-blur-sm text-white font-bold text-xl rounded-3xl hover:bg-white/20 transition-all duration-300 w-full lg:w-auto">
            Learn More
          </button>
        </div>

        <div className="mt-20 pt-20 border-t border-white/20">
          <p className="text-lg text-gray-400">
            ⭐⭐⭐⭐⭐ 4.9/5 (2,847 reviews)
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;