import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Twitter, GitCommit } from 'lucide-react';

const ContributorsSection: React.FC = () => {
  const containerRef = useRef(null);
  const [contribMap, setContribMap] = useState<Record<string, number>>({});
  const [stats, setStats] = useState<{
    publishedProjects: number;
    mentors: number;
    competitions: number;
    activeStudents: number;
  } | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);
  const apiBase = import.meta.env.VITE_API_URL || window.location.origin;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    setStatsLoading(true);
    setStatsError(null);
    fetch(`${apiBase}/api/v1/stats/landing`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => {
        if (data && data.data) {
          setStats(data.data);
        } else {
          setStatsError('Invalid response from stats API.');
        }
      })
      .catch(() => setStatsError('Failed to load stats.'))
      .finally(() => setStatsLoading(false));
  }, [apiBase]);

  useEffect(() => {
    const owner = 'Kaushik4141';
    const repo = 'InnovateHubCEC';
    const url = `https://api.github.com/repos/${owner}/${repo}/contributors?per_page=100`;
    
    fetch(url)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: any[]) => {
        if (!Array.isArray(data)) return;
        const map: Record<string, number> = {};
        data.forEach((c: any) => {
          if (c?.login) map[c.login.toLowerCase()] = c?.contributions ?? 0;
        });
        setContribMap(map);
      })
      .catch(() => {});
  }, []);

  const contributors = [
    {
      name: 'Kaushik H S',
      role: 'Backend Developer & Maintainer',
      bio: 'Leads the InnovateHubCEC projects backend, focusing on product vision, code quality, and community contributions.',
      github: 'Kaushik4141',
      url: 'https://github.com/Kaushik4141',
      linkedin: 'https://www.linkedin.com/in/kaushik-h-s/',
      avatar: 'https://github.com/Kaushik4141.png?size=120',
    },
    {
     name:'Chaithra S',
     role:'Frontend Developer',
     bio:'Leads the InnovateHubCEC projects frontend, focusing on product UI/UX, User Experience, and User Interface.',
     github:'Chaithra0206',
     url:'https://github.com/Chaithra0206',
     linkedin:'https://www.linkedin.com/in/chaithra-s-89809430a',
     avatar:'https://res.cloudinary.com/dtejzccrf/image/upload/v1756182744/mwl5trhd9uoqud2hveil.jpg',
    },
    {
        name:'Mohith J Karkera',
        role:'AI/ML Developer',
        bio:'Built the multi-site job scraper and the ATS scoring engine to improve matching across roles',
        github:'mohithjk',
        url:'https://github.com/mohithjk',
        linkedin:'https://www.linkedin.com/in/mohith-j-karkera-59b66836a/',
        avatar:'https://res.cloudinary.com/dtejzccrf/image/upload/v1755602131/mqqn0trqkiberx4zlatu.jpg  ',
    }
    
  ];

  return (
    <section ref={containerRef} className="min-h-screen bg-gradient-to-b from-[#090D11] via-[#0F172A] to-[#0F172A]">
      <div className="container mx-auto px-4 h-full">
        <div className="flex flex-col lg:flex-row h-full">
          {/* Left Sticky Title */}
          <div className="lg:w-1/3 lg:sticky lg:top-0 lg:h-screen flex items-center justify-center">
            <motion.h3 
              className="syne text-5xl font-bold text-white hidden lg:block bg-gradient-to-r from-purple-500 via-purple-400 to-pink-500 text-transparent bg-clip-text"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              Our Team
            </motion.h3>
          </div>

          {/* Right Scroll Section */}
          <div className="lg:w-2/3">
            {contributors.map((contributor, index) => {
              // Special handling for the last contributor
              const isLastItem = index === contributors.length - 1;
              
              // Adjust the progress points based on position
              const startPoint = index / contributors.length;
              const midPoint = (index + 0.5) / contributors.length;
              const endPoint = isLastItem 
                ? 1  // Last item stays visible until the very end
                : (index + 1.5) / contributors.length;

              const opacity = useTransform(
                scrollYProgress,
                [
                  Math.max(0, startPoint - 0.3),  // Start fade in earlier
                  startPoint,                      // Fully visible
                  isLastItem ? 0.85 : midPoint,    // Stay visible longer for last item
                  endPoint                         // End fade out
                ],
                [0, 1, 1, 0]
              );
              
              const y = useTransform(
                scrollYProgress,
                [
                  Math.max(0, startPoint - 0.3),
                  startPoint,
                  isLastItem ? 0.85 : midPoint,
                  endPoint
                ],
                [100, 0, 0, -100]
              );
              
              const scale = useTransform(
                scrollYProgress,
                [
                  Math.max(0, startPoint - 0.3),
                  startPoint,
                  isLastItem ? 0.85 : midPoint,
                  endPoint
                ],
                [0.8, 1, 1, 0.8]
              );

              return (
                <div className="min-h-screen flex items-center justify-center py-16">
                  <motion.div
                    key={contributor.name}
                    className="syne bg-gradient-to-br from-gray-900 to-[#0F172A] rounded-xl shadow-2xl p-12 flex flex-col items-center md:flex-row gap-12 max-w-4xl mx-auto border border-gray-800/50"
                    style={{ opacity, y, scale }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  >
                    <div className="flex-shrink-0">
                      <img
                        src={contributor.avatar}
                        alt={contributor.name}
                        className="w-48 h-48 rounded-full object-cover border-4 border-[#2d3748] shadow-lg"
                      />
                    </div>
                    <div className="flex-grow text-center md:text-left">
                      <h3 className="syne text-4xl font-bold text-white mb-4">{contributor.name}</h3>
                      <p className="syne text-gray-400 mb-8 text-xl">{contributor.role}</p>
                      <p className="syne text-gray-300 mb-8">{contributor.bio}</p>
                      {typeof contribMap[contributor.github.toLowerCase()] === 'number' && 
                        contribMap[contributor.github.toLowerCase()] > 0 && (
                          <div className="mb-6">
                            <span className="inline-flex items-center gap-2 text-sm text-gray-300 bg-gray-800/80 border border-gray-700 rounded-full px-3 py-1">
                              <GitCommit className="w-4 h-4 text-gray-400" />
                              {contribMap[contributor.github.toLowerCase()]} commits
                            </span>
                          </div>
                      )}
                      <div className="flex justify-center md:justify-start space-x-8">
                        <a
                          href={contributor.url}
                          className="syne text-gray-400 hover:text-purple-400 transition-colors duration-300 transform hover:scale-110 text-lg"
                        >
                         <Github className="w-full h-full text-purple-400" />
                        </a>
                        <a
                          href={contributor.linkedin}
                          className="syne text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110 text-lg"
                        >
                         <Linkedin className="w-full h-full text-blue-400" />
                        </a>
                        <a
                          href={`https://twitter.com/${contributor.github}`}
                          className="syne text-gray-400 hover:text-blue-300 transition-colors duration-300 transform hover:scale-110 text-lg"
                        >
                          <Twitter className="w-full h-full text-blue-300" /> 
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContributorsSection;
