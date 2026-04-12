import React from "react"

import Footer from "../components/common/Footer"
import ContactDetails from "../components/ContactPage/ContactDetails"
import ContactForm from "../components/ContactPage/ContactForm"
import ReviewSlide from "../components/common/ReviewSlide"
const Contact = () => {
  return (
    <div>
      <div className="mx-auto mt-20 flex w-11/12 max-w-maxContent flex-col justify-between gap-10 text-white lg:flex-row">
        {/* Contact Details */}
        <div className="lg:w-[40%]">
          <ContactDetails />
        </div>

        {/* Contact Form */}
        <div className="lg:w-[60%]">
          <ContactForm />
        </div>
      </div>
      <div className='w-full bg-richblack-900 text-white py-16'>
  <div className='mx-auto w-11/12 max-w-maxContent flex flex-col items-center gap-10'>

    <h2 className='text-center text-4xl font-semibold'>
      Review from others
    </h2>

    <div className='w-full flex justify-center'>
      <div className='max-w-[400px] w-full'>
        <ReviewSlide />
      </div>
    </div>

  </div>
</div>
      <Footer />
    </div>
  )
}

export default Contact