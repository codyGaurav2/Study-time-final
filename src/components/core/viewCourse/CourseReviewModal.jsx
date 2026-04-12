// import React, { useEffect } from 'react'
// import { useForm } from 'react-hook-form';
// import { useSelector } from 'react-redux'
// import IconBtn from '../../common/IconBtn';
// import ReactStars from "react-rating-stars-component";

// import { createRating } from '../../../services/operations/courseDetailsAPI';
// const CourseReviewModal = ({setReviewModal}) => {
//     const {user} = useSelector((state)=>state.profile);
//     const {token} = useSelector((state) => state.auth);
//     const {courseEntireData} = useSelector((state)=> state.viewCourse);

//     const {
//         register,
//         handleSubmit,
//         setValue,
//         formState: {errors},
//     } = useForm();

//     useEffect(()=> {
//         setValue("courseExperience", "");
//         setValue("courseRating", 0);
//     },[])

//     const ratingChanged = (newRating) => {
//         setValue("courseRating", newRating);
//     }

//     const onSubmit = async(data) => {
//         await createRating(
//             {
//                 courseId:courseEntireData._id,
//                 rating:data.courseRating,
//                 review:data.courseExperience,
//             },
//             token
//         );
//         setReviewModal(false);
//     }

//   return (
//     <div className='text-white'>
//         <div>
//             {/* Modal header */}
//             <div>
//                 <p>Add Review</p>
//                 <button 
//                 onClick={() => setReviewModal(false)}
//                 >
//                     Close
//                 </button>
//             </div>

//             {/* Modal Body */}
//             <div>

//                 <div>
//                     <img 
//                         src={user?.image}
//                         alt='user Image'
//                         className='aspect-square  w-[50px] rounded-full object-cover'
//                     />
//                     <div>
//                         <p>{user?.firstName} {user?.lastName}</p>
//                         <p>Posting Publicly</p>
//                     </div>
//                 </div>


//                 <form
//                 onSubmit={handleSubmit(onSubmit)}
//                 className='mt-6 flex flex-col items-center'>

//                     <ReactStars 
//                         count={5}
//                         onChange={ratingChanged}
//                         size={24}
//                         activeColor="#ffd700"
//                     />

//                     <div>
//                         <label htmlFor='courseExperience'>
//                             Add Your Experience*
//                         </label>
//                         <textarea 
//                             id='courseExperience'
//                             placeholder='Add Your Experience here'
//                             {...register("courseExperience", {required:true})}
//                             className='form-style min-h-[130px] w-full'
//                         />
//                         {
//                             errors.courseExperience && (
//                                 <span>
//                                     Please add your experience
//                                 </span>
//                             )
//                         }
//                     </div>
//                     {/* Cancel and Save button */}
//                     <div>
//                         <button
//                         onClick={() => setReviewModal(false)}
//                         >
//                             Cancel
//                         </button>
//                         <IconBtn 
//                             text="save"
//                         />
//                     </div>


//                 </form>

//             </div>
//         </div>
//     </div>
//   )
// }

// export default CourseReviewModal



import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux'
import IconBtn from '../../common/IconBtn';
import ReactStars from "react-rating-stars-component";

import { createRating } from '../../../services/operations/courseDetailsAPI';

const CourseReviewModal = ({setReviewModal}) => {
    const {user} = useSelector((state)=>state.profile);
    const {token} = useSelector((state) => state.auth);
    const {courseEntireData} = useSelector((state)=> state.viewCourse);

    const {
        register,
        handleSubmit,
        setValue,
        formState: {errors},
    } = useForm();

    useEffect(()=> {
        setValue("courseExperience", "");
        setValue("courseRating", 0);
    },[])

    const ratingChanged = (newRating) => {
        setValue("courseRating", newRating);
    }

    const onSubmit = async(data) => {
        await createRating(
            {
                courseId:courseEntireData._id,
                rating:data.courseRating,
                review:data.courseExperience,
            },
            token
        );
        setReviewModal(false);
    }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">

      <div className="bg-richblack-800 w-[400px] rounded-xl shadow-2xl p-6">

        {/* Header */}
        <div className="flex justify-between items-center border-b border-richblack-600 pb-3">
            <p className="text-lg font-semibold">Add Review</p>
            <button 
              onClick={() => setReviewModal(false)}
              className="text-gray-400 hover:text-white"
            >
                ✕
            </button>
        </div>

        {/* Body */}
        <div className="mt-4">

            {/* User Info */}
            <div className="flex items-center gap-3">
                <img 
                    src={user?.image}
                    alt='user'
                    className='w-12 h-12 rounded-full object-cover'
                />
                <div>
                    <p className="font-medium">{user?.firstName} {user?.lastName}</p>
                    <p className="text-xs text-gray-400">Posting Publicly</p>
                </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className='mt-6 flex flex-col gap-4'
            >

                {/* Rating */}
                <div className="flex justify-center">
                    <ReactStars 
                        count={5}
                        onChange={ratingChanged}
                        size={30}
                        activeColor="#ffd700"
                    />
                </div>

                {/* Textarea */}
                <div>
                    <label className="text-sm text-gray-300">
                        Add Your Experience*
                    </label>

                    <textarea 
                        placeholder='Write your experience...'
                        {...register("courseExperience", {required:true})}
                        className='mt-2 w-full min-h-[120px] p-3 rounded-md bg-richblack-700 outline-none'
                    />

                    {
                        errors.courseExperience && (
                            <span className="text-red-400 text-xs">
                                Please add your experience
                            </span>
                        )
                    }
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 mt-2">
                    <button
                      type="button"
                      onClick={() => setReviewModal(false)}
                      className="px-4 py-2 bg-gray-600 rounded-md hover:bg-gray-500"
                    >
                        Cancel
                    </button>

                    <IconBtn text="Save Review" />
                </div>

            </form>
        </div>
      </div>
    </div>
  )
}

export default CourseReviewModal;