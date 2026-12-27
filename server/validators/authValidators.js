const { body, validationResult } = require('express-validator');


const registerValidation =[
    body("fullName")
    .trim()
    .isLength({min:2, max:80})
    .withMessage("Full name must be between 2 and 80 characters"),

    body("email")
    .trim()
    .isEmail()
    .withMessage("please enter a valid email address")
    
    ,
    body("password")
    .isStrongPassword({
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
      })
      .withMessage('Your password must be at least 8 characters long and include 1 lowercase letter, 1 uppercase letter, 1 number, and 1 special character.')
      .custom(value => typeof value == "string" && Buffer.byteLength(value, "utf8") <= 72)
        .withMessage("Password must not exceed 72 bytes")
];

const loginValidation =[
    body("email")
    .trim()
    .isEmail()
    .withMessage("please enter a valid email address"),
    body("password")
    .isString()
    .bail()
    .notEmpty()
    .withMessage("Password is required"),
    body("rememberMe")
    .optional()
    .isBoolean()
    .withMessage("Remember me must be a boolean")
]

const validateRequest=(req,res,next)=>{
    const errors = validationResult(req)
    if (!errors.isEmpty()){
        return res.status(400).json({
            success:false,
            error: {
                code: "VALIDATION_ERROR",
                details: errors.array().map(({ path, msg }) => ({
                    field: path,
                    message: msg
                }))            
            }
        })
    }
    next()
}

module.exports={loginValidation, registerValidation, validateRequest}