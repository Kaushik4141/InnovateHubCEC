import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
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
  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.08,
    });

    function raf(time: number) {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href') || '');
        if (target) {
          lenis.scrollTo(target);
        }
      });
    });

    // Cleanup
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="mainlanding">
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
  );
}

export default MainLanding;
