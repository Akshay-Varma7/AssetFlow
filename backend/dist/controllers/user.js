import jwt from "jsonwebtoken";
import b from "bcrypt";
import { asyncHandler } from "../helper/asyncHandler.js";
import { User } from "../services/index.js";
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
}
export const signup = asyncHandler(async (req, res) => {
    const { username, password, email } = req.body;
    const hashPswd = await b.hash(password, 5);
    const result = await User.signupS(username, hashPswd, email);
    res.status(200).json({
        message: "user signed up!",
        result
    });
});
export const signin = asyncHandler(async (req, res) => {
    const { username, password } = req.body;
    const userExist = await User.existS(username);
    if (userExist) {
        const isMatch = await b.compare(password, userExist.password);
        if (isMatch) {
            const payload = {
                username: username,
                roles: userExist.roles,
                userId: userExist.id
            };
            const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "15m" });
            res.cookie("token", token, { maxAge: 15 * 60 * 1000 });
            res.json({ message: "login successful" });
        }
        else {
            res.json({ message: "wrong password" });
        }
    }
    else {
        res.json({
            message: "user dne!"
        });
    }
});
//# sourceMappingURL=user.js.map