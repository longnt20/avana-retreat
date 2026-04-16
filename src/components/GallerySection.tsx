import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import img1 from '../images/DSC9866-2048x1365.jpg';
import img2 from '../images/1745226407Pung Waterfall (5).webp';
import img3 from '../images/IMG_0638-2048x1365.jpg';

const StorySection: React.FC = () => {
  const { ref: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1, // Giảm xuống 10%
    triggerOnce: false, // Cho phép trigger nhiều lần
  });

  return (
    <section ref={sectionRef} className="bg-[#f4efe9] py-24 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Quote */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
          <p className="text-2xl md:text-3xl font-medium text-gray-800 leading-relaxed">
            “Love the world as your own self,<br />
            then you can truly care for all things”
          </p>
          <span className="block mt-4 text-sm tracking-widest text-gray-500">
            — LAO TZU
          </span>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-4 items-start max-w-4xl mx-auto">

          {/* LEFT TEXT */}
          <div className={`transition-all duration-1000 delay-200 text-center lg:text-left ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
            <h3 className="text-2xl font-semibold tracking-widest text-brown-700 mb-6">
              OUR STORY
            </h3>

            <p className="text-gray-600 max-w-[20rem] mx-auto lg:mx-0 leading-7 mb-6 text-justify">
              “Act first, think later” was what our founders had in mind when they
              decided to acquire this 15-hectare area. Although they had no real
              vision of what they wanted to do with it, they knew that somehow
              they wanted to preserve the natural beauty and local heritage from
              the kind of mass-tourism development that has overrun other
              beautiful, natural spots in Vietnam.
            </p>

            <button className="border border-gray-800 px-6 py-2 rounded-full text-sm hover:bg-gray-800 hover:text-white transition mx-auto lg:mx-0">
              LEARN MORE
            </button>
          </div>

          {/* RIGHT IMAGES */}
          <div className="grid grid-cols-2 gap-4 lg:block lg:relative lg:min-h-[680px]">

            {/* Image 1 (top left big) */}
            <div className={`w-full lg:w-[65%] lg:-ml-[7rem] mx-auto lg:mx-0 transition-all duration-1000 delay-500 ${isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}>
              <img
                src={img1}
                alt="Retreat Image 1"
                className="w-full h-[300px] lg:h-[400px] object-cover"
              />
            </div>

            {/* Image 2 (right tall) */}
            <div className={`w-full lg:w-[65%] lg:absolute lg:left-[190px] lg:top-[180px] transition-all duration-1000 delay-700 ${isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}>
              <img
                src={img2}
                alt="Retreat Image 2"
                className="w-full h-[300px] lg:h-[400px] object-cover"
              />
            </div>

            <div className={`col-span-2 w-full lg:w-[630px] lg:mt-5 lg:ml-[-28.5rem] transition-all duration-1000 delay-900 ${isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}>
              <img
                src={img3}
                alt="Retreat Image 3"
                className="w-full h-[250px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;