// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { blog_data, assets, comments_data } from '../assets/assets';
// import Navbar from '../components/Navbar';
// import Moment from 'moment';
// import Footer from '../components/Footer';
// import Loader from '../components/Loader';
// import { useAppContext } from '../context/AppContext';
// import toast from 'react-hot-toast';
// const Blog = () => {
//   const { id } = useParams();
//   const { axios } = useAppContext();
//   const [data, setData] = useState(null);
//   const [comments, setComments] = useState([]);
//   const [name, setName] = useState('');
//   const [content, setContent] = useState('');
//   const fetchBlogData = async () => {
//     //dummy part data**
//     // const data = blog_data.find(item => item._id === id)
//     // setData(data)
//     try {
//       const { data } = await axios.get(`/api/blog/${id}`)
//       data.success ? setData(data.blog) : toast.error(data.message)
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }
//   const fetchComments = async () => {
//     // setComments(comments_data)
//     try {
//       const { data } = await axios.post('/api/blog/comments', { blogId: id })
//       if (data.success) {
//         setComments(data.comments)
//       } else {
//         toast.error(data.message)
//       }
//     }
//     catch (error) {
//       toast.error(error.message)
//     }
//   }
//   const addComment = async (e) => {
//     e.preventDefault();
//     try {
//       const { data } = await axios.post('/api/blog/add-comment', { blog: id, name, content });
//       if (data.success) {
//         toast.success(data.message);
//         setName('');
//         setContent('');
//       } else {
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }
//   useEffect(() => {
//     fetchBlogData()
//     fetchComments()
//   }, [])
//   return data ? (
//     <div className='relative'>
//       {/* <img src={assets.gradientBackground}  alt="" className="absolute -top-50 -z-1 opacity-60"/> */}
//       <img src={assets.gradientBackground} className="absolute -top-12 -z-10 opacity-60" />

//       <Navbar />
//       <div className='text-center mt-20 text-gary-600'>
//         <p className='text-primary py-4 font-medium'>Published on {Moment(data.createdAt).format('MMMM Do YYYY')}</p>
//         <h1 className="text-2xl sm:text-5xl font-semibold max-w-2xl mx-auto text-gray-800">{data.title}</h1>
//         <h2 className='my-5 max-w-lg truncate mx-auto'>{data.subTitle}</h2>
//         <p className="inline-block py-1 px-4 rounded-full mb-6 border text-sm border-primary/35 bg-primary/5 font-medium text-primary">Michel Brown</p>
//       </div>
//       <div className="mx-5 max-w-5xl md:mx-auto my-10 mt-6">
//         <img src={data.image} alt=" " className="rounded-3xl mb-5" />
//         <div className="rich-text" dangerouslySetInnerHTML={{ __html: data.description }}></div>
//         {/* comments section */}
//         <div className="mt-14 mb-10 max-w-3xl mx-auto">
//           <p className='font-semibold mb-4'>Comments ({comments.length})</p>
//           <div className='flex flex-col gap-4'>
//             {comments.map((item, index) => (
//               <div key={index} className='relative bg-primary/2 border border-primary/5 max-w-xl p-4 rounded text-gray-600'>
//                 <div className="flex items-center gap-2 mb-2">
//                   <img src={assets.user_icon} alt="" className='w-6' />
//                   <p className='font-medium'>{item.name}</p>
//                 </div>
//                 <p className='text-sm max-w-md ml-8'>{item.content}</p>
//                 <div className="absolute right-4 botom-3 flex items-center gap-2 text-xs">{Moment(item.createdAt).fromNow()}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//         {/* Add comment box */}
//         <div className='max-w-3xl mx-auto'>
//           <p className='font-semibold mb-4'>Add your comment</p>
//           <form onSubmit={addComment} className='flex flex-col items-start gap-4 max-w-lg'>
//             <input onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder="Name" required className='w-full p-2 border-gray-300 rounded outline-none' />
//             <textarea onChange={(e) => setContent(e.target.value)} value={content} placeholder='Comment' className='w-full p-2 border border-gray-300 rounded outline-none h-48' required></textarea>
//             <button type='submit' className='bg-primary text-white rounded p-2 px-8 hover:scale-102 transition-all cursor-pointer'>Submit</button>
//           </form>
//         </div>
//         {/* social media icon  or share butttons */}
//         <div className='my-24 max-w-3xl mx-auto'>
//           <p className='font-semibold my-4 '>Share this article on social media</p>
//           <div className='flex'>
//             <img src={assets.facebook_icon} width={50} alt="" />
//             <img src={assets.twitter_icon} width={50} alt="" />
//             <img src={assets.googleplus_icon} width={50} alt="" />
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   ) : <Loader />
// }
// export default Blog;
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { assets } from '../assets/assets';
import Navbar from '../components/Navbar';
import Moment from 'moment';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Blog = () => {

  const { id } = useParams();
  const { axios } = useAppContext();

  const [data, setData] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');

  const fetchBlogData = async () => {

    try {

      const { data } = await axios.get(`/api/blog/${id}`);

      data.success ? setData(data.blog) : toast.error(data.message);

    } catch (error) {

      toast.error(error.message);

    }
  }

  const fetchComments = async () => {

    try {

      const { data } = await axios.post('/api/blog/comments', { blogId: id });

      if (data.success) {

        setComments(data.comments);

      } else {

        toast.error(data.message);

      }

    } catch (error) {

      toast.error(error.message);

    }
  }

  const addComment = async (e) => {

    e.preventDefault();

    try {

      const { data } = await axios.post('/api/blog/add-comment', {
        blog: id,
        name,
        content
      });

      if (data.success) {

        toast.success(data.message);

        setName('');
        setContent('');

      } else {

        toast.error(data.message);

      }

    } catch (error) {

      toast.error(error.message);

    }
  }

  useEffect(() => {

    fetchBlogData();
    fetchComments();

  }, []);

  return data ? (

    <div className='relative overflow-hidden bg-[#fafbff]'>

      {/* Soft Background */}
      <div className='absolute top-[-200px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 blur-3xl rounded-full -z-10'></div>

      <Navbar />

      {/* Header */}
      <div className='text-center mt-10 sm:mt-14 px-4'>

        {/* Date */}
        <p className='inline-flex items-center gap-2 text-primary text-xs sm:text-sm font-medium bg-primary/10 border border-primary/10 px-4 py-2 rounded-full backdrop-blur-md shadow-sm hover:scale-105 transition-all duration-300'>

          <span className='w-2 h-2 rounded-full bg-primary animate-pulse'></span>

          Published on {Moment(data.createdAt).format('MMMM Do YYYY')}

        </p>

        {/* Title */}
        <h1 className='group text-3xl sm:text-5xl lg:text-6xl font-black text-gray-800 max-w-4xl mx-auto mt-5 leading-tight'>

          <span className='inline-block transition-all duration-500 group-hover:text-primary group-hover:-translate-y-1'>

            {data.title}

          </span>

        </h1>

        {/* Subtitle */}
        <p className='group mt-4 max-w-2xl mx-auto text-sm sm:text-lg text-gray-500 leading-7'>

          <span className='inline-block transition-all duration-500 hover:text-gray-800 hover:tracking-wide'>

            {data.subTitle}

          </span>

        </p>

        {/* Author */}
        <div className='mt-6 inline-flex items-center gap-3 bg-white border border-gray-100 shadow-md rounded-full px-5 py-2 hover:scale-105 transition-all duration-300'>

          <div className='w-2 h-2 rounded-full bg-primary animate-ping'></div>

          <p className='text-sm font-medium text-primary'>
            Michel Brown
          </p>

        </div>

      </div>

      {/* Content */}
      <div className='mx-4 sm:mx-6 lg:mx-auto max-w-4xl mt-10 relative z-10'>

        {/* Image */}
        <div className='group overflow-hidden rounded-3xl shadow-[0_15px_50px_rgba(0,0,0,0.08)]'>

          <img
            src={data.image}
            alt=""
            className='w-full rounded-3xl object-cover transition-all duration-700 group-hover:scale-105'
          />

        </div>

        {/* Blog Text */}
        <div
          className='rich-text mt-8 bg-white border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.05)] rounded-3xl p-5 sm:p-8 text-gray-700 leading-7 text-[15px] sm:text-[16px] hover:shadow-[0_20px_50px_rgba(99,102,241,0.12)] transition-all duration-500'
          dangerouslySetInnerHTML={{ __html: data.description }}
        ></div>

        {/* Comments */}
        <div className='mt-16'>

          <h3 className='text-2xl font-bold text-gray-800 mb-6'>

            Comments ({comments.length})

          </h3>

          <div className='flex flex-col gap-4'>

            {comments.map((item, index) => (

              <div
                key={index}
                className='group bg-white border border-gray-100 shadow-sm hover:shadow-[0_15px_40px_rgba(99,102,241,0.10)] rounded-2xl p-5 transition-all duration-500 hover:-translate-y-1'
              >

                <div className='flex items-center gap-3'>

                  <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center'>

                    <img src={assets.user_icon} alt="" className='w-5' />

                  </div>

                  <div>

                    <p className='font-semibold text-gray-800'>
                      {item.name}
                    </p>

                    <p className='text-xs text-primary mt-1'>
                      {Moment(item.createdAt).fromNow()}
                    </p>

                  </div>

                </div>

                <p className='text-sm sm:text-[15px] text-gray-600 leading-7 mt-4 pl-13'>
                  {item.content}
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Add Comment */}
        <div className='mt-16'>

          <h3 className='text-2xl font-bold text-gray-800 mb-6'>
            Add your comment
          </h3>

          <form
            onSubmit={addComment}
            className='bg-white border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.05)] rounded-3xl p-5 sm:p-7 flex flex-col gap-5 hover:shadow-[0_20px_50px_rgba(99,102,241,0.10)] transition-all duration-500'
          >

            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type="text"
              placeholder="Name"
              required
              className='w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-primary transition-all duration-300'
            />

            <textarea
              onChange={(e) => setContent(e.target.value)}
              value={content}
              placeholder='Comment'
              required
              className='w-full p-4 rounded-2xl border border-gray-200 outline-none h-40 focus:border-primary transition-all duration-300'
            ></textarea>

            <button
              type='submit'
              className='relative overflow-hidden bg-primary text-white rounded-full py-3 px-8 text-sm sm:text-base font-medium hover:scale-105 active:scale-95 transition-all duration-300 self-start group'
            >

              {/* Shine */}
              <span className='absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:left-[120%] transition-all duration-1000'></span>

              <span className='relative z-10'>
                Submit
              </span>

            </button>

          </form>

        </div>

        {/* Share */}
        <div className='my-20'>

          <h3 className='text-2xl font-bold text-gray-800 mb-6'>
            Share this article
          </h3>

          <div className='flex items-center gap-4'>

            {[assets.facebook_icon, assets.twitter_icon, assets.googleplus_icon].map((icon, index) => (

              <div
                key={index}
                className='group w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-sm hover:bg-primary hover:-translate-y-1 hover:rotate-6 transition-all duration-500 flex items-center justify-center cursor-pointer'
              >

                <img
                  src={icon}
                  width={22}
                  alt=""
                  className='transition-all duration-500 group-hover:scale-110'
                />

              </div>

            ))}

          </div>

        </div>

      </div>

      <Footer />

    </div>

  ) : <Loader />
}

export default Blog;