import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import type { Swiper as SwiperType } from 'swiper';
// Swiper CSS imports
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import img1 from '../images/1681714748DJI_0267-1 copy 5.jpg';
import room1 from '../images/DSC9866-2048x1365.jpg';
import room2 from '../images/DSC0117-HDR-2048x1365.jpg';
import room3 from '../images/DSC0431-HDR-2048x1365.jpg';
const BackIcon = IoChevronBack as unknown as React.FC<any>;
const ForwardIcon = IoChevronForward as unknown as React.FC<any>;
const Accomodation: React.FC = () => {
  const { ref: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: false,
  });

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const slides = [
    {
      image: room1,
      title: 'Bauhinia Mountain Suite',
    },
    {
      image: room2,
      title: 'Valley View Villa',
    },
    {
      image: room3,
      title: 'Forest Retreat',
    },
  ];

  return (
    <section ref={sectionRef} className="relative bg-[#f4efe9]">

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

            {/* LEFT */}
            <div className={`text-center md:text-left transition-all duration-1000 ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
              <p className="text-2xl md:text-3xl leading-relaxed font-light">
                “My wish is to stay always like this, living quietly in
                the corner of nature”
              </p>
              <span className="block mt-4 text-sm tracking-widest text-white/70">
                — CLAUDE MONET
              </span>
            </div>

            {/* RIGHT */}
            <div className={`ms-5 text-center md:text-left transition-all duration-1000 delay-200 ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-widest mb-4">
                ACCOMODATION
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

      {/* SLIDER */}
      <div className={`relative max-w-6xl mx-auto px-4 transition-all duration-1000 delay-300 ${isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>

        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper: SwiperType) => {
            if (
              swiper.params.navigation &&
              typeof swiper.params.navigation !== 'boolean'
            ) {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }
          }}
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          className="pb-16"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[#f4efe9] p-4 shadow-2xl h-full flex flex-col">

                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-[300px] lg:h-[500px] object-cover"
                />

                <div className="text-center mt-8 flex-grow flex flex-col justify-center">
                  <h4 className="text-2xl font-medium text-gray-800">
                    {slide.title}
                  </h4>

                  <button className="mt-4 w-fit mx-auto bg-[#6b4f3b] text-white px-4 py-3 rounded-lg text-sm hover:bg-[#8b6f54] transition-all duration-300 font-semibold uppercase tracking-wide">
                    Book Your Stay
                  </button>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <button
          ref={prevRef}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 bg-[#6b4f3b] text-white p-3 rounded-lg hover:bg-[#8b6f54] transition-all duration-300 flex items-center justify-center group"
          aria-label="Previous slide"
        >
          <BackIcon size={28} className="group-hover:-translate-x-1 transition-transform" />
        </button>

        <button
          ref={nextRef}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 bg-[#6b4f3b] text-white p-3 rounded-lg hover:bg-[#8b6f54] transition-all duration-300 flex items-center justify-center group"
          aria-label="Next slide"
        >
          <ForwardIcon size={28} className="group-hover:translate-x-1 transition-transform" />
        </button>

      </div>
    </section>
  );
};

export default Accomodation;