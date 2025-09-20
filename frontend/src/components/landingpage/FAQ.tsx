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
      question: "What services do you offer?",
      answer: "We offer a wide range of video production services, including corporate videos, promotional videos, event coverage, animation, and more. Check out our services page for details."
    },
    {
      id: 2,
      question: "How much does video production cost?",
      answer: "The cost of video production varies depending on the project's complexity, length, and specific requirements. We provide custom quotes based on your needs, so contact us for a personalized estimate."
    },
    {
      id: 3,
      question: "How long does it take to produce a video?",
      answer: "The production timeline depends on the type and scope of the video. Simple projects may take a few weeks, while more complex ones may take several months. We'll provide you with a detailed production schedule during the planning phase."
    },
    {
      id: 4,
      question: "Can you help with scriptwriting and storyboarding?",
      answer: "Yes, we offer scriptwriting and storyboarding services to help you develop a compelling narrative and visual concept for your video."
    },
    {
      id: 5,
      question: "What is the production process like?",
      answer: "Our production process typically involves pre-production planning, filming or animation, post-production editing, and final delivery. We keep you involved at every stage to ensure your vision is realized."
    },
    {
      id: 6,
      question: "Do you provide video marketing services?",
      answer: "Do you provide video marketing services?"
    },
    {
      id: 7,
      question: "Can you work with a specific budget?",
      answer: "We can work within a range of budgets and offer options to meet your financial needs while maintaining quality production standards."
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