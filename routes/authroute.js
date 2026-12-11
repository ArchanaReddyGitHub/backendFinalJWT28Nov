import express from "express"
import {
    addTocart,
    authmiddle
} from "../controllers/authmiddleware.js"

const authroute = express.Router();

authroute.get('/addtocart', authmiddle, addTocart)

export default authroute