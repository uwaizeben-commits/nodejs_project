const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: 'yourmail@gmail.com',  // Replace with your email
    pass: 'yourpassword'         // Replace with your app password
  }
});

const mailOptions = {
  from: 'yourmail@gmail.com',    // Replace with your email
  to: 'yourmail@gmail.com',      // To self
  subject: 'Sending Email using Node.js',
  text: 'That was easy!'
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});