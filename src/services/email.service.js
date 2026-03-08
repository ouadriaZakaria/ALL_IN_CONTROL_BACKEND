import nodemailer from "nodemailer"

export const sendEmail = async ({ name, email, message }) => {

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })

  const mailOptions = {
    from: email,
    to: process.env.COMPANY_EMAIL,
    subject: `New Contact from ${name}`,
    text: message
  }

  await transporter.sendMail(mailOptions)
}