const jwt = require("jsonwebtoken")
const authenticate= (req,res,next) => {
const authHeader = req.headers.authorization

if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
        success: false,
        error: {
            code: "ACCESS_TOKEN_MISSING",
            message: "Access token is required"
        }
    });
}
const token = authHeader.split(" ")[1]

try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {id:decoded.sub}
    next()
} catch (err) {
    return res.status(401).json({
        success: false,
        error: {
            code: "INVALID_ACCESS_TOKEN",
            message: "Invalid or expired access token"
        }
    });
}}

module.exports={authenticate}