import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

import img1 from '../images/1745296726AVN-WD (29).webp'; // PRIVATE DINING
import img2 from '../images/1745296506DSCF3837 (1).webp';   // LOCAL SIGNATURE

const CuisineSection: React.FC = () => {
  const { ref: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: false,
  });

  return (
    <section ref={sectionRef} className="bg-white py-20">
      <div className="px-6">

        {/* QUOTE */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-2xl md:text-3xl text-gray-800 relative inline-block leading-relaxed">
            <span className="text-3xl mr-2">“</span>
            Mother Nature is the true artist, and our job
            <br className="hidden md:block" />
            as cooks is to allow her to shine
            <span className="text-3xl ml-2">”</span>
          </p>

          <p className="text-sm tracking-widest text-gray-500 mt-4">
            — MARCO PIERRE WHITE
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-[4fr_6fr] gap-12 items-center">

          {/* LEFT CONTENT */}
          <div className={`max-w-[20rem] mx-auto md:ml-48 text-center md:text-left transition-all duration-1000 delay-200 ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h3 className="text-2xl tracking-[0.2em] mb-4">
              CUISINE
            </h3>

            <p className="text-gray-600 leading-6 mb-6 text-justify">
              The culinary journey at Avana Retreat is an escapade to pleasant
              and unforgettable memories. The finest seasonal ingredients are
              chosen from a close circle of farmers and prepared in fine dining
              quality. It is not just about the food itself but also about the
              highlight of authentic flavours and regional cuisine.
            </p>

            <button className="border border-[#6b4f3b] text-[#6b4f3b] px-6 py-2 rounded-full text-xs hover:bg-[#6b4f3b] hover:text-white transition mx-auto md:mx-0">
              LEARN MORE
            </button>
          </div>

          {/* RIGHT IMAGES */}
          <div className="space-y-6">

            {/* IMAGE 1 */}
            <div className={`relative group overflow-hidden transition-all duration-1000 delay-400 ${isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
              <img
                src={img1}
                className="w-full h-[260px] md:h-[400px] object-cover"
                alt="Private Dining"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition" />

              {/* button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="border border-white text-white px-5 py-2 rounded-full text-2xl tracking-widest backdrop-blur-sm hover:bg-white hover:text-black transition">
                  PRIVATE DINING
                </button>
              </div>
            </div>

            {/* IMAGE 2 */}
            <div className={`relative group overflow-hidden transition-all duration-1000 delay-600 ${isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
              <img
                src={img2}
                className="w-full h-[260px] md:h-[400px] object-cover"
                alt="Local Signature"
              />

              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition" />

              <div className="absolute inset-0 flex items-center justify-center">
                <button className="border border-white text-white px-5 py-2 rounded-full text-2xl tracking-widest backdrop-blur-sm hover:bg-white hover:text-black transition">
                  LOCAL SIGNATURE
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CuisineSection;