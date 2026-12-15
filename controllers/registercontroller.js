import signupModel from "../models/registermodel.js";
import JWT from "jsonwebtoken"
import bcrypt from "bcrypt"
import dotenv from "dotenv"

dotenv.config();


const registeruser = async (req, res) => {
    try {
        const {
            username,
            email,
            password
        } = req.body;

        console.log("received data: ", req.body)
        // Check whether user already exists
        const existingUser = await signupModel.findOne({
            email
        });
        if (existingUser) {
            return res.json({
                success: false,
                message: "User already exists with this email, please login"
            });
        }
        const salt = await bcrypt.genSalt(10);

        const hashedpswd = await bcrypt.hash(password, salt);

        console.log(hashedpswd)

        //create new user
        const newuser = new signupModel({

            username,
            email,
            password: hashedpswd
        });
        console.log("New user created successfully", newuser);

        const user = await newuser.save()
        console.log('User registered successfully:', user)

        //Generate JWT token 
        const id = user._id

        const token = JWT.sign({
            id
        }, process.env.SECRETJWTCODE, {
            expiresIn: '7d'
        })

        return res.json({
            success: true,
            message: "New user registeres successfully",
            token
        })
    } catch (err) {
        console.log("Registration error:", err.message)
        return res.status(500).json({
            success: false,
            message: err.message
        });
    };
}
export default registeruser