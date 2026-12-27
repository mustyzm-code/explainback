const bcrypt= require("bcrypt")
const User = require("../models/user.js")
const jwt = require("jsonwebtoken")
const crypto = require("crypto");
const AuthSession = require("../models/authSession.js")
const register = async (req,res) =>{
    const {fullName, email, password}=req.body
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
        return res.status(409).json({
            success: false,
            error: {
                code: "EMAIL_ALREADY_EXISTS",
                message: "Email already exists"
            }
        });
    }
    const passwordHash= await bcrypt.hash(password, 12)
    const user= await User.create({
        fullName,
        email,
        passwordHash
    })
    return res.status(201).json({
        success:true,
        data: {
            user: {
                id:user.id,
                fullName:
                user.fullName,
                email: user.email,
                createdAt:user.createdAt
            }
        }
    })
}


const login = async (req, res) => {
    const { email, password, rememberMe } = req.body;

    const user = await User.findOne({where: {email}})

    if (!user) {
        return res.status(401).json({
            success: false,
            error: {
                code: "INVALID_CREDENTIALS",
                message: "Invalid email or password"
            }
        });
    }
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid){
        return res.status(401).json({
            success: false,
            error: {
                code: "INVALID_CREDENTIALS",
                message: "Invalid email or password"
            }
        });
    }
    const accessToken = jwt.sign({sub: user.id}, process.env.JWT_SECRET, {expiresIn: "15m"})
    const refreshToken = crypto.randomBytes(32).toString("hex");
    const refreshTokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");
};

module.exports ={register}