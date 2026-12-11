import mongoose from "mongoose"
import bcrypt from "bcrypt"

const signupSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
})

let signupModel = mongoose.model("register", signupSchema)
export default signupModel