const express = require ("express")
const router = express.Router()
const { registerValidation, loginValidation, validateRequest } = require("../validators/authValidators");
const {register} = require("../controllers/authControllers.js");
const { validate } = require("zod");
router.post("/register", registerValidation, validateRequest, register)

router.post("/login", loginValidation, validateRequest)
module.exports = router;