import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

import spa1 from '../images/1755745887_VBK7080 (2).jpg'; // ảnh trái
import spa2 from '../images/1685954053spa.jpg'; // ảnh dưới bên phải

const HighlightSection: React.FC = () => {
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
            HIGHLIGHTS
          </p>

          <p className="text-sm max-w-3xl mx-auto tracking-widest text-gray-500 mt-4">
           Stay close to nature and let your heart bloom lively. Rise to the light of dawn up in the hills, dive in the veneer-clear water with your feet patting onto the rocks by midday, and rekindle your love under the night sky, adorn with dimming candles, soft melodies and a lovely set up amidst the nature.
          </p>
        </div>

        {/* MAIN GRID */}
        
      </div>
    </section>
  );
};

export default HighlightSection;