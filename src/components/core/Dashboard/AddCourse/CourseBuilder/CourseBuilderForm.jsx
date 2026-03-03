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
    <div className='text-black'>
        <p>Course Builder</p> 

        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label htmlFor="sectionName">Section name <sup>*</sup></label>
                <input
                    id='sectionName'
                    placeholder='Add a section to build your course'
                    {...register("sectionName",{required: true})}
                    className="w-full" 
                />
                {
                    errors.sectionName && (
                        <span>Section Name is required</span>
                    )
                }
            </div>

            <div className="mt-10 flex gap-x-1">
                <IconBtn 
                    type="submit"
                    disabled={loading}
                    text={editSectionName ? 'Edit Section Name' : 'Create Section'}
                    outline={true}
                    customClasses={'text-white'}
                >
                    <IoMdAddCircleOutline className="text-yellow-50" />
                </IconBtn>

                {editSectionName && (
                    <button
                        type="button"
                        onClick={cancelEdit}
                        className="text-sm text-richblack-300 underline"
                    >
                        Cancel Edit
                    </button>
                )}
            </div>
        </form>

        {course.courseContent.length > 0 && (
            <NestedView  handleChangeEditSectionName={handleChangeEditSectionName}/>
        )}

        <div>
            <button
                type="button"
                onClick={goBack}
                className="rounded-md cursor-pointer flex items-center"  
            >
                Back
            </button>
            <IconBtn text={"Next"} onclick={goToNext} >
                <MdKeyboardArrowRight/>
            </IconBtn>
        </div>  
          
    </div>
  )
}

export default CourseBuilderForm