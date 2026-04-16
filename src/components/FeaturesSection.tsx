import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const FeaturesSection: React.FC = () => {
  const { ref: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: false, // Cho phép trigger nhiều lần
  });

  return (
    <section ref={sectionRef} className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-10xl mx-auto">
        <div className="text-center mb-6">
          <h2 className={`text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6 transition-all duration-1000 ${
            isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
           Welcome
          </h2>
          <p className={`text-xl text-gray-600 max-w-4xl mx-auto transition-all duration-1000 delay-300 ${
            isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Welcome to Avana Retreat where remarkable landscapes meet tribal heritages. Located among three ethnic groups deep in a tropical forest, Avana represents the inseparable connection between nature and people.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;