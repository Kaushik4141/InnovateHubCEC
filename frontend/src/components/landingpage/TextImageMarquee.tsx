import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const TextImageMarquee: React.FC = () => {
  const marqueeItems = [
    { 
      text: "Innovate", 
      image: "/Innovate.png"
    },
    { 
      text: "Collaborate", 
      image: "/collaborate.png"
    },
    { 
      text: "Achieve", 
      image: "/Achieve.png"
    },
    { 
      text: "Explore", 
      image: "/Explore.png"
    },
    { 
      text: "Excel", 
      image: "/Excel.png"
    },
    { 
      text: "Empower", 
      image: "/empower.png"
    }
  ];

  useEffect(() => {
    const marqueeTrack = document.querySelector(".marquee-track");
    
    if (marqueeTrack) {
      const clone = marqueeTrack.cloneNode(true);
      marqueeTrack.parentNode?.appendChild(clone);

      gsap.to(".marquee-track", {
        xPercent: -50,
        duration: 13,
        repeat: -1,
        ease: "linear",
      });
    }
  }, []);

  return (
    <div className="text-with-img-marquee w-full overflow-hidden relative whitespace-nowrap">
      {/* Gradient masks */}
      <div className="absolute top-0 left-0 w-[12%] h-full bg-gradient-to-r from-[rgb(13,13,13)] to-transparent z-[99] pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[12%] h-full bg-gradient-to-l from-[rgb(13,13,13)] to-transparent z-[99] pointer-events-none"></div>

      <div className="marquee-track flex items-center gap-[35px] w-max">
        {marqueeItems.map((item, index) => (
          <div key={index} className="marquee-text h-[200px] lg:h-[250px] flex items-center gap-[35px] overflow-hidden relative">
            <div className="red-circle w-[12px] h-[12px] bg-[#FF000D] rounded-full z-[10]"></div>
            <h2 className="syne text-[60px] font-bold z-[10] text-transparent bg-clip-text bg-gradient-radial from-[rgba(255,255,255,0.8)] to-[rgba(255,255,255,0.1)]">
              {item.text}
            </h2>
            <img 
              className="w-[175px] h-[175px] object-cover object-center rounded-[20px] absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 opacity-0 scale-[3.5] rotate-[-9deg] transition-all duration-[1500ms] ease-out hover:opacity-100 hover:scale-100 hover:rotate-[9deg]" 
              src={item.image} 
              alt={item.text}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextImageMarquee;