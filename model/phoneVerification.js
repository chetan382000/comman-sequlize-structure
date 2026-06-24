import { DataTypes } from "sequelize";
import sequelize from "./connection.js";

const PhoneVerification = sequelize.define(
    "phoneVerification",
    {
        countryCode: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        mobileNumber: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        role: {
            type: DataTypes.INTEGER,
            allowNull: false,
            // 1 = customer | 2 = seller
        },
        otp: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        timestamps: true,
    }
);

export default PhoneVerification;
