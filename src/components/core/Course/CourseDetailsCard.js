// import React from 'react'
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import copy from 'copy-to-clipboard';
// import { toast } from 'react-hot-toast';
// import { ACCOUNT_TYPE } from '../../../utils/constants';
// import { addToCart } from '../../../slices/cartSlice';
// import { FaShareSquare } from "react-icons/fa"
// function CourseDetailsCard({course, setConfirmationModal, handleBuyCourse}) {

//     const {user} = useSelector((state)=>state.profile);
//     const {token} = useSelector((state)=>state.auth);
//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     const {
//         thumbnail: ThumbnailImage,
//         price: CurrentPrice,

//     } = course;


//     const handleAddToCart = () => {
//         if(user && user?.accountType === ACCOUNT_TYPE.INSTRUCTOR) {
//             toast.error("You are an Instructor, you cant buy a course");
//             return;
//         }
//         if(token) {
//             console.log("dispatching add to cart")
//             dispatch(addToCart(course));
//             return;
//         }
//         setConfirmationModal({
//             text1:"you are not logged in",
//             text2:"Please login to add to cart",
//             btn1text:"login",
//             btn2Text:"cancel",
//             btn1Handler:()=>navigate("/login"),
//             btn2Handler: ()=> setConfirmationModal(null),
//         })
//     }

//     const handleShare = () => {
//         copy(window.location.href);
//         toast.success("Link Copied to Clipboard")
//     }

//     return (
//       <>
//         <div className={`flex flex-col gap-4 rounded-md bg-richblack-700 p-4 text-richblack-5`}>

//             <img 
//                 src={ThumbnailImage}
//                 alt='Thumbnail Image'
//                 className='max-h-[300px] min-h-[180px] w-[400px] rounded-xl'
//             />
//             <div className='px-4'>

           
//             <div className='space-x-3 pb-4 text-3xl font-semibold'>

//                 Rs. {CurrentPrice}
//             </div>
//             <div className='flex flex-col gap-4'>
//                 <button
//                  className='bg-yellow-50 w-fit p-2 text-richblack-900'
//                     onClick={
//                         user && course?.studentsEnrolled.includes(user?._id)
//                         ? ()=> navigate("/dashboard/enrolled-courses")
//                         : handleBuyCourse
//                     }
//                 >
//                     {
//                         user && course?.studentsEnrolled.includes(user?._id) ? "Go to Course ": "Buy Now"
//                     }
//                 </button>

//                 {
//                     (!course?.studentsEnrolled.includes(user?._id)) && (
//                         <button onClick={handleAddToCart}  
//                         className='bg-yellow-50 w-fit text-richblack-900 p-2 '>
//                             Add to Cart
//                         </button>
//                     )
//                 }
//             </div>

//             <div>
//                 <p p className="pb-3 pt-6 text-center text-sm text-richblack-25">

//                     30-Day Money-Back Guarantee
//                 </p>
//                 <p className={`my-2 text-xl font-semibold `}>
//                     This Course Includes:
//                 </p>
//                 <div className='lex flex-col gap-3 text-sm text-caribbeangreen-100'>
//                     {
//                         course?.instructions?.map((item, index)=> (
//                             <p key={index} className='flex gap-2'>
//                                 <span>{item}</span>
//                             </p>
//                         ))
//                     }
//                 </div>
//             </div>
//             <div  className="text-center">
//                 <button
//                 className='mx-auto flex items-center gap-2 p-6 text-yellow-50'
//                 onClick={handleShare}
//                 >
//                     <FaShareSquare size={15} /> Share
//                 </button>
//             </div>
//              </div>
//         </div>
//         </>
//     );

// }

// export default CourseDetailsCard


import React from "react"
import { HiOutlineVideoCamera } from "react-icons/hi"

function CourseSubSectionAccordion({ subSec }) {
  return (
    <div className="flex justify-between py-2 text-white hover:text-yellow-400 transition">

      <div className="flex items-center gap-2">
        <span className="text-yellow-400">
          <HiOutlineVideoCamera />
        </span>
        <p className="text-sm">{subSec?.title}</p>
      </div>

    </div>
  )
}

export default CourseSubSectionAccordion