import { sendEmail } from "../../services/email.service.js"

export const createContact = async (req, res, next) => {
  try {

    const { name, email, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({
        error: "All fields are required"
      })
    }

    await sendEmail({ name, email, message })

    res.status(200).json({
      success: true,
      message: "Message sent successfully"
    })

  } catch (error) {
    next(error)
  }
}