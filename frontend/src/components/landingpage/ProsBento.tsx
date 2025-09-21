import React from 'react';

interface BentoCard {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  className: string;
}

const ProsBento: React.FC = () => {
  const bentoCards: BentoCard[] = [
    {
      id: 1,
      title: "Corporate Videos",
      description: "Enhance your brand's impact with our corporate video expertise. We create engaging content for businesses, from promotions to training materials.",
      imageUrl: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
      className: "w-[100%] md:w-[65%] h-[376px]"
    },
    {
      id: 2,
      title: "Documentaries",
      description: "We bring real-life stories to life. Our documentaries inform, entertain, and educate on diverse subjects, ensuring your message is captivatingly conveyed.",
      imageUrl: "https://images.pexels.com/photos/2240763/pexels-photo-2240763.jpeg?auto=compress&cs=tinysrgb&w=400",
      className: "w-[100%] md:w-[33.5%] h-[376px]"
    },
    {
      id: 3,
      title: "Entertainment and Narrative Films",
      description: "Immerse your audience in captivating stories. Our creative team brings your visions to life, whether it's a short film or a full-length feature.",
      imageUrl: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400",
      className: "w-[100%] md:w-[33.5%] h-[376px]"
    },
    {
      id: 4,
      title: "Commercials and Advertisements",
      description: "Make a memorable impression. Our short, attention-grabbing videos showcase your products, services, or brand identity effectively.",
      imageUrl: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800",
      className: "w-[100%] md:w-[65%] h-[376px]"
    },
    {
      id: 5,
      title: "Shorts & Reels",
      description: "Stay on-trend and engage your audience with our dynamic social media content. Our shorts and reels are designed for maximum impact and shareability on popular platforms.",
      imageUrl: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400",
      className: "w-[100%] h-[50vh] lg:h-full"
    },
    {
      id: 6,
      title: "Event and Live Streaming",
      description: "Capture and share the excitement of live events. We provide multi-camera setups, live streaming, and post-event editing for unforgettable experiences.",
      imageUrl: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800",
      className: "w-[100%] md:w-[50%] h-[376px]"
    },
    {
      id: 7,
      title: "Animation and VFX (Visual Effects)",
      description: "Elevate your content with stunning visuals. Our animation and VFX artists use cutting-edge tech for breathtaking effects in films, commercials, and more.",
      imageUrl: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
      className: "w-[100%] md:w-[50%] h-[376px]"
    }
  ];

  return (
    <div className="pros w-full flex flex-col items-center gap-[50px] md:gap-[85px] py-[85px] bg-black">
      <h2 className="syne text-[25px] lg:text-[30px] font-semibold text-white leading-[1em] text-center">
        We're Video Pros in Many Industries!
      </h2>

      <div className="pros-bento-layout w-[var(--box-width)] flex flex-col gap-[10px]">
        <div className="bento-top w-full flex flex-col lg:flex-row items-center lg:items-[initial] gap-[10px]">
          <div className="bento-left w-[95%] lg:w-[75%] flex flex-wrap gap-[10px]">
            {bentoCards.slice(0, 4).map((card) => (
              <div 
                key={card.id}
                className={`bento-card ${card.className} rounded-[30px] relative overflow-hidden group cursor-pointer`}
              >
                <img className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110" src={card.imageUrl} alt={card.title} />
                <div className="absolute inset-0 bg-black bg-opacity-0 transition-all duration-500 group-hover:bg-opacity-70 flex flex-col justify-between p-6">
                  <h3 className="syne text-[26px] leading-[1em] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                    {card.title}
                  </h3>
                  <p className="inter text-[15px] font-normal leading-[1.5em] text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bento-right w-[95%] lg:w-[25%]">
            <div className={`bento-card ${bentoCards[4].className} rounded-[30px] relative overflow-hidden group cursor-pointer`}>
              <img className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110" src={bentoCards[4].imageUrl} alt={bentoCards[4].title} />
              <div className="absolute inset-0 bg-black bg-opacity-0 transition-all duration-500 group-hover:bg-opacity-70 flex flex-col justify-between p-6">
                <h3 className="syne text-[26px] leading-[1em] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                  {bentoCards[4].title}
                </h3>
                <p className="inter text-[15px] font-normal leading-[1.5em] text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">
                  {bentoCards[4].description}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bento-bottom w-full flex flex-col md:flex-row gap-[10px]">
          {bentoCards.slice(5, 7).map((card) => (
            <div 
              key={card.id}
              className={`bento-card ${card.className} rounded-[30px] relative overflow-hidden group cursor-pointer`}
            >
              <img className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110" src={card.imageUrl} alt={card.title} />
              <div className="absolute inset-0 bg-black bg-opacity-0 transition-all duration-500 group-hover:bg-opacity-70 flex flex-col justify-between p-6">
                <h3 className="syne text-[26px] leading-[1em] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                  {card.title}
                </h3>
                <p className="inter text-[15px] font-normal leading-[1.5em] text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="syne hover-btn text-[14px] lg:text-[16px] font-bold leading-[1em] text-white rounded-[50px] py-[18px] px-[30px] lg:py-[17px] lg:px-[33px] cursor-pointer flex items-center gap-[8px] relative bg-red-600 hover:bg-red-700 transition-colors">
        <div className="red-circle w-[12px] h-[12px] bg-white rounded-full"></div>
        <span>Explore All categories</span>
      </button>
    </div>
  );
};

export default ProsBento;