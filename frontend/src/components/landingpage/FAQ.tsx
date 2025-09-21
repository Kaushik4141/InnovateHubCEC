import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

 const faqData: FAQItem[] = [
  {
    id: 1,
    question: "What is InnovateHubCEC?",
    answer: "InnovateHubCEC is an exclusive platform for students of Canara Engineering College (CEC). It's designed to be a central hub where you can showcase your projects, share ideas, compete in coding challenges, and connect with peers and mentors."
  },
  {
    id: 2,
    question: "Who can join InnovateHubCEC?",
    answer: "The platform is built exclusively for all current students of Canara Engineering College (CEC), regardless of their branch of engineering. It's a space for our entire campus community to collaborate."
  },
  {
    id: 3,
    question: "How do the coding leaderboards and contests work?",
    answer: "The leaderboard automatically tracks and ranks your problem-solving stats from LeetCode and contributions on GitHub. Additionally, you can participate in live DSA contests hosted on the platform to compete directly with your peers."
  },
  {
    id: 4,
    question: "How can I showcase my projects?",
    answer: "You can easily add projects to your profile. Just provide details like the project description, technologies used, images or videos, and links to your GitHub repository and a live demo if you have one."
  },
  {
    id: 5,
    question: "How can I connect with other students on the platform?",
    answer: "You can follow other students to see their updates and projects on your feed. You can also use the real-time chat feature to join public channels (like 'General' or 'Projects') or start private one-on-one conversations."
  },
  {
    id: 6,
    question: "Is this platform only for coders?",
    answer: "Not at all! While we have features like coding leaderboards, InnovateHubCEC is for all engineering students. You can showcase any type of project, from hardware and mechanical designs to software applications."
  },
  {
    id: 7,
    question: "What information can I add to my profile?",
    answer: "You can create a comprehensive profile that highlights your skills, certifications, achievements, and projects. You can also link your external profiles like GitHub, LinkedIn, and LeetCode to give a complete view of your capabilities."
  }
];
  useEffect(() => {
    const items = document.querySelectorAll('.faq-item');
    
    items.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        gsap.to(item, {
          duration: 0.7,
          ease: "power3.out",
          "--faq-gradient-x": "50%",
        });
      });

      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          duration: 0.5,
          ease: "power2.out",
          "--faq-gradient-x": "0%",
        });
      });
    });
  }, []);

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div id="faq" className="faq w-full pt-[100px] pb-[0] lg:py-[100px] px-[10px] md:px-0 flex flex-col items-center gap-[60px] bg-contain bg-center bg-no-repeat"
         style={{
           backgroundImage: 'url()'
         }}>
      <h2 className="syne text-[25px] lg:text-[30px] font-semibold leading-[1em] text-white text-center">
        Curious? Check Out the Scoop! (FAQs)
      </h2>

      <div className="faq-main w-full md:w-[750px] flex flex-col items-start gap-[10px]">
        {faqData.map((faq) => (
          <div key={faq.id} className={`faq-item w-full border-[1px] border-solid border-[#ffffff4d] px-[24px] rounded-[20px] backdrop-blur-sm ${openFAQ === faq.id ? 'open' : ''}`}>
            <button 
              className="faq-question w-full text-left text-white pt-[24px] pb-[26px] flex justify-between items-center cursor-pointer transition-all duration-500"
              onClick={() => toggleFAQ(faq.id)}
            >
              <span className="syne text-[18px] font-semibold leading-[1.2em] text-white">
                {faq.question}
              </span>
              <span className={`faq-arrow transition-transform duration-500 ${openFAQ === faq.id ? 'rotate-180' : ''}`}>
                <ChevronDown className="w-[25px] h-[25px] fill-white" />
              </span>
            </button>
            <div 
              className={`inter faq-answer text-[#ffffffcc] font-light text-[15px] leading-[1.4em] overflow-hidden transition-all duration-500 ease-in-out ${
                openFAQ === faq.id 
                  ? 'max-h-96 pb-[26px]' 
                  : 'max-h-0'
              }`}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;