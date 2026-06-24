import authServices from "./auth.services.js";
import { SuccessResponceHandle } from "../common/helper/helper.js";

class authController {

  static async register(req, res) {
    const data = await authServices.register(req.body);
    return res.send(SuccessResponceHandle(200, "Registration successful!", data));
  }

  static async login(req, res) {
    const data = await authServices.login(req.body);
    return res.send(SuccessResponceHandle(200, "Login successful!", data));
  }

  static async refresh_token(req, res) {
    const data = await authServices.refresh_token(req);
    return res.send(SuccessResponceHandle(200, "Success", data));
  }
}

export default authController;
