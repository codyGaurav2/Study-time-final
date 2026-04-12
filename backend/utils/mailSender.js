// const  nodemailer = require("nodemailer");

// const mailSender = async (email, title, body) =>{

// try{
//     const transporter = nodemailer.createTransport({
//         host:process.env.MAIL_HOST,
//         port: process.env.MAIL_PORT,
//         secure: false,
//         auth:{
//             user :process.env.MAIL_USER,
//             pass:process.env.MAIL_PASS,
//         }
//     })
//     // test connection
// transporter.verify((err, success) => {
//   if (err) console.log("ERROR:", err);
//   else console.log("SMTP READY ✅");
// });

//     let info = await transporter.sendMail({
//         from: 'StudyNotion || CodeHelp - by Babbar',
//         to:`${email}`,
//         subject:`${title}`,
//         html:`${body}`,
//     })

//     console.log(info);
//     return info;

// }catch(error){

//     console.log(error.message);

// }


// }


// module.exports = mailSender;





const nodemailer = require("nodemailer");
console.log("MAIL_HOST:", process.env.MAIL_HOST);
console.log("MAIL_PORT:", process.env.MAIL_PORT);
const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT), // ✅ fix
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

// ✅ verify once when server starts
transporter.verify((err, success) => {
  if (err) {
    console.log("SMTP ERROR ❌:", err);
  } else {
    console.log("SMTP READY ✅");
  }
});

const mailSender = async (email, title, body) => {
  try {
    let info = await transporter.sendMail({
      from: `"StudyNotion" <${process.env.MAIL_USER}>`, // ✅ important fix
      to: email,
      subject: title,
      html: body,
    });

    console.log("MAIL SENT ✅:", info.messageId);
    return info;

  } catch (error) {
    console.log("MAIL ERROR ❌:", error.message);
    throw error; // ✅ important
  }
};

module.exports = mailSender;