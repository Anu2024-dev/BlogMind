// import React from 'react';
// import { assets } from '../assets/assets'
// import { useNavigate } from 'react-router-dom';
// import { useAppContext } from '../context/AppContext';
// const Navbar = () => {
//   const { navigate, token } = useAppContext()
//   return (
//     <div className='flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32'>
//       <img onClick={() => navigate('/')} src={assets.logo} alt='logo' className='w-32 sm:w-44 cursor-pointer' />
//       <button onClick={() => navigate('/admin')} className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-primary text-white px-10 py-2.5'>{token ? 'Dashboard' : 'Login'}
//         <img src={assets.arrow} className='w-3' alt="arrow" />
//       </button>
//     </div>
//   );
// }

// export default Navbar;
import React from 'react';
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext';

const Navbar = () => {

  const { navigate, token } = useAppContext()

  return (
    <div className='flex justify-between items-center py-4 mx-4 sm:mx-8 md:mx-14 xl:mx-24'>

      {/* Logo */}
      <div className='relative group'>
        <img
          onClick={() => navigate('/')}
          src={assets.logo}
          alt='logo'
          className='w-28 sm:w-36 md:w-40 cursor-pointer transition-all duration-500 group-hover:scale-105'
        />

        {/* Soft Glow */}
        <div className='absolute inset-0 opacity-0 group-hover:opacity-100 blur-xl bg-primary/20 transition-all duration-500'></div>
      </div>

      {/* Button */}
      <button
        onClick={() => navigate('/admin')}
        className='relative overflow-hidden flex items-center gap-2 rounded-full text-xs sm:text-sm cursor-pointer bg-primary text-white px-5 sm:px-7 md:px-9 py-2 sm:py-2.5 transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 group'
      >

        {/* Shine Effect */}
        <span className='absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:left-[120%] transition-all duration-700'></span>

        <span className='relative z-10 font-medium'>
          {token ? 'Dashboard' : 'Login'}
        </span>

        <img
          src={assets.arrow}
          className='w-2.5 sm:w-3 relative z-10 transition-transform duration-300 group-hover:translate-x-1'
          alt="arrow"
        />
      </button>

    </div>
  );
}

export default Navbar;