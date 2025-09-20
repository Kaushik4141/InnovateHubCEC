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
      title: "Pre-Production",
      description: "Pre-production serves as the pivotal phase in any creative endeavor, encompassing planning, idea refinement, budgeting, schedule creation, and the meticulous organization of logistical details.",
      imageUrl: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=220&h=260",
      details: {
        left: [
          "• Concept Development",
          "• Location Scouting", 
          "• Casting and Talent Selection",
          "• Wardrobe and Styling"
        ],
        right: [
          "• Budgeting and Scheduling",
          "• Equipment Rental",
          "• Storyboarding and Shot List"
        ]
      }
    },
    {
      id: 2,
      title: "Production",
      description: "Production represents the dynamic phase of a creative project, where the plans from pre-production spring to life, with cameras rolling, actors delivering their performances, and the realization of the creative vision.",
      imageUrl: "https://images.pexels.com/photos/2240763/pexels-photo-2240763.jpeg?auto=compress&cs=tinysrgb&w=220&h=260",
      details: {
        left: [
          "• Cinematography",
          "• Drone Videography",
          "• Live Streaming",
          "• Steadicam and Gimbal Work"
        ],
        right: [
          "• Multi-Camera Setup",
          "• Time-Lapse and Slow Motion",
          "• Green Screen and Chroma Key",
          "• Dynamic Webinars"
        ]
      }
    },
    {
      id: 3,
      title: "Post-Production", 
      description: "Post-production emerges as the pivotal phase in creative projects, wherein raw content undergoes a transformation into its refined, polished state where editing, sound design, visual effects, and essential adjustments to breathe life into the project.",
      imageUrl: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=220&h=260",
      details: {
        left: [
          "• Color Grading",
          "• Audio Enhancement",
          "• 3D Animation and CGI",
          "• Subtitles and Closed Captions"
        ],
        right: [
          "• Whiteboard Animation",
          "• DVD and Blu-ray Authoring",
          "• Distribution Services",
          "• Archiving and Backup"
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
            From Concept To Completion:<br/>
            We've Got You Covered!
          </h2>

          <button className="syne hover-btn text-[14px] lg:text-[16px] font-bold leading-[1em] text-white rounded-[50px] py-[18px] px-[30px] lg:py-[17px] lg:px-[33px] cursor-pointer flex items-center gap-[8px] relative">
            <div className="red-circle w-[12px] h-[12px] bg-[#FF000D] rounded-full"></div>
            <span>Explore Services</span>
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