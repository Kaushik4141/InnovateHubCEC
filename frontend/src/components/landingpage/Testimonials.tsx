import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';

const Testimonials: React.FC = () => {
  const swiperRef = useRef<any>(null);
  const testimonials = [
    {
      id: 1,
      logo: "HorizonTech",
      quote: "We are thrilled with our new corporate videos. The team was incredibly calm, patient, and fostered a pleasant atmosphere. Everything came together seamlessly! We wholeheartedly endorse and would recommend them anytime.",
      author: "Sarah Adams",
      position: "Chief Marketing Officer, HorizonTech Solutions"
    },
    {
      id: 2,
      logo: "EcoGrowth",
      quote: "Our experience with CreativeEdge Productions was outstanding! Their team's relaxed and patient approach, along with the creation of a delightful atmosphere, led to the successful delivery of our corporate videos.",
      author: "Michael Lee",
      position: "Director of Sales, EcoGrowth Enterprises"
    },
    {
      id: 3,
      logo: "BrightSights",
      quote: "After a year of working on various projects with CreativeEdge, I'm consistently amazed by their professionalism, commitment, and extensive knowledge in the film and video industry. Keep it up!",
      author: "Emily Rodriguez",
      position: "Creative Director, BrightSights Media"
    }
  ];

  return (
    <div
      className="testimonial w-full px-[10px] md:px-0 py-[85px] lg:pt-[100px] lg:pb-[175px] flex flex-col items-center gap-[50px] bg-cover bg-center relative"
      style={{
        backgroundImage:
          'url(https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1600)',
      }}
    >
      <h2 className="syne text-[25px] lg:text-[30px] font-semibold leading-[1.2em] text-white text-center">
        Our Client Chronicles:<br />Stories that Make Us Smile!
      </h2>

      <div className="w-full max-w-7xl relative">
        <Swiper
          modules={[Navigation]}
          slidesPerView={1}
          spaceBetween={50}
          centeredSlides={true}
          speed={750}
          loop={true}
          navigation={{
            nextEl: '.custom-swiper-button-next',
            prevEl: '.custom-swiper-button-prev',
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          breakpoints={{
            768: {
              slidesPerView: 1.3,
            },
          }}
          className="mySwiper"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide
              key={testimonial.id}
              className="p-[40px] md:px-[40px] md:pt-[70px] md:pb-[70px] border-[1px] border-solid border-[#ffffff4d] overflow-hidden relative"
            >
              <div className="w-[172px] z-50 text-white text-2xl font-bold mb-8">
                {testimonial.logo}
              </div>

              <div className="testimonial-content w-full flex flex-col items-start gap-[12px] mt-[30px] md:mt-[45px] z-50">
                <h6 className="syne text-[20px] md:text-[25px] lg:text-[30px] font-semibold leading-[1.1em] text-white">
                  {testimonial.quote}
                </h6>
                <Quote className="w-[60px] h-[60px] text-white" />
              </div>

              <div className="testimonial-user w-full flex flex-col gap-[7px] mt-[20px] md:mt-[35px] z-50">
                <h5 className="syne text-[18px] md:text-[20px] text-[#ffffffcc] leading-[1em] uppercase">
                  {testimonial.author}
                </h5>
                <span className="inter text-[12px] md:text-[16px] font-light text-[#ffffff80] leading-[1em] capitalize">
                  {testimonial.position}
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Arrow Buttons */}
        <div className="custom-swiper-button-prev absolute top-1/2 left-4 transform -translate-y-1/2 z-50 cursor-pointer">
          <ChevronLeft className="w-10 h-10 text-white bg-black/40 hover:bg-black/70 rounded-full p-2 transition" />
        </div>
        <div className="custom-swiper-button-next absolute top-1/2 right-4 transform -translate-y-1/2 z-50 cursor-pointer">
          <ChevronRight className="w-10 h-10 text-white bg-black/40 hover:bg-black/70 rounded-full p-2 transition" />
        </div>
      </div>
    </div>
  );
};

export default Testimonials;