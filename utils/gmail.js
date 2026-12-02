
const nodemailer = require('nodemailer');
require('dotenv').config();

let sendemail = async (email, userName) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAILUSER,
                pass: process.env.GMAILPASS
            }
        });

        // Compose your message
        let messageformat = {
            from: process.env.GMAILUSER,
            to: email,
            subject: "Account Creation on Hackhub",
            text: `Hi, ${userName}! Your account has been created successfully.`,
            html: "<b>Account Created Successfully</b>"
        };

        await transporter.sendMail(messageformat);

        console.log('Email sent successfully 🟢');

    } catch (err) {
        console.log('Email not sent 🟥', err.message);
    }
};

module.exports = sendemail;
