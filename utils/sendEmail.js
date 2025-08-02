const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: "mhdieskndari@gmail.com",
        pass: "vlyajtcpsmfdwhtl"
    }
})

const sendEmail = (client, subject, link) => {
    const mailOptions = {
        from: "mhdieskndari@gmail.com",
        to: client,
        subject,
        html: `
              <h2>Welcome!</h2>
      <p>Click the link below to verify your account:</p>
      <a href="${link}">${link}</a>
        `
    }

    return transporter.sendMail(mailOptions);
}

module.exports = sendEmail