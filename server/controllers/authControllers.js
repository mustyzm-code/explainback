const bcrypt = require("bcrypt")
const User = require("../models/user.js")
const jwt = require("jsonwebtoken")
const crypto = require("crypto");
const AuthSession = require("../models/authSession.js")
const register = async (req, res) => {
    const { fullName, email, password } = req.body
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
    const passwordHash = await bcrypt.hash(password, 12)
    const user = await User.create({
        fullName,
        email,
        passwordHash
    })
    return res.status(201).json({
        success: true,
        data: {
            user: {
                id: user.id,
                fullName:
                    user.fullName,
                email: user.email,
                createdAt: user.createdAt
            }
        }
    })
}


const login = async (req, res) => {
    const { email, password, rememberMe } = req.body;

    const user = await User.findOne({ where: { email } })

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
    if (!isPasswordValid) {
        return res.status(401).json({
            success: false,
            error: {
                code: "INVALID_CREDENTIALS",
                message: "Invalid email or password"
            }
        });
    }
    const accessToken = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "15m" })
    const refreshToken = crypto.randomBytes(32).toString("hex");
    const refreshTokenHash = crypto
        .createHash("sha256")
        .update(refreshToken)
        .digest("hex");
    const sessionDuration = rememberMe === true
        ? 30 * 24 * 60 * 60 * 1000
        : 24 * 60 * 60 * 1000;

    const expiresAt = new Date(Date.now() + sessionDuration);

    await AuthSession.create({
        userId: user.id,
        refreshTokenHash,
        expiresAt,
        rememberMe: rememberMe === true
    })

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/api/v1/auth",
        ...(rememberMe === true && { maxAge: sessionDuration })
    });

    return res.status(200).json({
        success: true,
        data: {
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email
            },
            accessToken,
            expiresIn: 900
        }
    })

};

const refresh = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            success: false,
            error: {
                code: "REFRESH_TOKEN_MISSING",
                message: "Refresh token is required"
            }
        });
    }
    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex")
    const session = await AuthSession.findOne({
        where: { refreshTokenHash }
    });

    if (!session) {
        return res.status(401).json({
            success: false,
            error: {
                code: "INVALID_REFRESH_TOKEN",
                message: "Invalid refresh token"
            }
        });
    }
    if (session.expiresAt <= new Date()) {
        return res.status(401).json({
            success: false,
            error: {
                code: "REFRESH_TOKEN_EXPIRED",
                message: "Refresh token has expired"
            }
        });
    }
    const user = await User.findOne({
        where: {id: session.userId}
    })

    if(!user){
        return res.status(401).json({
            success: false,
            error: {
                code: "INVALID_REFRESH_TOKEN",
                message: "Invalid refresh token"
            }
        });
    }

    const newRefreshToken = crypto.randomBytes(32).toString("hex");
    const newRefreshTokenHash = crypto
    .createHash("sha256")
    .update(newRefreshToken)
    .digest("hex"); 

    const [updatedCount] = await AuthSession.update(
        { refreshTokenHash: newRefreshTokenHash },
        {
            where: {
                id: session.id,
                refreshTokenHash
            }
        }
    );
    
    if (updatedCount === 0) {
        return res.status(401).json({
            success: false,
            error: {
                code: "INVALID_REFRESH_TOKEN",
                message: "Refresh token is no longer valid"
            }
        });
    }

    res.cookie("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/api/v1/auth",
        ...(session.rememberMe && {
            maxAge: Math.max(0, new Date(session.expiresAt).getTime() - Date.now())
        })
    });
    const accessToken = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "15m" })
    return res.status(200).json({
        success: true,
        data: {
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email
            },
            accessToken,
            expiresIn: 900
        }
    })

};
const logout = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
        const refreshTokenHash = crypto
            .createHash("sha256")
            .update(refreshToken)
            .digest("hex");
    
        await AuthSession.destroy({
            where: { refreshTokenHash }
        });
    }

    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/api/v1/auth"
    });

    return res.status(200).json({
        success:true,
        data:{
            message: "Logged out succesflly"
        }

    })
};



module.exports = { register, login, refresh, logout }