import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

const User = sequelize.define(
    "User",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
            },
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                checkPasswordLength(value) {
                    if (value.length < 6) {
                        throw new Error("Password should be at least 6 characters long");
                    }
                },
            },
        },

        role: {
            type: DataTypes.ENUM("user", "admin"),
            defaultValue: "user",
        },

        createdAt: {
            type: DataTypes.DATE
        },

        updatedAt: {
            type: DataTypes.DATE
        }
    },
    {
        paranoid: true,
        hooks: {
            beforeCreate: (user) => {
                if (user.name.length < 2) {
                    throw new Error("Username should be at least 2 characters long");
                }
            },
        },
    }
);
export default User;
