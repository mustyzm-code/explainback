const { DataTypes } = require("sequelize")
const sequelize=   require("../config/db.js")

const User = sequelize.define("User", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4, primaryKey:true
    },
    fullName:{
        type: DataTypes.STRING(80),allowNull: false
    },
    email:{
        type: DataTypes.STRING(254),
        allowNull: false,
        unique:true //not same email
    },
    passwordHash: {
        type: DataTypes.STRING(255),
        allowNull:false
    }
}, {
    tableName: "users",
    underscored: true,
    timestamps: true
});



module.exports=User