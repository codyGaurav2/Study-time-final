// // const  nodemailer = require("nodemailer");

// // const mailSender = async (email, title, body) =>{

// // try{
// //     const transporter = nodemailer.createTransport({
// //         host:process.env.MAIL_HOST,
// //         port: process.env.MAIL_PORT,
// //         secure: false,
// //         auth:{
// //             user :process.env.MAIL_USER,
// //             pass:process.env.MAIL_PASS,
// //         }
// //     })
// //     // test connection
// // transporter.verify((err, success) => {
// //   if (err) console.log("ERROR:", err);
// //   else console.log("SMTP READY ✅");
// // });

// //     let info = await transporter.sendMail({
// //         from: 'StudyNotion || CodeHelp - by Babbar',
// //         to:`${email}`,
// //         subject:`${title}`,
// //         html:`${body}`,
// //     })

// //     console.log(info);
// //     return info;

// // }catch(error){

// //     console.log(error.message);

// // }


// // }


// // module.exports = mailSender;



// const nodemailer = require("nodemailer");

// const mailSender = async (email, title, body) => {
//   try {
//     const transporter = nodemailer.createTransport({
//       host: process.env.MAIL_HOST,
//       port: Number(process.env.MAIL_PORT),
//       secure: false,
//       auth: {
//         user: process.env.MAIL_USER,
//         pass: process.env.MAIL_PASS,
//       },
//     });

//   await transporter.verify();
// console.log("SMTP READY ✅");

//     const info = await transporter.sendMail({
//       from: `"StudyNotion" <${process.env.MAIL_USER}>`,
//       to: email,
//       subject: title,
//       html: body,
//     });

//     console.log("Email sent successfully:", info.messageId);
//     return info;

//   } catch (error) {
//     console.log("Error while sending mail:", error);
//   }
// };

// module.exports = mailSender;


const axios = require("axios");

const mailSender = async (email, title, body) => {
  try {
    const response = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: {
          name: "StudyMantra",
          email: process.env.BREVO_SENDER_EMAIL, // ✅ verified email
        },
        to: [{ email }],
        subject: title,
        htmlContent: body,
      },
      {
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ Email sent:", response.data);
    return response.data;

  } catch (error) {
    console.error("❌ Email failed:", error.response?.data || error.message);
    throw error;
  }
};

module.exports = mailSender;