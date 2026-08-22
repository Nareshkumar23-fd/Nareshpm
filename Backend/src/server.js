import express from 'express';
import cors from 'cors';
import dotenv from "dotenv";
dotenv.config();

import contactRoutes from "./routes/contact.route.js";


const app = express();
const PORT = process.env.PORT || 2000

app.use(express.json());

const AllowedOrigins = [
  process.env.FRONTEND_PROD_URL || "https://nareshpm.vercel.app",
  "http://localhost:5173",
  "http://localhost:3001",
];

console.log("Allowed Origins:", AllowedOrigins);
console.log("GMAIL_USER loaded:", process.env.GMAIL_USER ? "YES" : "NO - CHECK ENV VARS");
console.log("GMAIL_APP_PASSWORD loaded:", process.env.GMAIL_APP_PASSWORD ? "YES" : "NO - CHECK ENV VARS");

app.use(cors({
    origin: AllowedOrigins,
    credentials: true
}))


app.use("/api", contactRoutes);

app.get('/',(req, res) => res.status(200).send("Hello Backend!"));

app.listen(PORT, () => console.log(`server is running in the http:localhost:${PORT}`));