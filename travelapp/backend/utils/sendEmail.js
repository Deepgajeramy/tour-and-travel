const nodemailer = require("nodemailer");

//gmail connection
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

//call transporter
const sendEmail = async ({ email, subject, message }) => {
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: subject,
        text: message,
    });
};

module.exports = sendEmail;