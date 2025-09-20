import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const TextImageMarquee: React.FC = () => {
  const marqueeItems = [
    { 
      text: "Scriptwriting", 
      image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=175&h=175"
    },
    { 
      text: "Sound Design", 
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=175&h=175"
    },
    { 
      text: "Color Grading", 
      image: "https://images.pexels.com/photos/2240763/pexels-photo-2240763.jpeg?auto=compress&cs=tinysrgb&w=175&h=175"
    },
    { 
      text: "Motion Graphics", 
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=175&h=175"
    },
    { 
      text: "VFX", 
      image: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=175&h=175"
    },
    { 
      text: "Filming", 
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=175&h=175"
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