import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { Camera, ArrowUp, Twitter, Linkedin, Youtube, Instagram } from 'lucide-react';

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
    <div className="footer w-full mt-[110px] px-[10px] pb-[65px] md:px-0 flex flex-col items-center relative bg-contain bg-center bg-no-repeat"
         style={{
           backgroundImage: 'url()'
         }}>
      <div className="footer-inner relative overflow-hidden w-[var(--box-width)] p-[10px] pb-[15px] md:p-[20px] flex flex-col items-center gap-[10px] rounded-[40px]"
           style={{
             background: 'radial-gradient(133% 150% at var(--footer-bg-value, 3.7% 0%), rgb(192, 132, 252), rgb(147, 51, 234) 0%, rgba(255, 255, 255, 0.03) 38%)'
           }}>
        
        <div className="footer-top w-[95%] lg:w-full flex flex-col items-center gap-[30px]">
          <div className="flex items-center gap-2 text-white my-[15px]">
            <Camera className="w-12 h-12" />
            <span className="syne text-3xl font-bold">Videohut</span>
          </div>
          
          <div className="w-full flex flex-col items-center p-[30px] md:px-[58px] md:py-[47px] border-[1px] border-solid border-[#ffffff4d] rounded-[40px] bg-[#ffffff0a]">
            <h1 className="syne text-[30px] md:text-[40px] lg:text-[80px] text-white font-bold leading-[1em] text-center w-[100%] lg:w-[80%]">
              Not limited to video, we're your creative comrades.
            </h1>
            <h5 className="syne text-[16px] md:text-[20px] lg:text-[26px] text-[#ffffffcc] text-center font-semibold leading-[1.2em] md:leading-[1em] mt-[24px] mb-[51px] w-[80%] lg:w-full">
              Got questions, project ideas, or just want to say hi? We're all ears!
            </h5>
            <button className="syne text-[16px] md:text-[17px] lg:text-[20px] leading-[1em] font-bold text-white border-[1px] border-solid border-[#fff] rounded-[50px] w-full md:w-[651px] flex flex-row items-center justify-center gap-[5px] transition-all duration-500 hover:gap-[350px]">
              <span className="btn-text pl-[10px] py-[25px] md:py-[30px] md:pl-[30px]">Let's Collaborate</span>
              <span className="btn-icon flex items-center justify-center transform rotate-90 bg-transparent h-[74px] w-[74px] md:h-[74px] md:w-[74px] rounded-full transition-all duration-400 hover:rotate-45 hover:bg-[rgba(255,255,255,0.15)]">
                <ArrowUp className="w-[25px] h-[25px]" />
              </span>
            </button>
          </div>
        </div>

        <div className="footer-middle w-[95%] lg:w-full flex flex-col lg:flex-row gap-[10px]">
          <div className="left w-[100%] lg:w-[49.5%] flex flex-col items-start gap-[49px] p-[30px] md:py-[38px] md:px-[50px] bg-[#ffffff0a] border-[1px] border-solid border-[#ffffff4d] rounded-[40px]">
            <div className="left-top w-full flex flex-col items-start gap-[25px]">
              <p className="inter text-[16px] lg:text-[18px] font-light text-white leading-[1em]">
                <span className="font-bold">Address:</span> 123 Artistic Lane, Suite 302, NY, USA M5V 1A1
              </p>
              <p className="inter text-[16px] lg:text-[18px] font-light text-white leading-[1em]">
                <span className="font-bold">Email:</span> contact@storystream.com
              </p>
              <p className="inter text-[16px] lg:text-[18px] font-light text-white leading-[1em]">
                <span className="font-bold">Phone:</span> (416) 555-1234
              </p>
              <p className="inter text-[16px] lg:text-[18px] font-light text-white leading-[1em]">
                <span className="font-bold">Business Hours:</span> Sunday - Thursday : 9am to 5pm
              </p>
            </div>
            
            <div className="left-bottom w-full flex flex-col items-start gap-[15px]">
              <h5 className="syne text-[16px] lg:text-[18px] text-[#ffffffcc] font-semibold leading-[1em]">
                Subscribe to our newsletter
              </h5>
              <form className="w-full flex flex-col lg:flex-row lg:items-center gap-[7px]">
                <input 
                  className="w-full lg:w-[70%] bg-[#ffffff1a] p-[15px] text-[16px] border-none outline-none rounded-[50px] text-white placeholder:text-[#727272]" 
                  type="email" 
                  placeholder="name@email.com" 
                  required
                />
                <button className="syne flex items-center justify-center gap-[7px] bg-gradient-to-r from-purple-500 to-purple-700 text-[16px] text-white leading-[1em] font-semibold text-center py-[15px] rounded-[50px] w-[100%] md:w-[30%] lg:w-[28%] cursor-pointer transition-all duration-400 hover:from-purple-600 hover:to-purple-800">
                  <div className="red-circle w-[12px] h-[12px] bg-[#ffffff] rounded-full transform scale-0 opacity-0 transition-all duration-400 group-hover:opacity-100 group-hover:animate-pulse"></div>  
                  <span className="transform -translate-x-3 transition-all duration-400 group-hover:translate-x-0">Subscribe</span>
                </button>
              </form>
            </div>
          </div>

          <div className="right w-[100%] lg:w-[49.5%] flex p-[30px] md:py-[38px] md:px-[50px] bg-[#ffffff0a] border-[1px] border-solid border-[#ffffff4d] rounded-[40px]">
            <div className="quick-links w-1/2 flex flex-col items-start gap-[15px]">
              <h5 className="syne text-[16px] md:text-[18px] text-white font-semibold leading-[1em]">Quick Links</h5>
              <div className="links w-full flex flex-col items-start gap-[15px]">
                <a className="inter text-[12px] md:text-[13px] text-[#7F00FF] hover:text-[ #7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#top">Home</a>
                <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[ #7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#projects">Projects</a>
                <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[ #7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#albums">Projects Simplified</a>
                <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[ #7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#about">About</a>
                <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[ #7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#blogs">Services</a>
                <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[ #7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#faq">Contact</a>
              </div>
            </div>

            <div className="w-1/2 flex flex-col items-start gap-[25px]">
              <div className="quick-links w-full flex flex-col items-start gap-[15px]">
                <h5 className="syne text-[16px] md:text-[18px] text-white font-semibold leading-[1em]">Legal</h5>
                <div className="links w-full flex flex-col items-start gap-[15px]">
                  <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[#7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#">Privacy Policy</a>
                  <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[#7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#">Terms & Conditions</a>
                  <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[#7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#">Refund Policy</a>
                </div>
              </div>
              <div className="quick-links w-full flex flex-col items-start gap-[15px]">
                <h5 className="syne text-[16px] md:text-[18px] text-white font-semibold leading-[1em]">Social Medias</h5>
                <div className="links w-full flex flex-col items-start gap-[15px]">
                  <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[#7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#">Facebook</a>
                  <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[#7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#">Vimeo</a>
                  <a className="inter text-[12px] md:text-[13px] text-[#fff] hover:text-[#7F00FF] font-semibold hover:underline uppercase transition-colors duration-300" href="#">Tiktok</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom w-[95%] lg:w-full flex flex-wrap gap-[10px]">
          <a className="w-full md:w-[49%] lg:w-[49.5%] bg-transparent flex items-center justify-between border-[1px] border-solid border-transparent text-[12px] font-normal text-white rounded-[50px] uppercase leading-[1em] transition-all duration-400 hover:border-[rgba(255,255,255,0.3)]" href="#">
            <span className="flex items-center gap-[10px] pl-[20px] bg-[#ffffff12] h-full rounded-l-[50px]">
              <Twitter className="w-[25px] h-[25px]" />
              Twitter
            </span>
            <span className="flex items-center justify-center bg-[#ffffff12] w-[60px] h-[60px] rounded-r-[50px]">
              <ArrowUp className="w-[23px] h-[23px] transform rotate-90 transition-all duration-400 hover:rotate-45 hover:scale-90" />
            </span>
          </a>
          
          <a className="w-full md:w-[49%] lg:w-[49.5%] bg-transparent flex items-center justify-between border-[1px] border-solid border-transparent text-[12px] font-normal text-white rounded-[50px] uppercase leading-[1em] transition-all duration-400 hover:border-[rgba(255,255,255,0.3)]" href="#">
            <span className="flex items-center gap-[10px] pl-[20px] bg-[#ffffff12] h-full rounded-l-[50px]">
              <Linkedin className="w-[25px] h-[25px]" />
              Linkedin
            </span>
            <span className="flex items-center justify-center bg-[#ffffff12] w-[60px] h-[60px] rounded-r-[50px]">
              <ArrowUp className="w-[23px] h-[23px] transform rotate-90 transition-all duration-400 hover:rotate-45 hover:scale-90" />
            </span>
          </a>
          
          <a className="w-full md:w-[49%] lg:w-[49.5%] bg-transparent flex items-center justify-between border-[1px] border-solid border-transparent text-[12px] font-normal text-white rounded-[50px] uppercase leading-[1em] transition-all duration-400 hover:border-[rgba(255,255,255,0.3)]" href="#">
            <span className="flex items-center gap-[10px] pl-[20px] bg-[#ffffff12] h-full rounded-l-[50px]">
              <Youtube className="w-[25px] h-[25px]" />
              Youtube
            </span>
            <span className="flex items-center justify-center bg-[#ffffff12] w-[60px] h-[60px] rounded-r-[50px]">
              <ArrowUp className="w-[23px] h-[23px] transform rotate-90 transition-all duration-400 hover:rotate-45 hover:scale-90" />
            </span>
          </a>
          
          <a className="w-full md:w-[49%] lg:w-[49.5%] bg-transparent flex items-center justify-between border-[1px] border-solid border-transparent text-[12px] font-normal text-white rounded-[50px] uppercase leading-[1em] transition-all duration-400 hover:border-[rgba(255,255,255,0.3)]" href="#">
            <span className="flex items-center gap-[10px] pl-[20px] bg-[#ffffff12] h-full rounded-l-[50px]">
              <Instagram className="w-[25px] h-[25px]" />
              Instagram
            </span>
            <span className="flex items-center justify-center bg-[#ffffff12] w-[60px] h-[60px] rounded-r-[50px]">
              <ArrowUp className="w-[23px] h-[23px] transform rotate-90 transition-all duration-400 hover:rotate-45 hover:scale-90" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;