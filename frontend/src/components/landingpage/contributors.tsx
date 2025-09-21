import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ContributorsSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Sample contributor data
  const contributors = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "Frontend Developer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "UI/UX Designer",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    {
      id: 3,
      name: "Michael Chen",
      role: "Backend Engineer",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
   
  ];

  return (
    <section className="min-h-screen py-12 bg-[#121b29]" ref={containerRef}>
      <div className="container mx-auto px-4">
        {/* Mobile title */}
        <motion.h3 
          className="text-3xl font-bold text-white text-center mb-8 lg:hidden"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Our Contributors
        </motion.h3>
        
        <div className="flex flex-col lg:flex-row">
          {/* Sticky title for desktop */}
          <div className="lg:w-1/3 lg:sticky lg:top-24 lg:self-start h-0 lg:h-screen flex items-center justify-center lg:py-12">
            <motion.h3 
              className="text-4xl font-bold text-white hidden lg:block"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              Our Contributors
            </motion.h3>
          </div>
          
          {/* Contributors list */}
          <div className="lg:w-2/3 space-y-16 lg:space-y-32">
            {contributors.map((contributor, index) => {
              const opacity = useTransform(
                scrollYProgress,
                [index / contributors.length, (index + 0.5) / contributors.length, (index + 1) / contributors.length],
                [0, 1, 0]
              );
              
              const y = useTransform(
                scrollYProgress,
                [index / contributors.length, (index + 0.5) / contributors.length, (index + 1) / contributors.length],
                [100, 0, -100]
              );
              
              const scale = useTransform(
                scrollYProgress,
                [index / contributors.length, (index + 0.5) / contributors.length, (index + 1) / contributors.length],
                [0.8, 1, 0.8]
              );
              
              return (
                <motion.div
                  key={contributor.id}
                  className="bg-[#1a2536] rounded-xl shadow-2xl p-8 flex flex-col items-center md:flex-row md:items-start gap-8 mx-auto max-w-3xl"
                  style={{ opacity, y, scale }}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.02,
                    transition: { duration: 0.3 } 
                  }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                >
                  <div className="flex-shrink-0">
                    <img
                      src={contributor.avatar}
                      alt={contributor.name}
                      className="w-32 h-32 rounded-full object-cover border-4 border-[#2d3748] shadow-lg"
                    />
                  </div>
                  
                  <div className="flex-grow text-center md:text-left">
                    <h3 className="text-2xl font-bold text-white mb-2">{contributor.name}</h3>
                    <p className="text-gray-400 mb-6 text-lg">{contributor.role}</p>
                    
                    <div className="flex justify-center md:justify-start space-x-6">
                      <a
                        href={contributor.github}
                        className="text-gray-400 hover:text-purple-400 transition-colors duration-300 transform hover:scale-110"
                        aria-label="GitHub"
                      >
                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                      </a>
                      <a
                        href={contributor.linkedin}
                        className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110"
                        aria-label="LinkedIn"
                      >
                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                      </a>
                      <a
                        href={contributor.twitter}
                        className="text-gray-400 hover:text-blue-300 transition-colors duration-300 transform hover:scale-110"
                        aria-label="Twitter"
                      >
                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContributorsSection;