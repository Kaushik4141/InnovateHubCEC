import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useNavigate } from 'react-router-dom';
import Navigation from './Navigation';
import Hero from './Hero';
import Showreel from './Showreel';
import BrandPartners from './BrandPartners';
import Portfolio from './Portfolio';
import ConceptCards from './ConceptCards';
import ProsBento from './ProsBento';
import About from './About';
import Contributors from './contributors';
// import Testimonials from './Testimonials';
import FAQ from './FAQ';
//import Blogs from './Blogs';
import TextImageMarquee from './TextImageMarquee';
import Footer from './Footer';
import ScrollButton from './ScrollButton';
import './styles/main.css';

gsap.registerPlugin(ScrollTrigger);

function MainLanding() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [minLoadingElapsed, setMinLoadingElapsed] = useState(false);
  const apiBase = 'https://innovatehubcec.onrender.com';

  // All useEffect hooks at the top level
  useEffect(() => {
    // Check logged-in status
    fetch(`${apiBase}/api/v1/users/current-user`, { 
      credentials: 'include',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    })
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(data => setIsLoggedIn(!!data?.data))
      .catch(() => setIsLoggedIn(false));

    // Minimum loading time (4.4s)
    const timer = setTimeout(() => setMinLoadingElapsed(true), 4400);
    return () => clearTimeout(timer);
  }, []);

  // Redirect effect
  useEffect(() => {
    if (isLoggedIn && minLoadingElapsed) {
      navigate('/dashboard');
    }
  }, [isLoggedIn, minLoadingElapsed, navigate]);

  // Smooth scrolling effect
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      lerp: 0.08,
    });

    function raf(time: number) {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor: Element) => {
      anchor.addEventListener('click', (e: Event) => {
        e.preventDefault();
        const href = (anchor as HTMLAnchorElement).getAttribute('href') || '';
        const target = document.querySelector(href) as HTMLElement;
        if (target) {
          lenis.scrollTo(target);
        }
      });
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  // When logged in, navigate() will redirect; render nothing
  if (isLoggedIn) {
    return null;
  }

  return (
    <>
      {/* Loading overlay */}
      {(isLoggedIn === null || !minLoadingElapsed) && (
        <div className="fixed inset-0 z-50 bg-gray-900 flex items-center justify-center p-6">
          <img
            src="loa.gif"
            alt="Loading..."
            className="w-full max-w-[650px] h-auto rounded-xl object-cover shadow-lg"
          />
        </div>
      )}

      {/* Main content - always rendered but initially hidden */}
      <div 
        className="mainlanding"
        style={{
          visibility: isLoggedIn === null || !minLoadingElapsed ? 'hidden' : 'visible',
          opacity: isLoggedIn === null || !minLoadingElapsed ? 0 : 1,
          transition: 'opacity 0.5s ease-in-out'
        }}
      >
        <Navigation />
        <Hero />
        <Showreel />
        <BrandPartners />
        <Portfolio />
        <ConceptCards />
        <ProsBento />
        <About />
        <Contributors />
        {/* <Testimonials /> */}
        <FAQ />
        {/*<Blogs />*/}
        <TextImageMarquee />
        <Footer />
        <ScrollButton />
      </div>
    </>
  );
}

export default MainLanding;
