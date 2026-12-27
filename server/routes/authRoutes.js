const express = require ("express")
const router = express.Router()
const { registerValidation, loginValidation, validateRequest } = require("../validators/authValidators");
const {register, login, refresh} = require("../controllers/authControllers.js");
router.post("/register", registerValidation, validateRequest, register)

router.post("/login", loginValidation, validateRequest, login)

router.post("/refresh", refresh)
module.exports = router;