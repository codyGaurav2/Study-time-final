// // const mongoose = require("mongoose");
// // const mailSender = require("../utils/mailSender");
// // const emailTemplate = require("../templates/emailVerificationTemplate");


// // const OTPSchema = new mongoose.Schema({
// //     email:{
// //         type:String,
// //         required:true,
// //     },
// //     otp:{
// //         type:String,
// //         required:true,
// //     },
// //     createdAt:{
// //         type:Date,
// //         default:Date.now,
// //         expires: 60 * 5,
// //     }
// // });

// // async function sendVerificationEmail(email,otp) {

// //     //create a transported to send emails

// //     //definde email options

// //     // snd email

// //     try{

// //         const mailResponse = await mailSender(
// //             email,
// //             "VErification Email",
// //             emailTemplate(otp),
// //         );

// //         	console.log("Email sent successfully: ", mailResponse.response);

// //     }catch(error){

// //         console.log("Error occurred while sending email: ", error);
// // 		throw error;
        
// //     }
    
// // }



// // OTPSchema.pre("save", async function (next) {
// //   try {
// //     if (this.isNew) {
// //       await sendVerificationEmail(this.email, this.otp);
// //     }
// //     next(); // ✅ continue saving
// //   } catch (error) {
// //     console.log("EMAIL SEND ERROR (OTP):", error);
// //     next(); // ✅ DON'T BLOCK DB SAVE
// //   }
// // });




// // const OTP = mongoose.model("OTP",OTPSchema);

// //  module.exports = OTP;




// const mongoose = require("mongoose");
// const mailSender = require("../utils/mailSender");
// const emailTemplate = require("../templates/emailVerificationTemplate");

// const OTPSchema = new mongoose.Schema({
//   email: {
//     type: String,
//     required: true,
//   },
//   otp: {
//     type: String,
//     required: true,
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//     expires: 60 * 5,
//   },
// });

// // ✅ Send Email Function
// async function sendVerificationEmail(email, otp) {
//   try {
//     const mailResponse = await mailSender(
//       email,
//       "Verification Email",   // ✅ fixed typo
//       emailTemplate(otp)
//     );

//     console.log("Email sent successfully:", mailResponse);
//   } catch (error) {
//     console.log("Error occurred while sending email:", error);
//   }
// }

// // ✅ PRE SAVE HOOK
// OTPSchema.pre("save", async function (next) {
//   try {
//     if (this.isNew) {
//       console.log("Sending OTP to:", this.email); // ✅ debug log
//       await sendVerificationEmail(this.email, this.otp);
//     }
//     next();
//   } catch (error) {
//     console.log("EMAIL SEND ERROR (OTP):", error);
//     next();
//   }
// });

// const OTP = mongoose.model("OTP", OTPSchema);
// module.exports = OTP;


const mongoose = require("mongoose");
const mailSender = require("../utils/mailSender");
const emailTemplate = require("../templates/emailVerificationTemplate");

const OTPSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  otp: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60 * 5,
  },
});

// ✅ Send Email
async function sendVerificationEmail(email, otp) {
  try {
    console.log("📩 Sending OTP to:", email);

    const mailResponse = await mailSender(
      email,
      "Verification Email",
      emailTemplate(otp)
    );

    console.log("✅ Email sent successfully:", mailResponse);
  } catch (error) {
    console.log("❌ Error sending OTP:", error);
  }
}

// // ✅ PRE SAVE HOOK
// OTPSchema.pre("save", async function (next) {
//   try {
//     if (this.isNew) {
//       await sendVerificationEmail(this.email, this.otp);
//     }
//     next();
//   } catch (error) {
//     console.log("❌ EMAIL SEND ERROR:", error);
//     next();
//   }
// });

OTPSchema.pre("save", async function () {
  try {
    if (this.isNew) {
      console.log("📩 Sending OTP to:", this.email);
      await sendVerificationEmail(this.email, this.otp);
    }
  } catch (error) {
    console.log("❌ EMAIL SEND ERROR:", error);
  }
});

const OTP = mongoose.model("OTP", OTPSchema);
module.exports = OTP;