import signupModel from "../models/registermodel.js";
import JWT from 'jsonwebtoken'
import bcrypt from "bcrypt"
import dotenv from "dotenv"

dotenv.config();

const loginuserfunc = async (req, res) => {
    try {
        const {
            email,
            password
        } = req.body;
        console.log(req.body);

        const loginuser = await signupModel.findOne({
            email
        });
        console.log(loginuser)

        if (!loginuser) {
            return res.status(404).json({
                success: false,
                message: "Email not registered"
            });
        }
        const pswdstatus = await bcrypt.compare(password, loginuser.password)

        if (!pswdstatus) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password"
            });
        }
        // Generate JWT token
        const id = loginuser._id;
        const token = JWT.sign({
            id
        }, process.env.SECRETJWTCODE, {
            expiresIn: '7d'
        })
        res.status(201).json({
            message: "succeful login",
            token
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}
export default loginuserfunc;