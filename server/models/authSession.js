const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const AuthSession = sequelize.define("AuthSession", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references:{
            model: "users",
            key: "id"
        }
    },
    refreshTokenHash: {
        type: DataTypes.STRING(64),
        allowNull: false
    },
    expiresAt: {
        type: DataTypes.DATE,
        allowNull: false
    },

    rememberMe: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
}, {
    tableName: "auth_sessions",
    underscored: true,
    timestamps: true
});

module.exports= AuthSession