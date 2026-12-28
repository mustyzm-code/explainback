const express = require ("express")
const router = express.Router()
const { registerValidation, loginValidation, validateRequest } = require("../validators/authValidators");
const {register, login, refresh, logout} = require("../controllers/authControllers.js");
const { authenticate } = require("../middleware/authMiddleware.js");


router.post("/register", registerValidation, validateRequest, register)

router.post("/login", loginValidation, validateRequest, login)

router.post("/refresh", refresh)

router.get("/me", authenticate, (req, res) => {
    return res.status(200).json({
        success: true,
        data: {
            userId: req.user.id
        }
    });
});

router.post("/logout", logout)

module.exports = router;