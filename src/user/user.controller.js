import userServices from "./user.services.js";
import ProfileResource from "./resource/profileResource.js";
import { SuccessResponceHandle } from "../common/helper/helper.js";

class userController {
  static async addProfileDetails(req, res) {
    const data = await userServices.addProfileDetails(req.user, req.body, req.files);
    return res.send(SuccessResponceHandle(200, "Profile completed successfully.", new ProfileResource(data)));
  }

  static async editProfile(req, res) {
    const data = await userServices.editProfile(req.user, req.body, req.files);
    return res.send(SuccessResponceHandle(200, "Profile updated successfully.", new ProfileResource(data)));
  }

  static async getProfile(req, res) {
    const data = await userServices.getProfile(req.user);
    return res.send(SuccessResponceHandle(200, "Profile retrieved successfully.", new ProfileResource(data)));
  }

  static async updateCurrentLocation(req, res) {
    const data = await userServices.updateCurrentLocation(req.user, req.body);
    return res.send(SuccessResponceHandle(200, "Location updated successfully.", new ProfileResource(data)));
  }

  /**
   * update mobile number
   * @param {*} req
   * @param {*} res
   * @returns
   */

  static async updateMobileNumber(req, res) {
    const data = await userServices.updateMobileNumber(req.user, req.body);
    return res.send(
      SuccessResponceHandle(200, "OTP has been sent successfully.", null)
    );
  }

  /**
   * verify update mobile number 
   * @param {*} req
   * @param {*} res
   * @returns
   */

  static async verifyUpdateMobileNumberOtp(req, res) {
    const { data, message } = await userServices.verifyUpdateMobileNumberOtp(req.user, req.body);
    return res.send(
      SuccessResponceHandle(200, message, new ProfileResource(data))
    );
  }

  /**
   * update email
   * @param {*} req
   * @param {*} res
   * @returns
   */

  static async updateEmail(req, res) {
    const data = await userServices.updateEmail(req.user, req.body);
    return res.send(
      SuccessResponceHandle(200, "OTP has been sent successfully.", null)
    );
  }

  /**
   * verify update mobile number 
   * @param {*} req
   * @param {*} res
   * @returns
   */

  static async verifyUpdateEmailOtp(req, res) {
    const { data, message } = await userServices.verifyUpdateEmailOtp(req.user, req.body);
    return res.send(
      SuccessResponceHandle(200, message, new ProfileResource(data))
    );
  }

  static async logout(req, res) {
    await userServices.logout(req.user, req.body);
    return res.send(SuccessResponceHandle(200, "Logged out successfully.", null));
  }

  static async accountDelete(req, res) {
    await userServices.accountDelete(req.user);
    return res.send(SuccessResponceHandle(200, "Account deleted successfully.", null));
  }
}

export default userController;
