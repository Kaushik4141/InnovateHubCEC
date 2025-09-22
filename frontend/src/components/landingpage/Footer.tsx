import React, { useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { gsap } from 'gsap';
import Logo from '/logo1.png';

const Footer: React.FC = () => {
  useEffect(() => {
    const footerInner = document.querySelector('.footer-inner');
    
    if (footerInner) {
      footerInner.addEventListener('mouseenter', () => {
        gsap.to('.footer-inner', {
          "--footer-bg-value": "90% 0%",
          duration: 1,
          ease: "power3.out"
        });
      });

      footerInner.addEventListener('mouseleave', () => {
        gsap.to('.footer-inner', {
          "--footer-bg-value": "3.7% 0%",
          duration: 1,
          ease: "power3.out"
        });
      });
    }
  }, []);

  return (
    <div className="footer w-full mt-[110px] px-[10px] pb-[20px] md:px-0 flex flex-col items-center relative">
      <div
        className="footer-inner relative overflow-hidden w-[var(--box-width)] p-[10px] pb-[15px] md:p-[20px] flex flex-col items-center gap-[10px] rounded-[40px]"
        style={{
          background: 'radial-gradient(133% 150% at var(--footer-bg-value, 3.7% 0%), rgb(192, 132, 252), rgb(147, 51, 234) 0%, rgba(255, 255, 255, 0.03) 38%)'
        }}
      >
        <div className="footer-top w-[95%] lg:w-full flex flex-col items-center gap-[30px]">
          {/* Logo Image */}
          <div className="flex items-center gap-2 my-[15px]">
            <img src={Logo} alt="Logo" className="w-12 h-12 object-contain" />
            <span className="syne text-3xl font-bold text-white">InnovateHubCec</span>
          </div>
          
          <div className="w-full flex flex-col items-center p-[30px] md:px-[58px] md:py-[47px] border-[1px] border-solid border-[#ffffff4d] rounded-[40px] bg-[#ffffff0a]">
            <h1 className="syne text-[30px] md:text-[40px] lg:text-[80px] text-white font-bold leading-[1em] text-center w-[100%] lg:w-[80%]">
             Empowering CEC students to create, connect, and compete.
            </h1>
            
            <h5 className="syne text-[16px] md:text-[20px] lg:text-[26px] text-[#ffffffcc] text-center font-semibold leading-[1.2em] md:leading-[1em] mt-[24px] mb-[51px] w-[80%] lg:w-full">
              Got a project? A challenge? Or just curiosity? Dive in, connect, and create something amazing.
            </h5>

            {/* Gradient Button */}
            {/* Button with custom RGB gradient background */}
<button
  className="syne text-[16px] md:text-[17px] lg:text-[20px] leading-[1em] font-bold border-[1px] border-solid border-white rounded-[50px] w-full md:w-[651px] flex flex-row items-center justify-center gap-[5px] transition-all duration-500 hover:gap-[350px]"
  style={{
    background: 'linear-gradient(90deg, rgb(138, 43, 226) 51.7%, rgb(186, 85, 211) 75.4%, rgb(75, 0, 130) 100%)'
  }}
  onClick={() => window.location.href = '/register'}
>
  <span className="btn-text pl-[10px] py-[25px] md:py-[30px] md:pl-[30px] text-white">
    Let's Collaborate
  </span>
  <span className="btn-icon flex items-center justify-center transform rotate-90 h-[74px] w-[74px] md:h-[74px] md:w-[74px] rounded-full transition-all duration-400 hover:rotate-45 hover:bg-[rgba(255,255,255,0.15)]">
    <ArrowUp className="w-[25px] h-[25px] text-white" />
  </span>
</button>

          </div>
        </div>
      </div>

      <div className="innovate-hub-container w-full flex justify-center mt-8 relative overflow-hidden">
        <h2
          className="syne text-[100px] md:text-[250px] lg:text-[250px] xl:text-[200px] font-bold text-center tracking-wide w-full bg-gradient-to-r from-purple-400 via-purple-500 to-violet-500 bg-clip-text text-transparent"
          style={{
            lineHeight: '0.7',
            transform: 'scale(1, 1.2)',
            transformOrigin: 'center',
          }}
        >
          InnovateHub
        </h2>
      </div>
    </div>
  );
};

export default Footer;
