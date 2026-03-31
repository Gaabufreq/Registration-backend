import jwt from "jsonwebtoken";


export const genToken = async (userId) => {
    try {
        let token = jwt.sign({userId},process.env.JWT_SECRET, {expiresIn: "4d"})
        return token;
    } catch (error) {
        console.log(  "Token Error", error.message)
        return null
    }
}

