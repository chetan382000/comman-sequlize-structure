import { DataTypes } from "sequelize";
import sequelize from "./connection.js";

const EmailVerification = sequelize.define(
  "emailVerification",
  {
    email: {
      type: DataTypes.STRING,
      allowNull: false,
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

export default EmailVerification;
