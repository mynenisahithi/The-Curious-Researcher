 import nodemailer from 'nodemailer'

async function sendEmail(to, subject, text) {
  const emailUser = process.env.EMAIL_USER
  const emailPassword = process.env.EMAIL_APP_PASSWORD

  if (!emailUser || !emailPassword) {
    throw new Error('Email configuration is missing in .env')
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPassword
    }
  })

  await transporter.sendMail({
    from: `"The Curious Researcher" <${emailUser}>`,
    to,
    subject,
    text
  })
}

export default sendEmail