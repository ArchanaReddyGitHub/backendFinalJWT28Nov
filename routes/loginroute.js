import express from "express";
import loginuserfunc from "../controllers/logincontroller.js";

const loginrouter = express.Router();

loginrouter.post("/login", loginuserfunc);

export default loginrouter;