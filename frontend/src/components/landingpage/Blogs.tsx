import React from 'react';

interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  category: string;
  imageUrl: string;
}

const Blogs: React.FC = () => {
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "StoryStream's Video Production Career Opportunities and Upcoming Event",
      author: "Michael Carter",
      date: "Aug 29, 2023",
      category: "News",
      imageUrl: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=343"
    },
    {
      id: 2,
      title: "Mastering the Art of Storytelling: The Power of Narrative in Video Production",
      author: "Michael Carter",
      date: "Oct 17, 2023",
      category: "Tips & Tricks",
      imageUrl: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400&h=343"
    },
    {
      id: 3,
      title: "Lights, Camera, Action! Behind the Scenes of a Video Production",
      author: "John Davis",
      date: "Oct 16, 2023",
      category: "Stories",
      imageUrl: "https://images.pexels.com/photos/2240763/pexels-photo-2240763.jpeg?auto=compress&cs=tinysrgb&w=400&h=343"
    }
  ];

  return (
    <div id="blogs" className="blogs w-full py-[100px] flex flex-col items-center gap-[50px] lg:gap-[80px] bg-contain bg-center bg-no-repeat"
         style={{
           backgroundImage: 'url()'
         }}>
      <div className="blogs-head flex flex-col items-center gap-[28px]">
        <h2 className="syne text-[25px] lg:text-[30px] font-semibold leading-[1em] text-white text-center">
          Dive into our blogs
        </h2>
        <button className="syne hover-btn text-[14px] lg:text-[16px] font-bold leading-[1em] text-white rounded-[50px] py-[18px] px-[30px] lg:py-[17px] lg:px-[33px] cursor-pointer flex items-center gap-[8px] relative">
          <div className="red-circle w-[12px] h-[12px] bg-[#FF000D] rounded-full"></div>
          <span>Read All Blogs</span>
        </button>
      </div>

      <div className="blogs-cards-container w-[95%] lg:w-[var(--box-width)] flex flex-col lg:flex-row items-center justify-between gap-[25px] lg:gap-0">
        {blogPosts.map((post) => (
          <div key={post.id} className="blog-card w-full lg:w-[31.5%] transition-all duration-500 transform-gpu hover:translate-y-[-13px]">
            <div className="blog-img w-full h-[343px] overflow-hidden relative">
              <img 
                className="w-full h-full object-cover rounded-[20px] transition-all duration-400 hover:filter hover:grayscale hover:object-[50%_10%]" 
                src={post.imageUrl} 
                alt={post.title}
              />
              <a 
                className="syne w-[120px] h-[120px] flex items-center justify-center text-center rounded-full text-[15px] text-white font-semibold leading-[1em] uppercase absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.16)] border border-[rgba(255,255,255,0.3)] backdrop-blur-sm opacity-0 transition-all duration-600 hover:opacity-100" 
                href="#"
              >
                Read Blog
              </a>
            </div>
            <div className="blog-content w-full p-[8px] pt-[13px] flex flex-col items-start gap-[12px]">
              <span className="inter text-[12px] text-[#ff7a3b] font-light leading-[1em] uppercase">
                {post.category}
              </span>
              <h3 className="syne text-[18px] font-medium text-white leading-[1.3em]">
                {post.title}
              </h3>
              <div className="blog-date w-full flex items-center gap-[13px]">
                <span className="inter text-[15px] text-[#ffffff80] font-light leading-[1em] capitalize">
                  {post.author}
                </span>
                <div className="blog-circle w-[4px] h-[4px] bg-[#ffffff80] rounded-full"></div>
                <span className="inter text-[15px] text-[#ffffff80] font-light leading-[1em]">
                  {post.date}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;