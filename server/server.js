require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const sequelize= require("./config/db.js")
const express = require("express");
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const router = require("./routes/authRoutes.js")
const cookieParser= require("cookie-parser")
app.use(express.json());
app.use(cookieParser());
app.use("/api/v1/auth", router)

async function startServer(PORT){
    try{
        await sequelize.authenticate()
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    }
    catch(err){
        console.log(err.message)
    }
}
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        "success": true,
        "data": {
            "status": "ok"
        }
    })
});
 
startServer(PORT)