import transporter from "../config/mail.js";
import { contactEmailTemplate } from "../template/contactEmail.Template.js";

export const sendContactEmail = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const html = contactEmailTemplate({
            name,
            email,
            message,
        });

        await transporter.sendMail({
            from: process.env.GMAIL_USER,
            to: process.env.GMAIL_USER,
            replyTo: email,

            subject: `New Portfolio Message — ${name}`,

            html,


            // Plain-text fallback
            text: `
                    New Portfolio Message

                    Name: ${name}
                    Email: ${email}

                    Message:
                    ${message}

                    Reply to: ${email}
            `,
            });

        return res.status(200).json({
            success: true,
            message: "Message sent successfully",
        });

    } catch (error) {
        console.error("Email error code:", error.code);
        console.error("Email error message:", error.message);
        console.error("Email error response:", error.response);

        return res.status(500).json({
            success: false,
            message: "Failed to send email",
        });
    }
};