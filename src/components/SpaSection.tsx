import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

import spa1 from '../images/1755745887_VBK7080 (2).jpg'; // ảnh trái
import spa2 from '../images/1685954053spa.jpg'; // ảnh dưới bên phải

const SpaSection: React.FC = () => {
  const { ref: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: false,
  });

  return (
    <section ref={sectionRef} className="bg-[#e9e4df] py-20">
      <div className="max-w-7xl mx-auto px-6">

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

        {/* MAIN GRID 5-5 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT IMAGE */}
          <div className={`w-full transition-all duration-1000 delay-200 ${isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <img
              src={spa1}
              alt="Orchid Spa"
              className="w-full h-[320px] md:h-[700px] object-cover"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="space-y-8">

            {/* TEXT */}
            <div className={`max-w-md mx-auto md:mx-0 text-center md:text-left transition-all duration-1000 delay-400 ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-2xl font-semibold tracking-widest text-[#6b4f3b] mb-4">
                ORCHID SPA
              </h3>

              <p className="text-gray-700 text-sm leading-6 mb-6 text-justify md:text-left">
                Walk on the wooden bridge and follow the mellow scents while letting the sound of the waterfall sweep you gently to Orchid Spa. Selections of traditional Vietnamese remedies are ready to ease your body and mind into the harmony of soft springs, birds singing, and leaves fluttering. Amid nature’s constant motion, this secluded place stands silently as a wellness sanctuary for travellers.
              </p>

              <button className="border border-[#6b4f3b] text-[#6b4f3b] px-6 py-2 rounded-full text-xs hover:bg-[#6b4f3b] hover:text-white transition mx-auto md:mx-0">
                LEARN MORE
              </button>
            </div>

            {/* IMAGE SMALL */}
            <div className={`w-full md:pt-[4.2rem] transition-all duration-1000 delay-600 ${isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
              <img
                src={spa2}
                alt="Spa view"
                className="w-full h-[200px] md:h-[350px] object-cover"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default SpaSection;