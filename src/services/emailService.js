const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

const sendVerificationEmail = async (email, token) => {

  const verificationLink = `http://localhost:5000/api/auth/verify-email/${token}`

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Verify your email",
    html: `
      <h2>Email Verification</h2>
      <p>Click the link to verify your email:</p>
      <a href="${verificationLink}">Verify Email</a>
    `
  })
}

module.exports = sendVerificationEmail