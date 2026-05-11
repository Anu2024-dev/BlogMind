
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// const BlogCard = ({ blog }) => {
//   const { title, description, category, image, _id } = blog;
//   const navigate = useNavigate();
//   return (
//     <div onClick={() => navigate(`/blog/${_id}`)} className='w-full rounded-lg overflow-hidden shadow hover:scale-102 hover:shadow-primary/25 duration-300 cursor-pointer'>
//       <img src={image} alt=" " className='aspect-video' />
//       <span className='ml-5 mt-4 px-3 py-1 inline-block bg-primary/20 rounded-full text-primary text-xs '>{category}</span>
//       <div className='p-5'>
//         <h5 className='mb-2 font-medium text-gray-900'>{title}</h5>
//         <p className='mb-3 text-xs text-gray-600' dangerouslySetInnerHTML={{ "__html": description.slice(0, 80) }}></p>
//       </div>
//     </div>
//   );
// }

// export default BlogCard;
import React from 'react';
import { useNavigate } from 'react-router-dom';

const BlogCard = ({ blog }) => {

  const { title, description, category, image, _id } = blog;
  const navigate = useNavigate();

  return (

    <div
      onClick={() => navigate(`/blog/${_id}`)}
      className='group relative flex flex-col h-full w-full rounded-[28px] overflow-hidden bg-white/80 backdrop-blur-xl border border-white/40 shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_60px_rgba(99,102,241,0.18)] transition-all duration-500 hover:-translate-y-3 cursor-pointer'
    >

      {/* Animated Glow Background */}
      <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 bg-gradient-to-br from-primary/10 via-transparent to-pink-500/10'></div>

      {/* Top Light */}
      <div className='absolute -top-24 left-1/2 -translate-x-1/2 w-52 h-52 bg-primary/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700'></div>

      {/* Image Section */}
      <div className='relative overflow-hidden'>

        <img
          src={image}
          alt=""
          className='aspect-video w-full object-cover transition-all duration-700 group-hover:scale-110'
        />

        {/* Overlay */}
        <div className='absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-transparent opacity-70'></div>

        {/* Shine Effect */}
        <div className='absolute top-0 left-[-120%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:left-[150%] transition-all duration-1000'></div>

      </div>

      {/* Content */}
      <div className='flex flex-col flex-1 p-5 sm:p-6 relative z-10'>

        {/* Category */}
        <div>

          <span className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/10 text-primary text-xs font-semibold tracking-wide transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-105'>

            <span className='w-1.5 h-1.5 rounded-full bg-primary group-hover:bg-white transition-all duration-300'></span>

            {category}

          </span>

        </div>

        {/* Title */}
        <h5 className='mt-5 text-lg sm:text-xl font-bold text-gray-800 leading-snug transition-all duration-300 group-hover:text-primary group-hover:translate-x-1 line-clamp-2 min-h-[56px]'>

          {title}

        </h5>

        {/* Description */}
        <div className='mt-3 flex-1'>

          <p
            className='text-sm sm:text-[15px] leading-6 text-gray-500 transition-all duration-300 group-hover:text-gray-700 line-clamp-3 min-h-[72px]'
            dangerouslySetInnerHTML={{ "__html": description.slice(0, 120) }}
          ></p>

        </div>

        {/* Bottom Row */}
        <div className='flex items-center justify-between pt-6 mt-auto'>

          <span className='text-xs sm:text-sm text-gray-400 font-medium tracking-wide group-hover:text-primary transition-all duration-300'>

            Read More

          </span>

          {/* Premium Arrow Button */}
          <div className='relative flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 border border-gray-200 overflow-hidden transition-all duration-500 group-hover:bg-primary group-hover:border-primary group-hover:rotate-45 group-hover:scale-110'>

            {/* Glow */}
            <div className='absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/20 blur-xl transition-all duration-500'></div>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className='w-4 h-4 text-gray-700 group-hover:text-white transition-all duration-300 relative z-10'
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 6.75L6.75 17.25M8.25 6.75h9v9"
              />
            </svg>

          </div>

        </div>

      </div>

      {/* Animated Bottom Border */}
      <div className='absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-primary via-pink-500 to-primary group-hover:w-full transition-all duration-700'></div>

    </div>

  );
}

export default BlogCard;