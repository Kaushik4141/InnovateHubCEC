import React from 'react';

const About: React.FC = () => {
  return (
    <div id="about" className="concept-parent w-full flex justify-center relative mt-[100px] mb-[75px] lg:pb-[100px]">
      <div className="concept w-[var(--box-width)] flex items-center lg:items-[unset] flex-col lg:flex-row z-50 gap-[25px] md:gap-0 lg:pb-[100px]">
        <div className="concept-heading h-full w-[95%] lg:w-[33%] flex flex-col md:flex-row lg:flex-col justify-between items-center md:items-start relative">
          <h2 className="syne text-[30px] font-semibold text-white leading-[1.2em] lg:sticky top-[50px] mb-7 lg:mb-[100px]">
            About Our Agency
          </h2>

          <button className="syne hover-btn text-[14px] lg:text-[16px] font-bold leading-[1em] text-white rounded-[50px] py-[18px] px-[30px] lg:py-[17px] lg:px-[33px] cursor-pointer flex items-center gap-[8px] relative">
            <div className="red-circle w-[12px] h-[12px] bg-[#FF000D] rounded-full"></div>
            <span>Know More About Us</span>
          </button>
        </div>

        <div className="about-content w-[95%] lg:w-[67%] flex flex-col gap-[15px] lg:gap-[30px]">
          <h2 className="inter text-[30px] md:text-[36px] text-[#ffffff80] font-light leading-[1.2em] tracking-[-1.5px] md:tracking-[-3px]">
            Established in 2015, we have dedicated ourselves to{' '}
            <span className="text-white">crafting captivating visual narratives</span>{' '}
            defined by creativity, innovation, and an unwavering commitment to{' '}
            <span className="text-white">excellence in video production.</span>
          </h2>
          <p className="inter text-[17px] text-[#fffc] font-light leading-[1.4em]">
            Our mission is clear: to transform ideas into compelling visual stories. We believe that every project is an opportunity to create something extraordinary. Whether it's a corporate video, a commercial, an event coverage, or an animation, we approach each endeavor with creativity, enthusiasm, and a commitment to exceeding our clients' expectations.
          </p>

          <div className="counts w-full flex items-center justify-center lg:justify-[unset] flex-wrap mt-[0px] lg:mt-[40px]">
            <div className="count-box w-[100%] md:w-[40%] flex items-center justify-center relative">
              <h2 className="syne text-[90px] font-bold count-number">15+</h2>
              <p className="syne w-full text-[17px] font-bold text-white uppercase text-center absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
                Years of experience
              </p>
            </div>

            <div className="count-box w-[100%] md:w-[40%] flex items-center justify-center relative">
              <h2 className="syne text-[90px] font-bold count-number">200+</h2>
              <p className="syne w-full text-[17px] font-bold text-white uppercase text-center absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
                Repeated Clients
              </p>
            </div>

            <div className="count-box w-[100%] md:w-[40%] flex items-center justify-center relative">
              <h2 className="syne text-[90px] font-bold count-number">478</h2>
              <p className="syne w-full text-[17px] font-bold text-white uppercase text-center absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
                Completed Projects
              </p>
            </div>

            <div className="count-box w-[100%] md:w-[40%] flex items-center justify-center relative">
              <h2 className="syne text-[90px] font-bold count-number">350+</h2>
              <p className="syne w-full text-[17px] font-bold text-white uppercase text-center absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
                Happy Clients
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;