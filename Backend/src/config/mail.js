import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const gmailUser = process.env.GMAIL_USER;
const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

console.log(
  "GMAIL_USER:",
  gmailUser || "MISSING - CHECK ENV VARS ON RENDER"
);

console.log(
  "GMAIL_APP_PASSWORD:",
  gmailPass ? "AVAILABLE" : "MISSING - CHECK ENV VARS ON RENDER"
);

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  family: 4,

  auth: {
    user: gmailUser,
    pass: gmailPass,
  },

  tls: {
    rejectUnauthorized: true,
  },
});

transporter.verify((error) => {
  if (error) {
    console.error("SMTP ERROR:", error.message);
  } else {
    console.log("SMTP READY — connected to Gmail successfully");
  }
});

export default transporter;