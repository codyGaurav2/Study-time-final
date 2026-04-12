// import React, { useEffect, useRef, useState } from "react"
// import { AiOutlineDown } from "react-icons/ai"
// import { HiOutlineVideoCamera } from "react-icons/hi"

// function CourseSubSectionAccordion({ subSec }) {
//   return (
//     <div>
//       <div className="flex justify-between py-2">
//         <div className={`flex items-center gap-2`}>
//           <span>
//             <HiOutlineVideoCamera />
//           </span>
//           <p>{subSec?.title}</p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default CourseSubSectionAccordion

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