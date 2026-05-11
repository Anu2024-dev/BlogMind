// import React from 'react';

// const Newsletter = () => {
//   return (
//     <div className="flex flex-col items-center justify-center text-center space-y-2 my-32">
//           <h1 className='md:text-4xl text-2xl font-semibold'>Never Miss a Blog</h1>
//           <p className="md:text-lg text-gray-500/70 pb-8">Subscribe to get the latest blog, new tech, and exclusive news.</p>
//           <form className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12">
//               <input className="border border-gray-300 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-500"type="text" placeholder='Enter your email id' required />

//               <button type="submit" className='md:px-12 px-8 h-full text-white bg-peimary/80 bg-primary transition-all cursor-pointer rounded-md rounded-1-none'>Subscribe</button>
//           </form>
//     </div>
//   );
// }

// export default Newsletter;

import React from 'react';

const Newsletter = () => {

  return (

    <div className='relative overflow-hidden my-24 sm:my-32 px-4'>

      {/* Premium Background */}
      <div className='absolute inset-0 -z-20 bg-gradient-to-b from-white via-[#f8f9ff] to-white'></div>

      {/* Glow Effects */}
      <div className='absolute top-[-120px] left-1/2 -translate-x-1/2 w-[450px] sm:w-[700px] h-[450px] sm:h-[700px] bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse'></div>

      <div className='absolute bottom-0 left-[-100px] w-60 h-60 bg-pink-400/10 rounded-full blur-3xl -z-10'></div>

      <div className='absolute top-10 right-[-100px] w-60 h-60 bg-blue-400/10 rounded-full blur-3xl -z-10'></div>

      {/* Grid */}
      <div
        className='absolute inset-0 opacity-[0.03] -z-10'
        style={{
          backgroundImage:
            'linear-gradient(#000 1px, transparent 1px), linear-gradient(to right, #000 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      ></div>

      {/* Main Card */}
      <div className='relative max-w-4xl mx-auto bg-white/70 backdrop-blur-2xl border border-white/40 rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] px-5 sm:px-10 py-12 sm:py-16 text-center overflow-hidden hover:shadow-[0_25px_80px_rgba(99,102,241,0.15)] transition-all duration-700'>

        {/* Floating Glow */}
        <div className='absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary/10 blur-3xl rounded-full opacity-70'></div>

        {/* Small Badge */}
        <div className='inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/10 border border-primary/10 text-primary text-xs sm:text-sm font-medium mb-6 shadow-sm hover:scale-105 transition-all duration-300'>

          <span className='w-2 h-2 rounded-full bg-primary animate-ping'></span>

          Weekly Newsletter

        </div>

        {/* Heading */}
        <div className='group cursor-default'>

          <h1 className='text-3xl sm:text-5xl font-black text-gray-800 leading-tight tracking-tight'>

            <span className='inline-block transition-all duration-500 group-hover:-translate-y-1'>

              Never Miss a

            </span>

            <span className='relative inline-block text-primary ml-3 transition-all duration-700 group-hover:scale-105 group-hover:rotate-1'>

              Blog

              {/* Glow */}
              <span className='absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-0 group-hover:scale-150 transition-all duration-700 -z-10'></span>

            </span>

          </h1>

        </div>

        {/* Description */}
        <p className='mt-5 text-sm sm:text-lg text-gray-500 leading-7 max-w-2xl mx-auto'>

          Subscribe to get the latest blogs,
          <span className='text-primary font-semibold'>
            {' '}new tech insights,
          </span>
          {' '}and exclusive news delivered directly to your inbox.

        </p>

        {/* Form */}
        <form className='group mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 max-w-2xl mx-auto bg-white/80 backdrop-blur-xl border border-white/40 rounded-2xl sm:rounded-full overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(99,102,241,0.12)] transition-all duration-500'>

          {/* Input */}
          <input
            className='w-full h-14 bg-transparent px-5 sm:px-7 text-gray-700 outline-none text-sm sm:text-base placeholder:text-gray-400'
            type="email"
            placeholder='Enter your email id'
            required
          />

          {/* Button */}
          <button
            type="submit"
            className='relative overflow-hidden w-full sm:w-auto h-14 px-8 sm:px-12 text-white bg-primary rounded-2xl sm:rounded-full sm:m-1.5 font-medium transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer group/button'
          >

            {/* Shine */}
            <span className='absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover/button:left-[120%] transition-all duration-1000'></span>

            <span className='relative z-10'>
              Subscribe
            </span>

          </button>

        </form>

        {/* Bottom Text */}
        <p className='mt-5 text-xs sm:text-sm text-gray-400'>

          No spam. Unsubscribe anytime.

        </p>

      </div>

    </div>

  );
}

export default Newsletter;