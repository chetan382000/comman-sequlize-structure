import dotenv from "dotenv";
dotenv.config();
import Sequelize from "sequelize";

const sequelize = new Sequelize(
  process.env.DB_DATABASE,
  process.env.DB_USERNAME,
  process.env.DB_PASSWORD,
  {
    dialect: process.env.DB_CONNECTION,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    logging: false,
    query: {
      raw: true,
      // nest: true,
    },
  }
);

sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Connected to the database successfully");
  })
  .catch((err) => {
    console.error("❌ Unable to connect to the database:", err);
  });

export default sequelize;
