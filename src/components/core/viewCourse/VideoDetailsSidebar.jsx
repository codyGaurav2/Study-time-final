// import React, { useEffect, useState } from 'react'
// import { useSelector } from 'react-redux';
// import { useLocation, useNavigate, useParams } from 'react-router-dom';
// import IconBtn from '../../common/IconBtn';
// const VideoDetailsSidebar = ({setReviewModal}) => {

//     const [activeStatus, setActiveStatus] = useState("");
//     const [videoBarActive, setVideoBarActive] = useState("");
//     const navigate = useNavigate();
//     const location = useLocation();
//     const {sectionId, subSectionId} = useParams();
//     const {
//         courseSectionData,
//         courseEntireData,
//         totalNoOfLectures,
//         completedLectures,
//     } = useSelector((state)=>state.viewCourse);

//     useEffect(()=> {
//         const setActiveFlags = () => {
//             if(!courseSectionData.length)
//                 return;
//             const currentSectionIndex = courseSectionData.findIndex(
//                 (data) => data._id === sectionId
//             )
//             const currentSubSectionIndex = courseSectionData?.[currentSectionIndex]?.subSection.findIndex(
//                 (data) => data._id === subSectionId
//             )
//             const activeSubSectionId = courseSectionData[currentSectionIndex]?.subSection?.[currentSubSectionIndex]?._id;
//             //set current section here
//             setActiveStatus(courseSectionData?.[currentSectionIndex]?._id);
//             //set current sub-section here
//             setVideoBarActive(activeSubSectionId);
//         }
//         setActiveFlags();
//     },[courseSectionData, courseEntireData, location.pathname])

//   return (
//     <>
//         <div className='text-white'>
//             {/* for buttons and headings */}
//             <div>
//                 {/* for buttons */}
//                 <div>
//                     <div 
//                     onClick={()=> {
//                         navigate("/dashboard/enrolled-courses")
//                     }}
//                     >
//                         Back
//                     </div>

//                     <div>
//                         <IconBtn 
//                             text="Add Review"
//                             onclick={() => setReviewModal(true)}
//                         />
//                     </div>

//                 </div>
//                 {/* for heading or title */}
//                 <div>
//                     <p>{courseEntireData?.courseName}</p>
//                     <p>{completedLectures?.length} / {totalNoOfLectures}</p>
//                 </div>
//             </div>

//             {/* for sections and subSections */}
//             <div>
//                 {
//                     courseSectionData.map((course, index)=> (
//                         <div
//                         onClick={() => setActiveStatus(course?._id)}
//                         key={index}
//                         >

//                             {/* section */}

//                             <div>
//                                 <div>
//                                     {course?.sectionName}
//                                 </div>
//                                 {/* HW- add icon here and handle rotate 180 logic */}
//                             </div>

//                             {/* subSections */}
//                             <div>
//                                 {
//                                     activeStatus === course?._id && (
//                                         <div>
//                                             {
//                                                 course.subSection.map((topic, index) => (
//                                                     <div
//                                                     className={`flex gap-5 p-5 ${
//                                                         videoBarActive === topic._id
//                                                         ? "bg-yellow-200 text-richblack-900"
//                                                         : "bg-richblack-900 text-white"
//                                                     }`}
//                                                     key={index}
//                                                     onClick={() => {
//                                                         navigate(
//                                                             `/view-course/${courseEntireData?._id}/section/${course?._id}/sub-section/${topic?._id}`
//                                                         )
//                                                         setVideoBarActive(topic?._id);
//                                                     }}
//                                                     >
//                                                         <input
//                                                         type='checkbox'
//                                                         checked= {completedLectures.includes(topic?._id)}
//                                                         onChange={() => {}}
//                                                         />
//                                                         <span>
//                                                             {topic.title}
//                                                         </span>
//                                                     </div>
//                                                 ))
//                                             }
//                                         </div>
//                                     )
//                                 }
//                             </div>
//                         </div>
//                     ))
//                 }
//             </div>
//         </div>
//     </>
//   )
// }

// export default VideoDetailsSidebar


import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import IconBtn from '../../common/IconBtn';

const VideoDetailsSidebar = ({setReviewModal}) => {

    const [activeStatus, setActiveStatus] = useState("");
    const [videoBarActive, setVideoBarActive] = useState("");

    const navigate = useNavigate();
    const location = useLocation();
    const {sectionId, subSectionId} = useParams();

    const {
        courseSectionData,
        courseEntireData,
        totalNoOfLectures,
        completedLectures,
    } = useSelector((state)=>state.viewCourse);

    useEffect(()=> {
        if(!courseSectionData.length) return;

        const section = courseSectionData.find(sec => sec._id === sectionId);
        const sub = section?.subSection.find(s => s._id === subSectionId);

        setActiveStatus(section?._id);
        setVideoBarActive(sub?._id);

    },[courseSectionData, location.pathname]);

  return (
    <div className="w-[300px] h-screen bg-richblack-800 border-r border-richblack-700 flex flex-col text-white">

      {/* Top */}
      <div className="p-4 border-b border-richblack-700">

        <button
          onClick={()=> navigate("/dashboard/enrolled-courses")}
          className="w-full bg-richblack-700 py-2 rounded-md mb-3"
        >
          ← Back
        </button>

        <IconBtn 
          text="⭐ Add Review"
          onclick={() => setReviewModal(true)}
        />

        <div className="mt-4">
          <p className="font-semibold">{courseEntireData?.courseName}</p>
          <p className="text-sm text-gray-400">
            {completedLectures?.length} / {totalNoOfLectures}
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="flex-1 overflow-y-auto p-2">

        {courseSectionData.map((section) => (
          <div key={section._id} className="mb-2 bg-richblack-700 rounded-md">

            <div
              onClick={() => setActiveStatus(section._id)}
              className="p-3 cursor-pointer"
            >
              {section.sectionName}
            </div>

            {activeStatus === section._id && (
              <div className="bg-richblack-900">

                {section.subSection.map((topic) => (
                  <div
                    key={topic._id}
                    onClick={() => {
                      navigate(`/view-course/${courseEntireData._id}/section/${section._id}/sub-section/${topic._id}`);
                      setVideoBarActive(topic._id);
                    }}
                    className={`p-2 text-sm cursor-pointer ${
                      videoBarActive === topic._id
                        ? "bg-yellow-200 text-black"
                        : ""
                    }`}
                  >
                    {topic.title}
                  </div>
                ))}

              </div>
            )}
          </div>
        ))}

      </div>
    </div>
  )
}

export default VideoDetailsSidebar;