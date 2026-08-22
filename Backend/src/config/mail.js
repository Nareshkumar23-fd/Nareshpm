import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const gmailUser = process.env.GMAIL_USER;
// Strip any accidental spaces from the App Password (common copy-paste issue)
const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

console.log("GMAIL_USER:", gmailUser || "MISSING - CHECK ENV VARS ON RENDER");
console.log("GMAIL_APP_PASSWORD:", gmailPass ? "AVAILABLE" : "MISSING - CHECK ENV VARS ON RENDER");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // SSL — required for port 465
  auth: {
    user: gmailUser,
    pass: gmailPass,
  },
  // Needed on some cloud environments (Render/Railway) to avoid TLS issues
  tls: {
    rejectUnauthorized: true,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("SMTP ERROR:", error.message);
  } else {
    console.log("SMTP READY — connected to Gmail successfully");
  }
});

export default transporter;