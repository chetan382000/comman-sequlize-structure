import { DataTypes } from "sequelize";
import sequelize from "./connection.js";

const User = sequelize.define(
  "user",
  {
    firstName: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    lastName: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    countryCode: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    mobileNumber: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
    },
    email: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    password:{
      type: DataTypes.STRING,
      defaultValue: null,
    },
    profileImage: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

  },
  {
    timestamps: true,
  }
);

export default User;
