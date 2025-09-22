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
    title: "Idea Sparks",
    description: "Catch the spark of creativity! Students brainstorm wild, ambitious ideas that could change the game.",
    imageUrl: "/blackboard.png",
    className: "w-[100%] md:w-[65%] h-[376px]"
  },
  {
    id: 2,
    title: "Hackathon Hustle",
    description: "Late-night coding, coffee-fueled energy, and the thrill of building something in 24 hours.",
    imageUrl: "/hackathon.png",
    className: "w-[100%] md:w-[33.5%] h-[376px]"
  },
  {
    id: 3,
    title: "Victory Moments",
    description: "Celebrating every win—whether cracking a tough algorithm or getting your project recognized on the leaderboard.",
    imageUrl: "/victory.png",
    className: "w-[100%] md:w-[33.5%] h-[376px]"
  },
  {
    id: 4,
    title: "Collaboration Magic",
    description: "Pair programming, peer reviews, and spontaneous brainstorming sessions that lead to breakthroughs.",
    imageUrl: "/04.png",
    className: "w-[100%] md:w-[65%] h-[376px]"
  },
  {
    id: 5,
    title: "Skill Level-Up",
    description: "Sharpen coding skills, explore new technologies, and climb the leaderboard to show off your expertise.",
    imageUrl: "/skill.png",
    className: "w-[100%] h-[50vh] lg:h-full"
  },
  {
    id: 6,
    title: "Peer Inspiration",
    description: "Discover amazing projects by fellow students, get inspired, and fuel your next big idea.",
    imageUrl: "/inspire.png",
    className: "w-[100%] md:w-[50%] h-[376px]"
  },
  {
    id: 7,
    title: "Future-Ready",
    description: "Every interaction, project, and contest prepares students for the tech world beyond campus.",
    imageUrl: "build.png",
    className: "w-[100%] md:w-[50%] h-[376px]"
  }

  ];

  return (
    <div className="pros w-full flex flex-col items-center gap-[50px] md:gap-[85px] py-[85px]">
      <h2 className="syne text-[25px] lg:text-[30px] font-semibold text-white leading-[1em] text-center">
        Fuel Your Tech Journey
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

      <button className="syne hover-btn text-[14px] lg:text-[16px] font-bold leading-[1em] text-white rounded-[50px] py-[18px] px-[30px] lg:py-[17px] lg:px-[33px] cursor-pointer flex items-center gap-[8px] relative bg-red-600 hover:bg-red-700 transition-colors" onClick={() => window.location.href = '/register'}>
        <div className="red-circle w-[12px] h-[12px] bg-white rounded-full"></div>
        <span>Join With Us</span>
      </button>
    </div>
  );
};

export default ProsBento;