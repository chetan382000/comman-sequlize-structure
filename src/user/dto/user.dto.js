import Joi from "joi";

export const addProfileDetailsDto = Joi.object().keys({
  firstName: Joi.string().required().messages({
    "string.empty": "First name is required.",
    "any.required": "First name is required.",
  }),
  lastName: Joi.string().optional(),
  email: Joi.string().email().optional(),
  profileImage:Joi.string().optional(),
});

export const editProfile = Joi.object().keys({
  firstName: Joi.string().optional(),
  lastName: Joi.string().optional(),
  email: Joi.string().email().optional(),
  isEnableNotification: Joi.boolean().optional(),
});

export const updateLocationDto = Joi.object().keys({
  currentLocation: Joi.string().optional(),
  lat: Joi.number().required(),
  long: Joi.number().required(),
});

export const logoutDto = Joi.object().keys({
  deviceId: Joi.string().required(),
});

export const updateMobileNumberDto = Joi.object().keys({
  role: Joi.number().valid(1,2).required(),
  mobileNumber: Joi.number().required(),
  countryCode: Joi.string().required(),
})

export const verifyUpdateMobileNumberOtpDto = Joi.object().keys({
  role: Joi.number().valid(1,2).required(),
  mobileNumber: Joi.number().required(),
  countryCode: Joi.string().required(),
  otp: Joi.number().required().messages({
    "string.empty": "OTP Required",
  }),
})

export const updateEmailDto = Joi.object().keys({
  role: Joi.number().valid(1,2).required(),
  email: Joi.string().email().required(),
})

export const verifyUpdateEmailOtpDto = Joi.object().keys({
  role: Joi.number().valid(1,2).required(),
  email: Joi.string().email().required(),
  otp: Joi.number().required().messages({
    "string.empty": "OTP Required",
  }),
})