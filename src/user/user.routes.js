import asycHandler from "express-async-handler";
import express from "express";
import userController from "./user.controller.js";
import authenticateUser from "../common/middleware/authenticate-user.js";
import validator from "../common/config/joi-validator.js";
import storeFiles from "../common/middleware/store-files.js";
import { addProfileDetailsDto, editProfile, updateLocationDto, logoutDto, updateMobileNumberDto, verifyUpdateMobileNumberOtpDto, updateEmailDto, verifyUpdateEmailOtpDto } from "./dto/user.dto.js";
import usertype from "../common/middleware/check-usertype.js";

const router = express.Router();

router.put(
  "/add-profileDetails",
  authenticateUser,
  // usertype([ROLE.CUSTOMER]),
  storeFiles("media/profile", ["profileImage"]),
  validator.body(addProfileDetailsDto),
  asycHandler(userController.addProfileDetails)
);

router.put(
  "/edit-profile",
  authenticateUser,
  storeFiles("media/profile", ["profileImage"]),
  validator.body(editProfile),
  asycHandler(userController.editProfile)
);

router.get(
  "/get-profile",
  authenticateUser,
  asycHandler(userController.getProfile)
);

router.put(
  "/update-location",
  authenticateUser,
  // usertype([ROLE.CUSTOMER]),
  validator.body(updateLocationDto),
  asycHandler(userController.updateCurrentLocation)
);

router.put("/update-mobileNumber",
  authenticateUser,
  validator.body(updateMobileNumberDto),
  asycHandler(userController.updateMobileNumber))

router.put("/verify-update-mobileNumber-otp",
  authenticateUser,
  validator.body(verifyUpdateMobileNumberOtpDto),
  asycHandler(userController.verifyUpdateMobileNumberOtp))

router.put("/update-email",
  authenticateUser,
  validator.body(updateEmailDto),
  asycHandler(userController.updateEmail))
  
router.put("/verify-update-email-otp",
  authenticateUser,
  validator.body(verifyUpdateEmailOtpDto),
  asycHandler(userController.verifyUpdateEmailOtp))  


router.post(
  "/logout",
  authenticateUser,
  validator.body(logoutDto),
  asycHandler(userController.logout)
);

router.delete(
  "/accountDelete",
  authenticateUser,
  asycHandler(userController.accountDelete)
);



export default router;
