import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

import img1 from '../images/1723457004exp.jpg';

const Experience: React.FC = () => {
  const { ref: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: false,
  });

  return (
    <section ref={sectionRef} className="relative bg-white py-24 px-4">
        {/* QUOTE */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-2xl md:text-3xl font-medium text-gray-800 leading-relaxed relative inline-block">
            <span className="text-3xl mr-2">“</span>
            There is no better place to find yourself than
            <br className="hidden md:block" />
            sitting by a waterfall and listening to its music
            <span className="text-3xl ml-2">”</span>
          </p>

          <p className="text-sm tracking-widest text-gray-500 mt-4">
            — ROLAND R. KEMLER
          </p>
        </div>
      {/* BACKGROUND */}
      <div
        className={`bg-cover bg-center relative transition-all duration-1000 ${isIntersecting ? 'opacity-100' : 'opacity-50'
          }`}
        style={{ backgroundImage: `url('${img1}')` }}
      >
        {/* overlay */}
        <div className="absolute bg-black/60" />

        {/* CONTENT */}
        <div className="relative max-w-6xl mx-auto px-4 h-full flex items-center">
          <div className="grid md:grid-cols-2 gap-12 text-white max-w-[65rem] mx-auto my-16">

            {/* RIGHT */}
            <div className={`ms-5 text-center md:text-left transition-all duration-1000 delay-200 ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-widest mb-4">
                Experience
              </h3>

              <p className="text-white/80 leading-7 mb-6">
                The story began with a stunning waterfall, running through the area
                bringing life with it. Thirty-six gorgeous villas nestle on the
                mountainside and await a luxury retreat in the midst of nature.
              </p>

              <button className="border border-white px-6 py-2 rounded-full text-sm hover:bg-white hover:text-black transition mx-auto md:mx-0">
                VIEW ALL VILLAS
              </button>
            </div>

            

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;