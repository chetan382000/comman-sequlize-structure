import User from "../../model/user.js";
import {
  NotFoundException,
  ConflictException,
  PreconditionFailedException,
} from "../common/error-exceptions.js";
import path from "path";
import { promises as fs } from "fs";
import { fileURLToPath } from "url";
import AccessToken from "../../model/accessToken.js";
import PhoneVerification from "../../model/phoneVerification.js";
import EmailVerification from "../../model/emailVerification.js";
import { randomNumberGenerator } from "../common/helper/helper.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const profileDir = path.join(__dirname, "../../media/profile");
fs.mkdir(profileDir, { recursive: true }).catch(console.error);

class userService {
  static async addProfileDetails(auth, data, files) {
    let user = await User.findOne({ where: { id: auth.id, isDeleted: false } });
    if (!user) {
      throw new NotFoundException("User not found.");
    }

    const updateData = {
      firstName: data.firstName,
      isProfileCompleted: true,
    };

    if (data.lastName !== undefined) updateData.lastName = data.lastName;
    if (data.email !== undefined) updateData.email = data.email;

    if (files && files.profileImage) {
      updateData.profileImage = files.profileImage[0].filename;
    }

    await User.update(updateData, { where: { id: user.id } });
    return User.findOne({ where: { id: auth.id } });
  }

  static async editProfile(auth, data, files) {
    let user = await User.findOne({ where: { id: auth.id, isDeleted: false } });
    if (!user) {
      throw new NotFoundException("User not found.");
    }

    const updateData = {};

    if (files && files.profileImage) {
      if (user.profileImage) {
        const fullPath = path.join(__dirname, "../../media/profile", user.profileImage);
        try {
          await fs.access(fullPath);
          await fs.unlink(fullPath);
        } catch (_) {}
      }
      updateData.profileImage = files.profileImage[0].filename;
    }

    if (data.firstName !== undefined) updateData.firstName = data.firstName;
    if (data.lastName !== undefined) updateData.lastName = data.lastName;
    if (data.email !== undefined) updateData.email = data.email;
    if (data.isEnableNotification !== undefined) updateData.isEnableNotification = data.isEnableNotification;

    if (updateData.firstName || updateData.profileImage) {
      updateData.isProfileCompleted = true;
    }

    if (Object.keys(updateData).length > 0) {
      await User.update(updateData, { where: { id: user.id } });
      user = await User.findOne({ where: { id: auth.id } });
    }

    return user;
  }

  static async getProfile(auth) {
    const user = await User.findOne({ where: { id: auth.id, isDeleted: false } });
    if (!user) {
      throw new NotFoundException("User not found.");
    }
    return user;
  }

  static async updateCurrentLocation(auth, data) {
    const [updatedRows] = await User.update(
      {
        lat: data.lat,
        long: data.long,
        currentLocation: data.currentLocation || null,
      },
      { where: { id: auth.id } }
    );

    if (updatedRows === 0) {
      throw new NotFoundException("User not found.");
    }

    return User.findOne({ where: { id: auth.id } });
  }

  /**
   * Send OTP to new mobile number for update
   */
  static async updateMobileNumber(auth, data) {
    const { role, countryCode, mobileNumber } = data;

    const existing = await User.findOne({
      where: { countryCode, mobileNumber, role, isDeleted: false, isVerified: true },
    });
    if (existing) {
      throw new ConflictException("Mobile number already exists.", { success: false });
    }

    const otp = randomNumberGenerator(6);

    const record = await PhoneVerification.findOne({ where: { countryCode, mobileNumber, role } });
    if (record) {
      await PhoneVerification.update({ otp }, { where: { countryCode, mobileNumber, role } });
    } else {
      await PhoneVerification.create({ countryCode, mobileNumber, role, otp });
    }

    if (process.env.ENV === "production") {
      await client.messages.create({
        from: process.env.TWILIO_PHONE_NUMBER,
        to: `${countryCode}${mobileNumber}`,
        body: `Your ${process.env.APP_NAME} verification code is: ${otp}`,
        provideFeedback: true,
      });
    }
  }

  /**
   * Verify OTP and apply new mobile number
   */
  static async verifyUpdateMobileNumberOtp(auth, data) {
    const { role, countryCode, mobileNumber, otp } = data;

    const record = await PhoneVerification.findOne({ where: { countryCode, mobileNumber, role } });
    if (!record) {
      throw new NotFoundException("OTP not found. Please request a new one.", { success: false });
    }

    if (process.env.ENV === "production") {
      if (otp != record.otp) {
        throw new PreconditionFailedException("Invalid OTP.", { success: false });
      }
      const expiryTime = new Date(record.updatedAt.getTime() + 10 * 60 * 1000);
      if (Date.now() > expiryTime) {
        throw new PreconditionFailedException("OTP has expired. Please request a new one.", { success: false });
      }
    } else {
      if (otp != 123456) {
        throw new PreconditionFailedException("Invalid OTP.", { success: false });
      }
    }

    await User.update({ countryCode, mobileNumber }, { where: { id: auth.id } });
    await PhoneVerification.destroy({ where: { countryCode, mobileNumber, role } });

    const updatedUser = await User.findByPk(auth.id);
    return { data: updatedUser, message: "Mobile number updated successfully." };
  }

  /**
   * Send OTP to new email for update
   */
  static async updateEmail(auth, data) {
    const { role, email } = data;

    const existing = await User.findOne({ where: { email, role, isDeleted: false } });
    if (existing) {
      throw new ConflictException("This email is already registered with another account.", { success: false });
    }

    const otp = randomNumberGenerator(6);

    const record = await EmailVerification.findOne({ where: { email } });
    if (record) {
      await EmailVerification.update({ otp }, { where: { email } });
    } else {
      await EmailVerification.create({ email, otp });
    }

    if (process.env.ENV === "production") {
      await sendMail(
        {
          to: email,
          subject: `Verification Code for ${process.env.APP_NAME}`,
          data: { otp },
        },
        "sendotp"
      );
    }
  }

  /**
   * Verify OTP and apply new email
   */
  static async verifyUpdateEmailOtp(auth, data) {
    const { email, otp } = data;

    const record = await EmailVerification.findOne({ where: { email } });
    if (!record) {
      throw new NotFoundException("OTP not found. Please request a new one.", { success: false });
    }

    if (process.env.ENV === "production") {
      if (otp != record.otp) {
        throw new PreconditionFailedException("Invalid OTP.", { success: false });
      }
      const expiryTime = new Date(record.updatedAt.getTime() + 10 * 60 * 1000);
      if (Date.now() > expiryTime) {
        throw new PreconditionFailedException("OTP has expired. Please request a new one.", { success: false });
      }
    } else {
      if (otp != 123456) {
        throw new PreconditionFailedException("Invalid OTP.", { success: false });
      }
    }

    await User.update({ email }, { where: { id: auth.id } });
    await EmailVerification.destroy({ where: { email } });

    const updatedUser = await User.findByPk(auth.id);
    return { data: updatedUser, message: "Email updated successfully." };
  }

  static async logout(authUser, data) {
    const { deviceId } = data;
    await FcmToken.destroy({ where: { userId: authUser.id, deviceId } });
    await AccessToken.update({ isRevoked: true }, { where: { token: authUser.jti } });
  }

  static async accountDelete(authUser) {
    const user = await User.findOne({ where: { id: authUser.id, isDeleted: false } });
    if (!user) {
      throw new NotFoundException("User not found.");
    }
    await FcmToken.destroy({ where: { userId: authUser.id } });
    await User.update({ isDeleted: true }, { where: { id: authUser.id } });
  }
}

export default userService;
