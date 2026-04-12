import { useState } from "react";
import { useForm } from "react-hook-form"
import IconBtn from "../../../../common/IconBtn";
import { IoMdAddCircleOutline } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { MdKeyboardArrowRight } from "react-icons/md";
import { setCourse, setEditCourse, setStep } from "../../../../../slices/courseSlice";
import toast from "react-hot-toast";
import { createSection, updateSection } from "../../../../../services/operations/courseDetailsAPI";
import NestedView from "./NestedView";

const CourseBuilderForm = () => {

    const {
        register,
        handleSubmit,
        setValue, 
        formState:{errors},
    } = useForm();

    const [editSectionName, setEditSectionName] = useState(null);
    const {course} = useSelector((state) => state.course);
    const [loading ,setLoading] = useState(false);
    const dispatch = useDispatch();
    const {token} = useSelector((state) => state.auth);

    const onSubmit = async (data) => {
        setLoading(true);
        let result;

        if(editSectionName) {
            
            result = await updateSection( {
                sectionName: data.sectionName,
                sectionId: editSectionName,
                courseId: course._id,

            },token)
        }else {
            result = await createSection({
                sectionName: data.sectionName,
                courseId: course._id,
            },token)
        }

        // updating values
        if(result){
            dispatch(setCourse(result));
            setEditSectionName(null);
            setValue("sectionName", "");
        }

        setLoading(false);
    }

    const cancelEdit =() => {
        setEditSectionName(null);
        setValue("sectionName", "");
    }

    const handleChangeEditSectionName = (sectionId, sectionName) => {
        if(editSectionName === sectionId) {
            cancelEdit();
            return;
        }

        setEditSectionName(sectionId);
        setValue("sectionName",sectionName);
    }

    const goBack =() => {
        dispatch(setStep(1));
        dispatch(setEditCourse(true));
    }

    const goToNext =() => {
        if(course.courseContent.length === 0) {
            toast("Please atleast One Section");
            return;
        }

        if(course.courseContent.some((section) => section.subSection.length === 0)) {
            toast.error("please add atleast one lecture in each section");
            return;
        }
        
        // if everything ok then move to next step
        dispatch(setStep(3));
    }

    

  return (
    // <div className='text-white gap-5'>
    //     <p>Course Builder</p> 

    //     <form onSubmit={handleSubmit(onSubmit)}>
    //         <div>
    //             <label htmlFor="sectionName">Section name <sup>*</sup></label>
    //             <input
    //                 id='sectionName'
    //                 placeholder='Add a section to build your course'
    //                 {...register("sectionName",{required: true})}
    //                 className="w-full" 
    //             />
    //             {
    //                 errors.sectionName && (
    //                     <span>Section Name is required</span>
    //                 )
    //             }
    //         </div>

    //         <div className="mt-10 flex gap-x-1">
    //             <IconBtn 
    //                 type="submit"
    //                 disabled={loading}
    //                 text={editSectionName ? 'Edit Section Name' : 'Create Section'}
    //                 outline={true}
    //                 customClasses={'text-white'}
    //             >
    //                 <IoMdAddCircleOutline className="text-yellow-50" />
    //             </IconBtn>

    //             {editSectionName && (
    //                 <button
    //                     type="button"
    //                     onClick={cancelEdit}
    //                     className="text-sm text-richblack-300 underline"
    //                 >
    //                     Cancel Edit
    //                 </button>
    //             )}
    //         </div>
    //     </form>

    //     {course.courseContent.length > 0 && (
    //         <NestedView  handleChangeEditSectionName={handleChangeEditSectionName}/>
    //     )}

    //     <div>
    //         <button
    //             type="button"
    //             onClick={goBack}
    //             className="rounded-md cursor-pointer flex items-center"  
    //         >
    //             Back
    //         </button>
    //         <IconBtn text={"Next"} onclick={goToNext} >
    //             <MdKeyboardArrowRight/>
    //         </IconBtn>
    //     </div>  
          
    // </div>

    <div className="text-white max-w-3xl mx-auto space-y-8">

  {/* Heading */}
  <h2 className="text-2xl font-semibold tracking-wide">
    Course Builder
  </h2>

  {/* Form Card */}
  <form
    onSubmit={handleSubmit(onSubmit)}
    className="bg-richblack-800 border border-richblack-700 rounded-xl p-6 shadow-md space-y-6"
  >
    {/* Input Field */}
    <div className="flex flex-col gap-2">
      <label
        htmlFor="sectionName"
        className="text-sm font-medium text-richblack-100"
      >
        Section Name <sup className="text-pink-200">*</sup>
      </label>

      <input
        id="sectionName"
        placeholder="Add a section to build your course"
        {...register("sectionName", { required: true })}
        className="w-full px-4 py-2 rounded-md bg-richblack-700 border border-richblack-600 
        text-white placeholder-richblack-400 outline-none 
        focus:border-yellow-50 focus:ring-1 focus:ring-yellow-50 transition-all duration-200"
      />

      {errors.sectionName && (
        <span className="text-xs text-pink-200">
          Section Name is required
        </span>
      )}
    </div>

    {/* Buttons */}
    <div className="flex items-center gap-4 mt-4">
      <IconBtn
        type="submit"
        disabled={loading}
        text={editSectionName ? "Edit Section Name" : "Create Section"}
        outline={true}
        customClasses="flex items-center gap-2 px-4 py-2 rounded-md hover:scale-105 transition-all duration-200"
      >
        <IoMdAddCircleOutline className="text-yellow-50 text-lg" />
      </IconBtn>

      {editSectionName && (
        <button
          type="button"
          onClick={cancelEdit}
          className="text-sm text-richblack-300 underline hover:text-white transition"
        >
          Cancel Edit
        </button>
      )}
    </div>
  </form>

  {/* Nested Sections */}
  {course.courseContent.length > 0 && (
    <div className="bg-richblack-800 border border-richblack-700 rounded-xl p-4 shadow-sm">
      <NestedView handleChangeEditSectionName={handleChangeEditSectionName} />
    </div>
  )}

  {/* Footer Buttons */}
  <div className="flex justify-between items-center pt-4">
    <button
      type="button"
      onClick={goBack}
      className="flex items-center gap-2 px-4 py-2 rounded-md 
      border border-richblack-600 hover:bg-richblack-700 transition"
    >
      Back
    </button>

    <IconBtn
      text={"Next"}
      onclick={goToNext}
      customClasses="flex items-center gap-2 px-5 py-2 rounded-md hover:scale-105 transition-all duration-200"
    >
      <MdKeyboardArrowRight />
    </IconBtn>
  </div>
</div>
  )
}

export default CourseBuilderForm