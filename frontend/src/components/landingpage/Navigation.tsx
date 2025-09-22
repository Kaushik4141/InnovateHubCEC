import React, { useState } from 'react';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className={`w-[var(--full-width)] flex items-center justify-center fixed top-[30px] z-[9999] ${isOpen ? 'active' : ''}`}>
      <header className="w-[85%] lg:w-[950px] rounded-[44px] py-[6px] pl-[20px] pr-[7px] bg-[#0d0d0d33] transition-all duration-300 ease-in-out overflow-hidden">
        <div className="header-top flex items-center justify-between">
          <div className="logo">
            <div className="flex items-center gap-2 text-white">
              <img 
                src="/logo1.png" 
                alt="InnovateHubCec Logo" 
                className="w-8 h-8 object-contain"
              />
              <span className="syne text-xl font-bold">InnovateHubCec</span>
            </div>
          </div>
          <div className="links flex items-center gap-[10px]">
            <ul className="hidden lg:flex items-center nav-menu">
              <li className="px-[16px] py-[14px] rounded-[50px]">
                <a className="syne flex text-[16px] font-semibold leading-[1em] text-[#ffffffcc]" href="/team">Our team</a>
              </li>
              <li className="px-[16px] py-[14px] rounded-[50px]">
                <a className="syne flex text-[16px] font-semibold leading-[1em] text-[#ffffffcc]" href="/Login">Login</a>
              </li>
            </ul>
            <button className="syne text-[#0d0d0d] bg-white text-[16px] leading-[1em] font-bold px-[33px] py-[17px] items-center gap-[7px] rounded-[50px] cursor-pointer hidden lg:flex" onClick={() => window.location.href = '/register'}>
              <div className="red-circle w-[12px] h-[12px] bg-[#FF000D] rounded-full"></div>
              <span>Sign Up</span>
            </button>
            <div 
              className={`hamburger lg:hidden ${isOpen ? 'active' : ''}`}
              onClick={toggleMenu}
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </div>
          </div>
        </div>
        
        <div className={`mobile-menu flex flex-col items-center w-full gap-4 max-h-0 opacity-0 ${isOpen ? 'active' : ''}`}>
          <ul className="flex flex-col items-center w-full gap-2">
            <li className="px-[16px] py-[14px] rounded-[50px] w-full text-center">
              <a className="syne flex justify-center text-[16px] font-semibold leading-[1em] text-[#ffffffcc]" href="/team" onClick={closeMenu}>Our Team</a>
            </li>
            <li className="px-[16px] py-[14px] rounded-[50px] w-full text-center">
              <a className="syne flex justify-center text-[16px] font-semibold leading-[1em] text-[#ffffffcc]" href="/Login" onClick={closeMenu}>Login</a>
            </li>
            
          </ul>
          <button className="syne text-[#0d0d0d] bg-Purple text-[16px] leading-[1em] font-bold px-[33px] py-[17px] rounded-[50px] cursor-pointer" onClick={() => { closeMenu(); window.location.href = '/register'; }}>
            Sign Up
          </button>
        </div>
      </header>
    </nav>
  );
};

export default Navigation;