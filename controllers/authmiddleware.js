import JWT from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config();

//protected routes=onlyloggedin members can access this.
//how to check whether a person is login - if token is there, then the person is loggedin . token is not there - logout.

const addTocart = async (req, res) => {
    console.log("added to cart")
    res.json({
        success: true,
        message: "Added to cart successfully"
    })
}

const authmiddle = (req, res, next) => {

    //token Verification
    try {
        const token = req.headers.token
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "unauthorised  user"
            })
        }
        const decodetoken = JWT.verify(token, process.env.SECRETJWTCODE);
        req.userId = decodetoken.id

        console.log("decodetoken is: ", decodetoken)
        next()
    } catch (e) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }

}
export {
    addTocart,
    authmiddle
}