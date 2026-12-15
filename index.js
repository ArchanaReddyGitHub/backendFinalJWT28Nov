import express from "express";
import dbconnect from "./db.js";
import registerrouter from "./routes/registerroute.js";
import loginrouter from "./routes/loginroute.js";
import authroute from "./routes/authroute.js";
import dotenv from "dotenv"
import cors from 'cors';

const app = express();
let portno = process.env.PORT;

app.use(cors());
app.use(cors({
    origin: 'https://frondendfinalpractice.onrender.com/'
}));

dotenv.config();

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

dbconnect()

app.use("/signupuser", registerrouter);

app.use('/loginuser', loginrouter);

app.use('/auth', authroute)

app.listen(portno, () => {
    console.log("Server is running on port 3000");
});
