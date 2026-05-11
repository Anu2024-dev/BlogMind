// import React, { useRef } from 'react';
// import { assets } from '../assets/assets';
// import { useAppContext } from '../context/AppContext';

// const Header = () => {
//    const { setInput, input } = useAppContext();
//    const inputRef = useRef();
//    const onSubmitHandler = async (e) => {
//       e.preventDefault();
//       setInput(inputRef.current.value)
//    }
//    const onClear = () => {
//       setInput('')
//       inputRef.current.value = ''
//    }
//    return (
//       <div className='mx-8 sm:mx-16 xl:mx-24 relative'>
//          <div className='text-center mt-20 mb-8'>
//             <div className='inline-flex items-center justify-center gap-4 px-6 py-1.5 mb-4 border border-primary/40 bg-primary/10 rounded-full text-wm text-primary'>
//                <p>New: AI feature integrated</p>
//                <img src={assets.star_icon} className='w-2.5' alt="" />
//             </div>
//             <h1 className='text-3xl sm:text-6xl font-semibold sm:leading-16 text-gray-700'>Your own
//                <span className='text-primary'>blogging </span><br /> platform.</h1>
//             <p className='my-6 sm:my-8 max-w-2xl m-auto max-sm:leading-xs text-gray-700'>This is your space to think out loud, to share what matters, and to write without filters.Whether it's one word or a thousand, your story starts right here.</p>
//             <form onSubmit={onSubmitHandler} className='flex justify-between max-w-lg max-sm:scale-75 mx-auto border border-gray-300 bg-white rounded overflow-hidden'>
//                <input ref={inputRef} type="text" placeholder="search for blogs" required className='w-full pl-4 outline-none' />
//                <button type="submit" className='bg-primary text-white px-8 py-2 m-1.5 rounded hover:scale-105 transition-all cursor-pointer'>Search</button>
//             </form>
//          </div>
//          <div className='text-center'>
//             {
//                input && <button onClick={onClear} className='border font-light text-xs py-1 px-3 rounded-sm shadow-custom-sm cursor-pointer'>Clear Search</button>}
//          </div>
//          <img src={assets.gradientBackground} alt="" className='absolute -top-50 -z-1 opacity-60' />
//       </div>
//    );
// }

// export default Header;
import React, { useRef, useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const Header = () => {

   const { setInput, input } = useAppContext();
   const inputRef = useRef();

   /* Typing Animation */
   const texts = [
      'Write your next story...',
      'Search trending blogs...',
      'Discover AI content...',
      'Share your ideas...',
   ];

   const [textIndex, setTextIndex] = useState(0);
   const [typedText, setTypedText] = useState('');
   const [isDeleting, setIsDeleting] = useState(false);

   useEffect(() => {

      const currentText = texts[textIndex];

      const typingSpeed = isDeleting ? 45 : 90;

      const timeout = setTimeout(() => {

         setTypedText((prev) =>
            isDeleting
               ? currentText.substring(0, prev.length - 1)
               : currentText.substring(0, prev.length + 1)
         );

         if (!isDeleting && typedText === currentText) {

            setTimeout(() => setIsDeleting(true), 1200);

         } else if (isDeleting && typedText === '') {

            setIsDeleting(false);
            setTextIndex((prev) => (prev + 1) % texts.length);

         }

      }, typingSpeed);

      return () => clearTimeout(timeout);

   }, [typedText, isDeleting, textIndex]);

   const onSubmitHandler = async (e) => {
      e.preventDefault();
      setInput(inputRef.current.value)
   }

   const onClear = () => {
      setInput('')
      inputRef.current.value = ''
   }

   return (

      <div className='relative overflow-hidden px-4 sm:px-8 md:px-14 xl:px-24 py-10 sm:py-16'>

         {/* Premium Background */}
         <div className='absolute inset-0 -z-30 bg-gradient-to-b from-white via-[#f7f8ff] to-white'></div>

         {/* Glow Effects */}
         <div className='absolute top-[-120px] left-1/2 -translate-x-1/2 w-[350px] sm:w-[700px] h-[350px] sm:h-[700px] bg-primary/15 rounded-full blur-3xl -z-20 animate-pulse'></div>

         <div className='absolute top-40 -left-32 w-72 h-72 bg-pink-400/10 rounded-full blur-3xl -z-20'></div>

         <div className='absolute bottom-0 -right-32 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl -z-20'></div>

         {/* Grid Background */}
         <div
            className='absolute inset-0 -z-10 opacity-[0.03]'
            style={{
               backgroundImage:
                  'linear-gradient(#000 1px, transparent 1px), linear-gradient(to right, #000 1px, transparent 1px)',
               backgroundSize: '60px 60px'
            }}
         ></div>

         <div className='text-center relative z-10'>

            {/* AI Badge */}
            <div className='inline-flex items-center justify-center gap-3 px-5 sm:px-6 py-2 mb-6 border border-primary/20 bg-white/70 backdrop-blur-xl rounded-full text-xs sm:text-sm text-primary shadow-lg hover:scale-105 transition-all duration-300'>

               <span className='w-2 h-2 rounded-full bg-primary animate-ping'></span>

               <p className='font-medium tracking-wide'>
                  New: AI feature integrated
               </p>

               <img
                  src={assets.star_icon}
                  className='w-3 animate-spin'
                  style={{ animationDuration: '5s' }}
                  alt=""
               />
            </div>

            {/* PREMIUM HEADING */}
            <div className='group cursor-default'>

               <h1 className='text-4xl sm:text-6xl lg:text-7xl font-black leading-tight text-gray-800 tracking-tight'>

                  {/* First Line */}
                  <div className='overflow-hidden'>

                     <span className='inline-block transition-all duration-700 group-hover:-translate-y-2 group-hover:tracking-wide'>

                        Your own

                     </span>

                  </div>

                  {/* Blogging */}
                  <div className='overflow-hidden mt-1'>

                     <span className='relative inline-block text-primary transition-all duration-700 group-hover:scale-110 group-hover:rotate-1'>

                        blogging

                        {/* Animated Glow */}
                        <span className='absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-0 group-hover:scale-150 transition-all duration-700 -z-10'></span>

                        {/* Gradient Shine */}
                        <span className='absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-all duration-1000'></span>

                     </span>

                  </div>

                  {/* Platform */}
                  <div className='overflow-hidden mt-1'>

                     <span className='inline-block transition-all duration-700 group-hover:translate-y-1 group-hover:tracking-[6px]'>

                        platform.

                     </span>

                  </div>

               </h1>

            </div>

            {/* Typing Animation */}
            <div className='h-12 flex justify-center items-center mt-6'>

               <p className='text-sm sm:text-xl font-semibold relative'>

                  <span className='bg-gradient-to-r from-primary via-pink-500 to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-[shine_4s_linear_infinite]'>

                     {typedText}

                  </span>

                  <span className='text-primary ml-1 animate-pulse'>
                     |
                  </span>

               </p>

            </div>

            {/* PREMIUM PARAGRAPH */}
            <div className='group max-w-3xl mx-auto'>

               <p className='mt-4 sm:mt-6 mb-8 text-sm sm:text-lg leading-7 sm:leading-9 text-gray-600 px-2 transition-all duration-500 group-hover:text-gray-800'>

                  <span className='inline-block transition-all duration-300 hover:text-black hover:-translate-y-1'>
                     This is your space to think out loud,
                  </span>

                  <span className='text-primary font-semibold inline-block ml-1 transition-all duration-300 hover:scale-105'>
                     to share what matters,
                  </span>

                  <span className='inline-block ml-1 transition-all duration-300 hover:text-black hover:-translate-y-1'>
                     and to write without filters.
                  </span>

                  <br className='hidden sm:block' />

                  <span className='inline-block mt-3 transition-all duration-300 hover:tracking-wide hover:text-black'>
                     Whether it's one word or a thousand,
                  </span>

                  <span className='font-bold text-gray-800 inline-block ml-1 transition-all duration-300 hover:text-primary hover:scale-105'>
                     your story starts right here.
                  </span>

               </p>

            </div>

            {/* Search Box */}
            <form
               onSubmit={onSubmitHandler}
               className='flex items-center justify-between max-w-xs sm:max-w-xl mx-auto bg-white/80 backdrop-blur-2xl border border-white shadow-[0_10px_50px_rgba(0,0,0,0.08)] rounded-full overflow-hidden hover:shadow-[0_15px_60px_rgba(99,102,241,0.18)] transition-all duration-500 hover:-translate-y-1'
            >

               <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search for blogs"
                  required
                  className='w-full bg-transparent px-5 sm:px-7 py-3.5 text-sm sm:text-base outline-none text-gray-700 placeholder:text-gray-400'
               />

               <button
                  type="submit"
                  className='relative overflow-hidden bg-primary text-white text-sm sm:text-base px-6 sm:px-9 py-3 m-1 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 group'
               >

                  <span className='absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:left-[120%] transition-all duration-1000'></span>

                  <span className='relative z-10 font-medium'>
                     Search
                  </span>

               </button>

            </form>

            {/* Clear */}
            <div className='mt-6 min-h-[40px]'>

               {
                  input && (
                     <button
                        onClick={onClear}
                        className='border border-gray-200 bg-white/80 backdrop-blur-md text-gray-600 text-xs py-2 px-5 rounded-full shadow-sm cursor-pointer transition-all duration-300 hover:bg-primary hover:text-white hover:border-primary hover:scale-105'
                     >
                        Clear Search
                     </button>
                  )
               }

            </div>

         </div>

      </div>
   );
}

export default Header;