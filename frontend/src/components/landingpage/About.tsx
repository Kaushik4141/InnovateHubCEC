import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const About: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<{
    publishedProjects: number;
    mentors: number;
    competitions: number;
    activeStudents: number;
  } | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);
  const apiBase = import.meta.env.VITE_API_URL || window.location.origin;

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

  const goToTeam = () => {
    navigate('/');
  };

  return (
    <div id="about" className="concept-parent w-full flex justify-center relative mt-[100px] mb-[75px] lg:pb-[100px]">
      <div className="concept w-[var(--box-width)] flex items-center lg:items-[unset] flex-col lg:flex-row z-50 gap-[25px] md:gap-0 lg:pb-[100px]">
        <div className="concept-heading h-full w-[95%] lg:w-[33%] flex flex-col md:flex-row lg:flex-col justify-between items-center md:items-start relative">
          <h2 className="syne text-[30px] font-semibold text-white leading-[1.2em] lg:sticky top-[50px] mb-7 lg:mb-[100px]">
            About<br/> InnovateHub
          </h2>

          <button
            
            className="syne hover-btn text-[14px] lg:text-[16px] font-bold leading-[1em] text-white rounded-[50px] py-[18px] px-[30px] lg:py-[17px] lg:px-[33px] cursor-pointer flex items-center gap-[8px] relative"
            onClick={() => window.location.href = '/team'}
          >
            <div className="red-circle w-[12px] h-[12px] bg-[#FF000D] rounded-full"></div>
            <span>Know our team</span>
          </button>
        </div>

        <div className="about-content w-[95%] lg:w-[67%] flex flex-col gap-[15px] lg:gap-[30px]">
          <h2 className="inter text-[30px] md:text-[36px] text-[#ffffff80] font-light leading-[1.2em] tracking-[-1.5px] md:tracking-[-3px]">
            InnovateHubCEC is a platform for{' '}
            <span className="text-white">CEC students to showcase projects, collaborate, and level up their skills.</span>{' '}
            From project demos to real-time chat and coding leaderboards, we empower students to create, connect, and compete{' '}
            <span className="text-white">all in one place.</span>
          </h2>
          <p className="inter text-[17px] text-[#fffc] font-light leading-[1.4em]">
            Our mission is clear: to transform ideas into impactful projects and meaningful learning experiences. We believe that every student’s idea is an opportunity to create something extraordinary. Whether it’s a project showcase, a real-time collaboration, or a coding challenge, we approach each endeavor with creativity, enthusiasm, and a commitment to helping students excel.
          </p>

          <div className="counts w-full flex items-center justify-center lg:justify-[unset] flex-wrap mt-[0px] lg:mt-[40px]">
            <div className="count-box w-[100%] md:w-[40%] flex items-center justify-center relative">
              <h2 className="syne text-[90px] font-bold count-number">
                {statsLoading ? '...' : stats ? `${stats.activeStudents}+` : '0+'}
              </h2>
              <p className="syne w-full text-[17px] font-bold text-white uppercase text-center absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
                Active Users
              </p>
            </div>

            <div className="count-box w-[100%] md:w-[40%] flex items-center justify-center relative">
              <h2 className="syne text-[90px] font-bold count-number">
                {statsLoading ? '...' : stats ? `${stats.publishedProjects}+` : '0+'}
              </h2>
              <p className="syne w-full text-[17px] font-bold text-white uppercase text-center absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
                Project Showcased 
              </p>
            </div>

            <div className="count-box w-[100%] md:w-[40%] flex items-center justify-center relative">
              <h2 className="syne text-[90px] font-bold count-number">
                {statsLoading ? '...' : stats ? `${stats.mentors}+` : '0+'}
              </h2>
              <p className="syne w-full text-[17px] font-bold text-white uppercase text-center absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
                Mentors Available
              </p>
            </div>

            <div className="count-box w-[100%] md:w-[40%] flex items-center justify-center relative">
              <h2 className="syne text-[90px] font-bold count-number">
                {statsLoading ? '...' : stats ? `${stats.competitions}+` : '0+'}
              </h2>
              <p className="syne w-full text-[17px] font-bold text-white uppercase text-center absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
               Competitions Held
              </p>
            </div>
          </div>
          {statsError && (
            <div className="mt-4 text-center text-red-400 bg-red-500/10 rounded-lg p-2 border border-red-500/20">
              {statsError}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default About;