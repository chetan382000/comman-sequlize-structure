import express from "express";
import AuthRoute from "../src/auth/auth.routes.js";
import UserRoute from "../src/user/user.routes.js";

const router = express.Router();

router.use("/auth", AuthRoute);
router.use("/user", UserRoute);

export default router;
