import express from "express";
import dotenv from 'dotenv'
import connectDB from'./Config/Db.js'
import router from "./routes/auth.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();

const app = express();
const port = process.env.PORT || 8000

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", router)

app.get("/", (req,res) =>{
    res.send("Hello world")
})

app.listen(port, ()=>{
    connectDB()
    console.log(`Server is running on port ${port}`)
} )