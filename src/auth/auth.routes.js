import express from "express";
import asycHandler from "express-async-handler";
import validator from "../common/config/joi-validator.js";
import AuthController from "./auth.controller.js";
import {
  loginDto,
  registerDto,
  refresh_token,
} from "./dtos/dto.auth.js";

const router = express.Router();

// POST /api/v1/auth/register — Register new user
router.post("/register", validator.body(registerDto), asycHandler(AuthController.register));

// POST /api/v1/auth/login — Login user
router.post("/login", validator.body(loginDto), asycHandler(AuthController.login));

// POST /api/v1/auth/refresh-token — Refresh JWT token
router.post("/refresh-token", validator.body(refresh_token), asycHandler(AuthController.refresh_token));

export default router;
