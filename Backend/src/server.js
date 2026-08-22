import express from 'express';
import cors from 'cors';
import dotenv from "dotenv";
dotenv.config();

import contactRoutes from "./routes/contact.route.js";


const app = express();
const PORT = process.env.PORT || 2000

app.use(express.json());

const AllowedOrigins = ["http://localhost:3001","https://nareshpm.vercel.app/"]

app.use(cors({
    origin: AllowedOrigins,
    credentials: true
}))


app.use("/api", contactRoutes);



app.get('/',(req, res) => res.status(200).send("Hello Backend!"));

app.listen(PORT, () => console.log(`server is running in the http:localhost:${PORT}`));