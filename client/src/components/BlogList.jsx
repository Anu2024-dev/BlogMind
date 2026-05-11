// import React, { useState } from 'react';
// import { blog_data, blogCategories } from '../assets/assets';
// import { motion } from "framer-motion";
// import BlogCard from './BlogCard';
// import { useAppContext } from '../context/AppContext';

// const BlogList = () => {
//     const [menu, setMenu] = useState("All");
//     const { blogs, input } = useAppContext();
//     const filteredBlogs = () => {
//         if (input === " ") {
//             return blogs;
//         }
//         return blogs.filter((blog) => blog.title.toLowerCase().includes(input.toLowerCase()) || blog.category.toLowerCase().includes(input.toLowerCase()))
//     }
//     return (
//         <div>
//             <div className='flex justify-center gap-4 sm:gap-8 my-10 relative'>
//                 {blogCategories.map((item) => (
//                     <div key={item} className='relative'>
//                         <button onClick={() => setMenu(item)} className={`cursor-pointer text-grey-500 ${menu === item && 'text-white px-4 pt-0.5'}`}>
//                             {item}
//                             {menu === item && (
//                                 <motion.div layoutId='underline' transition={{ type: 'spring', stiffness: 500, damping: 30 }} className='absolute left-0 right-0 top-0 h-7 -z-1 bg-primary rounded-full'></motion.div>
//                             )}
//                         </button>
//                     </div>
//                 ))}
//             </div>

//             <div className='grid grid-cols-1 sm:grid-cols-2 ms:grid-cols-3 xl:grid-cols-4 gap-8 mb-8 sm:mx-16 xl:mx-40'>
//                 {filteredBlogs().filter((blog) => menu === "All" ? true : blog.category === menu).map((blog) => <BlogCard key={blog._id} blog={blog} />)}
//             </div>
//         </div>
//     );
// }

// export default BlogList;
import React, { useState } from 'react';
import { blogCategories } from '../assets/assets';
import { motion, AnimatePresence } from "framer-motion";
import BlogCard from './BlogCard';
import { useAppContext } from '../context/AppContext';

const BlogList = () => {

    const [menu, setMenu] = useState("All");
    const { blogs, input } = useAppContext();

    const filteredBlogs = () => {

        if (input === " ") {
            return blogs;
        }

        return blogs.filter((blog) =>
            blog.title.toLowerCase().includes(input.toLowerCase()) ||
            blog.category.toLowerCase().includes(input.toLowerCase())
        )
    }

    return (

        <div className='relative overflow-hidden'>

            {/* Background Glow */}
            <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 blur-3xl rounded-full -z-10'></div>

            {/* Category Menu */}
            <div className='flex justify-center gap-3 sm:gap-5 flex-wrap my-10 px-4 relative'>

                {blogCategories.map((item, index) => (

                    <motion.div
                        key={item}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.08 }}
                        className='relative'
                    >

                        <button
                            onClick={() => setMenu(item)}
                            className={`relative overflow-hidden cursor-pointer text-sm sm:text-base px-5 py-2 rounded-full border transition-all duration-300 backdrop-blur-xl
                                
                            ${menu === item
                                    ? 'text-white border-primary shadow-[0_8px_30px_rgba(99,102,241,0.35)]'
                                    : 'text-gray-600 border-gray-200 bg-white/70 hover:border-primary/40 hover:text-primary hover:shadow-lg'
                                }`}
                        >

                            {/* Animated Background */}
                            {menu === item && (
                                <motion.div
                                    layoutId='underline'
                                    transition={{
                                        type: 'spring',
                                        stiffness: 500,
                                        damping: 30
                                    }}
                                    className='absolute inset-0 bg-gradient-to-r from-primary to-indigo-500 rounded-full -z-10'
                                />
                            )}

                            {/* Hover Shine */}
                            <span className='absolute top-0 left-[-120%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 hover:left-[120%] transition-all duration-1000'></span>

                            <span className='relative z-10 font-medium tracking-wide'>
                                {item}
                            </span>

                        </button>

                    </motion.div>

                ))}

            </div>

            {/* Blog Grid */}
            <motion.div
                layout
                className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 mb-10 mx-4 sm:mx-10 md:mx-16 xl:mx-28'
            >

                <AnimatePresence>

                    {filteredBlogs()
                        .filter((blog) => menu === "All" ? true : blog.category === menu)
                        .map((blog, index) => (

                            <motion.div
                                key={blog._id}
                                layout
                                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.05
                                }}
                                whileHover={{
                                    y: -8
                                }}
                                className='relative'
                            >

                                {/* Premium Glow */}
                                <div className='absolute inset-0 bg-primary/0 hover:bg-primary/5 blur-2xl rounded-3xl transition-all duration-500 -z-10'></div>

                                <BlogCard blog={blog} />

                            </motion.div>

                        ))}

                </AnimatePresence>

            </motion.div>

        </div>

    );
}

export default BlogList;