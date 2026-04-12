// // import React from 'react'
// // import { useDispatch, useSelector } from 'react-redux';
// // import { useNavigate } from 'react-router-dom';
// // import copy from 'copy-to-clipboard';
// // import { toast } from 'react-hot-toast';
// // import { ACCOUNT_TYPE } from '../../../utils/constants';
// // import { addToCart } from '../../../slices/cartSlice';
// // import { FaShareSquare } from "react-icons/fa"
// // function CourseDetailsCard({course, setConfirmationModal, handleBuyCourse}) {

// //     const {user} = useSelector((state)=>state.profile);
// //     const {token} = useSelector((state)=>state.auth);
// //     const navigate = useNavigate();
// //     const dispatch = useDispatch();

// //     const {
// //         thumbnail: ThumbnailImage,
// //         price: CurrentPrice,

// //     } = course;


// //     const handleAddToCart = () => {
// //         if(user && user?.accountType === ACCOUNT_TYPE.INSTRUCTOR) {
// //             toast.error("You are an Instructor, you cant buy a course");
// //             return;
// //         }
// //         if(token) {
// //             console.log("dispatching add to cart")
// //             dispatch(addToCart(course));
// //             return;
// //         }
// //         setConfirmationModal({
// //             text1:"you are not logged in",
// //             text2:"Please login to add to cart",
// //             btn1text:"login",
// //             btn2Text:"cancel",
// //             btn1Handler:()=>navigate("/login"),
// //             btn2Handler: ()=> setConfirmationModal(null),
// //         })
// //     }

// //     const handleShare = () => {
// //         copy(window.location.href);
// //         toast.success("Link Copied to Clipboard")
// //     }

// //     return (
// //       <>
// //         <div className={`flex flex-col gap-4 rounded-md bg-richblack-700 p-4 text-richblack-5`}>

// //             <img 
// //                 src={ThumbnailImage}
// //                 alt='Thumbnail Image'
// //                 className='max-h-[300px] min-h-[180px] w-[400px] rounded-xl'
// //             />
// //             <div className='px-4'>

           
// //             <div className='space-x-3 pb-4 text-3xl font-semibold'>

// //                 Rs. {CurrentPrice}
// //             </div>
// //             <div className='flex flex-col gap-4'>
// //                 <button
// //                  className='bg-yellow-50 w-fit p-2 text-richblack-900'
// //                     onClick={
// //                         user && course?.studentsEnrolled.includes(user?._id)
// //                         ? ()=> navigate("/dashboard/enrolled-courses")
// //                         : handleBuyCourse
// //                     }
// //                 >
// //                     {
// //                         user && course?.studentsEnrolled.includes(user?._id) ? "Go to Course ": "Buy Now"
// //                     }
// //                 </button>

// //                 {
// //                     (!course?.studentsEnrolled.includes(user?._id)) && (
// //                         <button onClick={handleAddToCart}  
// //                         className='bg-yellow-50 w-fit text-richblack-900 p-2 '>
// //                             Add to Cart
// //                         </button>
// //                     )
// //                 }
// //             </div>

// //             <div>
// //                 <p p className="pb-3 pt-6 text-center text-sm text-richblack-25">

// //                     30-Day Money-Back Guarantee
// //                 </p>
// //                 <p className={`my-2 text-xl font-semibold `}>
// //                     This Course Includes:
// //                 </p>
// //                 <div className='lex flex-col gap-3 text-sm text-caribbeangreen-100'>
// //                     {
// //                         course?.instructions?.map((item, index)=> (
// //                             <p key={index} className='flex gap-2'>
// //                                 <span>{item}</span>
// //                             </p>
// //                         ))
// //                     }
// //                 </div>
// //             </div>
// //             <div  className="text-center">
// //                 <button
// //                 className='mx-auto flex items-center gap-2 p-6 text-yellow-50'
// //                 onClick={handleShare}
// //                 >
// //                     <FaShareSquare size={15} /> Share
// //                 </button>
// //             </div>
// //              </div>
// //         </div>
// //         </>
// //     );

// // }

// // export default CourseDetailsCard






// import React from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { useNavigate } from 'react-router-dom'
// import copy from 'copy-to-clipboard'
// import { toast } from 'react-hot-toast'
// import { ACCOUNT_TYPE } from '../../../utils/constants'
// import { addToCart } from '../../../slices/cartSlice'
// import { FaShareSquare } from "react-icons/fa"

// function CourseDetailsCard({ course, setConfirmationModal, handleBuyCourse }) {

//   const { user } = useSelector((state) => state.profile)
//   const { token } = useSelector((state) => state.auth)
//   const navigate = useNavigate()
//   const dispatch = useDispatch()

//   const {
//     thumbnail: ThumbnailImage,
//     price: CurrentPrice,
//     studentsEnrolled = [],
//   } = course

//   // ✅ CHECK IF ALREADY ENROLLED
//   const isEnrolled = user && studentsEnrolled.includes(user?._id)

//   // ✅ ADD TO CART
//   const handleAddToCart = () => {
//     console.log("Add to cart clicked")

//     if (user && user.accountType === ACCOUNT_TYPE.INSTRUCTOR) {
//       toast.error("Instructors cannot buy courses")
//       return
//     }

//     if (token) {
//       dispatch(addToCart(course))
//       toast.success("Added to cart")
//       return
//     }

//     setConfirmationModal({
//       text1: "You are not logged in",
//       text2: "Please login to add to cart",
//       btn1Text: "Login",
//       btn2Text: "Cancel",
//       btn1Handler: () => navigate("/login"),
//       btn2Handler: () => setConfirmationModal(null),
//     })
//   }

//   // ✅ SAFE BUY COURSE HANDLER
//   const handleBuy = () => {
//     console.log("Buy Now clicked")

//     if (user && user.accountType === ACCOUNT_TYPE.INSTRUCTOR) {
//       toast.error("Instructors cannot buy courses")
//       return
//     }

//     handleBuyCourse()
//   }

//   // ✅ SHARE
//   const handleShare = () => {
//     copy(window.location.href)
//     toast.success("Link Copied to Clipboard")
//   }

//   return (
//     <div className="flex flex-col gap-4 rounded-md bg-richblack-700 p-4 text-richblack-5">

//       <img
//         src={ThumbnailImage}
//         alt="Thumbnail"
//         className="max-h-[300px] min-h-[180px] w-full rounded-xl object-cover"
//       />

//       <div className="px-4">

//         {/* PRICE */}
//         <div className="pb-4 text-3xl font-semibold">
//           ₹ {CurrentPrice}
//         </div>

//         {/* BUTTONS */}
//         <div className="flex flex-col gap-4">

//           <button
//             className="bg-yellow-50 w-full p-2 text-richblack-900 font-semibold"
//             onClick={
//               isEnrolled
//                 ? () => navigate("/dashboard/enrolled-courses")
//                 : handleBuy
//             }
//           >
//             {isEnrolled ? "Go to Course" : "Buy Now"}
//           </button>

//           {!isEnrolled && (
//             <button
//               onClick={handleAddToCart}
//               className="bg-richblack-800 border border-yellow-50 w-full p-2 text-yellow-50 font-semibold"
//             >
//               Add to Cart
//             </button>
//           )}

//         </div>

//         {/* INFO */}
//         <p className="pb-3 pt-6 text-center text-sm text-richblack-25">
//           30-Day Money-Back Guarantee
//         </p>

//         <p className="my-2 text-xl font-semibold">
//           This Course Includes:
//         </p>

//         <div className="flex flex-col gap-3 text-sm text-caribbeangreen-100">
//           {course?.instructions?.map((item, index) => (
//             <p key={index}>{item}</p>
//           ))}
//         </div>

//         {/* SHARE */}
//         <div className="text-center">
//           <button
//             className="mx-auto flex items-center gap-2 p-4 text-yellow-50"
//             onClick={handleShare}
//           >
//             <FaShareSquare size={15} /> Share
//           </button>
//         </div>

//       </div>
//     </div>
//   )
// }

// export default CourseDetailsCard





import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import copy from 'copy-to-clipboard'
import { toast } from 'react-hot-toast'
import { ACCOUNT_TYPE } from '../../../utils/constants'
import { addToCart } from '../../../slices/cartSlice'
import { FaShareSquare } from "react-icons/fa"

function CourseDetailsCard({ course, setConfirmationModal, handleBuyCourse }) {

  const { user } = useSelector((state) => state.profile)
  const { token } = useSelector((state) => state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const {
    thumbnail,
    price,
    studentsEnrolled = [],
  } = course

  const isEnrolled = user && studentsEnrolled.includes(user?._id)

  const handleAddToCart = () => {
    if (user && user.accountType === ACCOUNT_TYPE.INSTRUCTOR) {
      toast.error("Instructors cannot buy courses")
      return
    }

    if (token) {
      dispatch(addToCart(course))
      toast.success("Added to cart")
      return
    }

    setConfirmationModal({
      text1: "You are not logged in",
      text2: "Please login to add to cart",
      btn1Text: "Login",
      btn2Text: "Cancel",
      btn1Handler: () => navigate("/login"),
      btn2Handler: () => setConfirmationModal(null),
    })
  }

  const handleBuy = () => {
    if (user && user.accountType === ACCOUNT_TYPE.INSTRUCTOR) {
      toast.error("Instructors cannot buy courses")
      return
    }
    handleBuyCourse()
  }

  const handleShare = () => {
    copy(window.location.href)
    toast.success("Link Copied")
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-richblack-800 p-5 text-richblack-5 shadow-lg border border-richblack-600">

      {/* THUMBNAIL */}
      <div className="relative">
        <img
          src={thumbnail}
          alt="Thumbnail"
          className="w-full h-[200px] rounded-lg object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-lg"></div>

        <div className="absolute bottom-3 left-3 bg-yellow-50 text-richblack-900 px-3 py-1 rounded-md font-bold">
          ₹ {price}
        </div>
      </div>

      {/* BUTTONS */}
      <div className="flex flex-col gap-3">

        <button
          onClick={
            isEnrolled
              ? () => navigate("/dashboard/enrolled-courses")
              : handleBuy
          }
          className="w-full bg-yellow-50 text-richblack-900 font-bold py-3 rounded-lg hover:scale-[1.02] transition"
        >
          {isEnrolled ? "Go to Course" : "Buy Now"}
        </button>

        {!isEnrolled && (
          <button
            onClick={handleAddToCart}
            className="w-full border border-yellow-50 text-yellow-50 py-3 rounded-lg hover:bg-yellow-50 hover:text-richblack-900 transition"
          >
            Add to Cart
          </button>
        )}
      </div>

      {/* INFO */}
      <div className="border-t border-richblack-600 pt-4">
        <p className="text-center text-sm text-richblack-300 mb-3">
          30-Day Money-Back Guarantee
        </p>

        <p className="font-semibold mb-2">This Course Includes:</p>

        <div className="flex flex-col gap-2 text-sm text-caribbeangreen-100">
          {course?.instructions?.map((item, index) => (
            <div key={index} className="flex gap-2">
              <span className="text-yellow-50">✔</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SHARE */}
      <button
        onClick={handleShare}
        className="flex items-center justify-center gap-2 text-yellow-50 hover:underline"
      >
        <FaShareSquare /> Share
      </button>

    </div>
  )
}

export default CourseDetailsCard