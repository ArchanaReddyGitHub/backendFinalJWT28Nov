import express from "express";
import signupModel from "../models/registermodel.js";
import registeruser from "../controllers/registercontroller.js"

const registerrouter = express.Router();


registerrouter.post('/registeruser', registeruser);

export default registerrouter;