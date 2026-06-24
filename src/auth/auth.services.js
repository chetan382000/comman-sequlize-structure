import AccessToken from "../../model/accessToken.js";
import RefreshToken from "../../model/refreshToken.js";
import User from "../../model/user.js";
import {
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from "../common/error-exceptions.js";
import authHelper from "../common/helper/authHelper.js";
import { randomStringGenerator } from "../common/helper/helper.js";
import getUserResource from "./resources/userResource.js";

class authServices {

  /**
   * Register a new user with email and password
   */
  static async register(data) {
    const { firstName, lastName, email, password } = data;

    const existingUser = await User.findOne({
      where: { email, isDeleted: false }
    });

    if (existingUser) {
      throw new ConflictException("This email is already registered.", { success: false });
    }

    const hashedPassword = await authHelper.bcryptPassword(password);

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      isVerified: true,
    });

    return authServices._generateTokenResponse(user);
  }

  /**
   * Login with email and password
   */
  static async login(data) {
    const { email, password } = data;

    const user = await User.findOne({
      where: { email, isDeleted: false }
    });

    if (!user) {
      throw new UnauthorizedException("Invalid email or password.", { success: false });
    }

    if (!user.password) {
      throw new UnauthorizedException("Invalid email or password.", { success: false });
    }

    const isMatch = await authHelper.matchHashedPassword(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException("Invalid email or password.", { success: false });
    }

    return authServices._generateTokenResponse(user);
  }

  /**
   * Refresh access token
   */
  static async refresh_token(req) {
    const { token } = req.body;

    const refreshTokenEntry = await RefreshToken.findOne({ where: { token } });
    if (!refreshTokenEntry) {
      throw new UnauthorizedException("Invalid refresh token.", { success: false });
    }

    const user = await User.findOne({ where: { id: refreshTokenEntry.userId } });
    if (!user) {
      throw new NotFoundException("User not found.", { success: false });
    }

    const randomString = randomStringGenerator();

    const tokens = await authHelper.tokenGenerator({
      id: user.id,
      jti: randomString,
    });

    const accessTokenget = await authHelper.storeAccessToken(user, randomString);
    const refreshTokenGet = await authHelper.storeRefreshToken(tokens, user.id);

    await RefreshToken.destroy({ where: { token } });

    return {
      ...new getUserResource(user),
      auth: {
        tokenType: "Bearer",
        accessToken: tokens,
        refreshToken: refreshTokenGet.token,
        expiresIn: accessTokenget.expireAt.getTime(),
      },
    };
  }

  /**
   * Shared: generate JWT access + refresh tokens for a user
   */
  static async _generateTokenResponse(user) {
    const randomString = randomStringGenerator();

    const token = await authHelper.tokenGenerator({ id: user.id, jti: randomString });
    const accessTokenRecord = await authHelper.storeAccessToken(user, randomString);
    user.token = token;
    const refreshTokenRecord = await authHelper.storeRefreshToken(token, user.id);

    return {
      ...new getUserResource(user),
      auth: {
        tokenType: "Bearer",
        accessToken: token,
        refreshToken: refreshTokenRecord.token,
        expiresIn: accessTokenRecord.expireAt.getTime(),
      },
    };
  }
}

export default authServices;
