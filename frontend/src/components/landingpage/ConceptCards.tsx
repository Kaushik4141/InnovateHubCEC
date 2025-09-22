import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';

interface ConceptCard {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  details: {
    left: string[];
    right: string[];
  };
}

const ConceptCards: React.FC = () => {
  const [openCard, setOpenCard] = useState<number | null>(null);

  const conceptCards: ConceptCard[] = [
    {
      id: 1,
      title: "Project Showcase",
      description: "Project Showcase serves as the launchpad for creativity, enabling students to share their innovative work with the community. From detailed descriptions and media uploads to GitHub and live demo links, every project gets the visibility it deserves.",
      imageUrl: "/project showcase.png",
      details: {
        left: [
          "• Upload project title, description, and skills",
  "• Add images, videos, and media files",
  "• Link GitHub repositories for visibility",
  "• Attach live demo URLs for easy access"
        ],
        right: [
          "• Discover projects from peers",
  "• Get inspired by trending ideas",
  "• Share updates or improvements",
  "• Build a public project portfolio"
        ]
      }
    },
    {
      id: 2,
      title: "Real-time Chat",
      description: "Real-time Chat transforms InnovateHubCEC into a collaborative space. Students can join public rooms (General, Projects, etc.) to brainstorm ideas or connect one-on-one with peers and mentors for private discussions. Instant, seamless, and built for teamwork.",
      imageUrl: "/realtimechat.png",
      details: {
        left: [
          "• Join public chatrooms (General, Projects)",
  "• Share resources instantly",
  "• Brainstorm project ideas",
  "• Engage in campus-wide discussions"
        ],
        right: [
          "• Start private 1:1 chats with peers/mentors",
  "• Discuss hackathon collaboration",
  "• Exchange feedback on projects",
  "• Powered by Socket.IO for real-time sync"
        ]
      }
    },
    {
      id: 3,
      title: "Coding Contests & Leaderboards", 
      description: "Coding Contests & Leaderboards drive learning through friendly competition. Students can participate in contests, track GitHub commits, monitor LeetCode progress, and rise on the leaderboard — motivating everyone to push their limits.",
      imageUrl: "/codingcontest.png",
      details: {
        left: [
          "• Participate in practice contests",
  "• Join running competitions",
  "• Review ended contest solutions",
  "• Solve challenges with peers"
        ],
        right: [
           "• Track GitHub contributions",
  "• Monitor LeetCode progress",
  "• Climb the leaderboard rankings",
  "• Stay motivated through gamification"
        ]
      }
    }
  ];

  useEffect(() => {
    const cards = document.querySelectorAll('.concept-cards .concept-card');

    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          "--gradient-x": "50%",
          duration: 0.7,
          ease: "power3.out"
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          "--gradient-x": "0%", 
          duration: 0.5,
          ease: "power2.out"
        });
      });
    });
  }, []);

  const toggleCard = (cardId: number) => {
    setOpenCard(openCard === cardId ? null : cardId);
  };

  return (
    <div id="albums" className="concept-parent w-full flex justify-center relative mt-[100px]">
      <div className="concept w-[var(--box-width)] flex flex-col lg:flex-row items-center lg:items-[unset] gap-[25px] md:gap-0 z-50 pb-[100px]">
        <div className="concept-heading h-full w-[95%] lg:w-[33%] flex flex-col lg:flex-col md:flex-row justify-between items-center md:items-start relative">
          <h2 className="syne text-[25px] lg:text-[30px] font-semibold text-white leading-[1.2em] lg:sticky top-[50px] mb-7 lg:mb-[100px] text-center md:text-start">
            From Ideas to Innovation:<br/>
             Your Journey Starts Here
          </h2>

          <button className="syne hover-btn text-[14px] lg:text-[16px] font-bold leading-[1em] text-white rounded-[50px] py-[18px] px-[30px] lg:py-[17px] lg:px-[33px] cursor-pointer flex items-center gap-[8px] relative">
            <div className="red-circle w-[12px] h-[12px] bg-[#FF000D] rounded-full" onClick={() => window.location.href = '/register'}></div>
            <span>Explore</span>
          </button>
        </div>

        <div className="concept-cards w-[95%] lg:w-[67%] flex flex-col gap-[30px]">
          {conceptCards.map((card) => (
            <div 
              key={card.id}
              className={`concept-card w-full p-[40px] rounded-[30px] flex flex-col items-start gap-[21px] cursor-pointer relative ${openCard === card.id ? 'open' : ''}`}
              onClick={() => toggleCard(card.id)}
            >
              <img 
                className="w-[220px] h-[260px] absolute top-[-180px] right-[30px] rounded-[20px] transition-all duration-700 ease-out opacity-0 transform rotate-4" 
                src={card.imageUrl} 
                alt={card.title}
              />

              <h3 className="syne text-[26px] text-transparent font-semibold leading-[1em]">
                {card.title}
              </h3>
              <p className="inter text-[19px] font-normal leading-[1.5em] text-[rgba(255,255,255,0.8)]">
                {card.description}
              </p>
              
              <div className={`concept-card-details w-full flex flex-col md:flex-row gap-[0px] md:gap-[175px] overflow-hidden transition-all duration-400 ease-in-out ${openCard === card.id ? 'opacity-1' : 'opacity-0 h-0'}`}>
                <p className="inter text-[12px] font-normal leading-[2em] text-white uppercase">
                  {card.details.left.map((item, index) => (
                    <React.Fragment key={index}>
                      {item}
                      {index < card.details.left.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
                <p className="inter text-[12px] font-normal leading-[2em] text-white uppercase">
                  {card.details.right.map((item, index) => (
                    <React.Fragment key={index}>
                      {item}
                      {index < card.details.right.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>

              <button className="inter text-[12px] text-white leading-[1em] uppercase py-[5px] pl-[20px] pr-[3px] rounded-[27px] flex items-center gap-[5px] bg-[rgb(13,13,13)] backdrop-blur border border-[rgba(255,255,255,0.3)] transition-all duration-200">
                {openCard === card.id ? 'Hide Details' : 'Learn More'}
                <ChevronDown className={`w-[30px] h-[30px] transition-all duration-400 ${openCard === card.id ? 'rotate-180' : '-rotate-90'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConceptCards;