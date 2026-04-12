// // import React, { useEffect, useState } from 'react'
// // import { useDispatch, useSelector } from 'react-redux';
// // import { Outlet, useParams } from 'react-router-dom';
// // import { getFullDetailsOfCourse } from '../services/operations/courseDetailsAPI';
// // import { setCompletedLectures, setCourseSectionData, setEntireCourseData, setTotalNoOfLectures } from '../slices/viewCourseSlice';
// // import VideoDetailsSidebar from '../components/core/viewCourse/VideoDetailsSidebar';
// // import CourseReviewModal from '../components/core/viewCourse/CourseReviewModal';
// // const ViewCourse = () => {

// //     const [reviewModal, setReviewModal] = useState(false);
// //     const {courseId} = useParams();
// //     const {token} = useSelector((state)=>state.auth);
// //     const dispatch = useDispatch();

// //     useEffect(()=> {
// //         const setCourseSpecificDetails = async() => {
// //               const courseData = await getFullDetailsOfCourse(courseId, token);
// //               dispatch(setCourseSectionData(courseData.courseDetails.courseContent));
// //               dispatch(setEntireCourseData(courseData.courseDetails));
// //               dispatch(setCompletedLectures(courseData.completedVideos));
// //               let lectures = 0;
// //               courseData?.courseDetails?.courseContent?.forEach((sec) => {
// //                 lectures += sec.subSection.length
// //               })  
// //               dispatch(setTotalNoOfLectures(lectures));
// //         }
// //         setCourseSpecificDetails();
// //     },[]);


// //   return (
// //     <>
// //         <div>
// //             <VideoDetailsSidebar setReviewModal={setReviewModal} />
// //             <div>
// //                 <Outlet />
// //             </div>
// //             {reviewModal && (<CourseReviewModal setReviewModal={setReviewModal} />)}
// //         </div>
        
// //     </>
// //   )
// // }

// // export default ViewCourse

// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Outlet, useParams, useNavigate } from "react-router-dom";
// import { getFullDetailsOfCourse } from "../services/operations/courseDetailsAPI";
// import {
//   setCompletedLectures,
//   setCourseSectionData,
//   setEntireCourseData,
//   setTotalNoOfLectures,
// } from "../slices/viewCourseSlice";

// import VideoDetailsSidebar from "../components/core/viewCourse/VideoDetailsSidebar";
// import CourseReviewModal from "../components/core/viewCourse/CourseReviewModal";

// const ViewCourse = () => {
//   const [reviewModal, setReviewModal] = useState(false);

//   const { courseId } = useParams();
//   const { token } = useSelector((state) => state.auth);
//   const dispatch = useDispatch();

//   useEffect(() => {
//     const fetchCourse = async () => {
//       try {
//         const courseData = await getFullDetailsOfCourse(courseId, token);

//         dispatch(
//           setCourseSectionData(courseData?.courseDetails?.courseContent)
//         );
//         dispatch(setEntireCourseData(courseData?.courseDetails));
//         dispatch(setCompletedLectures(courseData?.completedVideos));

//         let lectures = 0;
//         courseData?.courseDetails?.courseContent?.forEach((sec) => {
//           lectures += sec.subSection.length;
//         });

//         dispatch(setTotalNoOfLectures(lectures));
//       } catch (err) {
//         console.log("Error fetching course", err);
//       }
//     };

//     fetchCourse();
//   }, [courseId, token, dispatch]);

//   return (
//     <div className="flex min-h-screen bg-richblack-900 text-white">
//       {/* Sidebar */}
//       <VideoDetailsSidebar setReviewModal={setReviewModal} />

//       {/* Main Content */}
//       <div className="flex-1 p-6">
//         <Outlet />
//       </div>

//       {/* Modal */}
//       {reviewModal && (
//         <CourseReviewModal setReviewModal={setReviewModal} />
//       )}
//     </div>
//   );
// };

// export default ViewCourse;



import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useParams } from "react-router-dom";
import { getFullDetailsOfCourse } from "../services/operations/courseDetailsAPI";
import {
  setCompletedLectures,
  setCourseSectionData,
  setEntireCourseData,
  setTotalNoOfLectures,
} from "../slices/viewCourseSlice";

import VideoDetailsSidebar from "../components/core/viewCourse/VideoDetailsSidebar";
import CourseReviewModal from "../components/core/viewCourse/CourseReviewModal";

const ViewCourse = () => {
  const [reviewModal, setReviewModal] = useState(false);

  const { courseId } = useParams();
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const courseData = await getFullDetailsOfCourse(courseId, token);

        dispatch(
          setCourseSectionData(courseData?.courseDetails?.courseContent)
        );
        dispatch(setEntireCourseData(courseData?.courseDetails));
        dispatch(setCompletedLectures(courseData?.completedVideos));

        let lectures = 0;
        courseData?.courseDetails?.courseContent?.forEach((sec) => {
          lectures += sec.subSection.length;
        });

        dispatch(setTotalNoOfLectures(lectures));
      } catch (err) {
        console.log("Error fetching course", err);
      }
    };

    fetchCourse();
  }, [courseId, token, dispatch]);

  return (
    <div className="flex h-screen bg-richblack-900 text-white overflow-hidden">

      {/* Sidebar */}
      <div className="w-[300px] border-r border-richblack-700">
        <VideoDetailsSidebar setReviewModal={setReviewModal} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Top Bar (NEW UI 🔥) */}
        <div className="h-[60px] flex items-center justify-between px-6 border-b border-richblack-700 bg-richblack-800">
          <h1 className="text-lg font-semibold">
            Learning Mode
          </h1>

          <button
            onClick={() => setReviewModal(true)}
            className="bg-yellow-400 text-black px-4 py-1 rounded-md font-medium hover:bg-yellow-300"
          >
            Add Review
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </div>

      </div>

      {/* Modal */}
      {reviewModal && (
        <CourseReviewModal setReviewModal={setReviewModal} />
      )}
    </div>
  );
};

export default ViewCourse;