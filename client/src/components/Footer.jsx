// import React from 'react';
// import { assets, footer_data } from '../assets/assets';

// const Footer = () => {
//   return (
//     <div className='px-6 md:px-16 lg-px-24 xl:px-32 bg-primary/3'>
//           <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
//               <div>
//                   <img src={assets.logo} alt="logo" className="w-32 sm:w-44" />
//                   <p className="max-w-[410px] mt-6">Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro nesciunt facere ipsam? Cupiditate, animi placeat suscipit laborum, quos quibusdam veniam iusto obcaecati quas, eaque sapiente nisi. Sit suscipit veniam expedita!</p>
//               </div>
//               <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5 ">
//                   {footer_data.map((section,index) => (
//                       <div key={index}>
//                           <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">{section.title}</h3>
//                           <ul className='text-sm spcae-y-1'>
//                               {section.links.map((link,i) => (
//                                   <li key={i}>
//                                       <a href="#" className='hover:underline transition'>{link}</a>
//                                   </li>
//                               ))}
//                           </ul>
//                       </div>
//                   ))}
//               </div>
//           </div>
//           <p className='py-4 text-center text-sm md:text-base text-gray-500/80'>Copyright 2025 © QuickBlog GreatStack - All Right Reserved.</p>
//     </div>
//   );
// }

// export default Footer;
import React, { useEffect, useState } from 'react';
import { assets, footer_data } from '../assets/assets';

const Footer = () => {

    /* Live Typing Animation */
    const texts = [
        'Create modern blogs...',
        'Powered by AI creativity...',
        'Write stories that inspire...',
        'Premium blogging experience...',
    ];

    const [textIndex, setTextIndex] = useState(0);
    const [typedText, setTypedText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {

        const currentText = texts[textIndex];

        const speed = isDeleting ? 50 : 100;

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

        }, speed);

        return () => clearTimeout(timeout);

    }, [typedText, isDeleting, textIndex]);

    return (

        <div className='relative overflow-hidden px-6 md:px-16 xl:px-32 bg-gradient-to-b from-[#f8f9ff] to-white mt-24'>

            {/* Background Glow */}
            <div className='absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/10 blur-3xl rounded-full -z-10'></div>

            <div className='absolute bottom-0 left-[-100px] w-72 h-72 bg-pink-400/10 blur-3xl rounded-full -z-10'></div>

            <div className='absolute top-10 right-[-100px] w-72 h-72 bg-blue-400/10 blur-3xl rounded-full -z-10'></div>

            {/* Grid */}
            <div
                className='absolute inset-0 opacity-[0.03] -z-10'
                style={{
                    backgroundImage:
                        'linear-gradient(#000 1px, transparent 1px), linear-gradient(to right, #000 1px, transparent 1px)',
                    backgroundSize: '60px 60px'
                }}
            ></div>

            {/* Main Footer */}
            <div className="flex flex-col md:flex-row items-start justify-between gap-12 py-12 border-b border-gray-300/40 text-gray-500 relative z-10">

                {/* Left */}
                <div className='max-w-[420px]'>

                    {/* Logo */}
                    <div className='group inline-block cursor-pointer'>

                        <img
                            src={assets.logo}
                            alt="logo"
                            className="w-32 sm:w-44 transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-1"
                        />

                    </div>

                    {/* Typing Animation */}
                    <div className='h-10 flex items-center mt-5'>

                        <p className='text-sm sm:text-base font-semibold'>

                            <span className='bg-gradient-to-r from-primary via-pink-500 to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-[shine_4s_linear_infinite]'>

                                {typedText}

                            </span>

                            <span className='ml-1 text-primary animate-pulse'>
                                |
                            </span>

                        </p>

                    </div>

                    {/* Description */}
                    <p className="max-w-[410px] mt-4 leading-7 text-sm sm:text-base text-gray-500 hover:text-gray-700 transition-all duration-300">

                        QuickBlog is a modern AI-powered blogging platform where
                        creators share stories, ideas, and technology insights with
                        a premium and immersive writing experience.

                    </p>

                    {/* Social Icons */}
                    <div className='flex items-center gap-4 mt-7'>

                        {[assets.facebook_icon, assets.twitter_icon, assets.googleplus_icon].map((icon, index) => (

                            <div
                                key={index}
                                className='group relative w-11 h-11 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-[0_10px_30px_rgba(99,102,241,0.18)] overflow-hidden hover:-translate-y-2 hover:rotate-6 transition-all duration-500 flex items-center justify-center cursor-pointer'
                            >

                                {/* Hover Background */}
                                <div className='absolute inset-0 opacity-0 group-hover:opacity-100 bg-primary transition-all duration-500'></div>

                                <img
                                    src={icon}
                                    alt=""
                                    className='w-5 relative z-10 transition-all duration-500 group-hover:scale-110'
                                />

                            </div>

                        ))}

                    </div>

                </div>

                {/* Right Links */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 w-full md:w-[45%]">

                    {footer_data.map((section, index) => (

                        <div key={index} className='group'>

                            {/* Title */}
                            <h3 className="relative inline-block font-bold text-base text-gray-900 mb-4">

                                {section.title}

                                {/* Animated Underline */}
                                <span className='absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-500 group-hover:w-full'></span>

                            </h3>

                            {/* Links */}
                            <ul className='space-y-3'>

                                {section.links.map((link, i) => (

                                    <li key={i}>

                                        <a
                                            href="#"
                                            className='text-sm text-gray-500 hover:text-primary transition-all duration-300 hover:translate-x-2 inline-block'
                                        >

                                            {link}

                                        </a>

                                    </li>

                                ))}

                            </ul>

                        </div>

                    ))}

                </div>

            </div>

            {/* Bottom */}
            <div className='relative z-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4'>

                <p className='text-center sm:text-left text-sm md:text-base text-gray-500/80'>

                    Copyright 2025 ©

                    <span className='text-primary font-semibold'>
                        {' '}QuickBlog GreatStack
                    </span>

                    {' '}— All Rights Reserved.

                </p>

                {/* Premium Badge */}
                <div className='group relative overflow-hidden inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary text-white text-xs sm:text-sm font-medium shadow-lg hover:scale-105 transition-all duration-500 cursor-pointer'>

                    {/* Shine */}
                    <span className='absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:left-[120%] transition-all duration-1000'></span>

                    <span className='relative z-10 w-2 h-2 rounded-full bg-white animate-pulse'></span>

                    <span className='relative z-10'>
                        AI Powered Blogging
                    </span>

                </div>

            </div>

        </div>

    );
}

export default Footer;