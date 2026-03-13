import jwt from "jsonwebtoken"
import { v4 as uuidv4 } from "uuid"

export const generateTicketCode = () => {
    return uuidv4()
}

export const generateToken = (user) => {

    return jwt.sign(
        { user: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    )

}