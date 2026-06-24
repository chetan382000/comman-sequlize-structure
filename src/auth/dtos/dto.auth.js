import Joi from "joi";

export const registerDto = Joi.object({
    firstName: Joi.string().required().messages({
        "string.empty": "First name is required.",
        "any.required": "First name is required.",
    }),
    lastName: Joi.string().required().messages({
        "string.empty": "Last name is required.",
        "any.required": "Last name is required.",
    }),
    email: Joi.string().email().required().messages({
        "string.empty": "Email is required.",
        "string.email": "Email must be a valid email address.",
        "any.required": "Email is required.",
    }),
    password: Joi.string().min(6).required().messages({
        "string.empty": "Password is required.",
        "string.min": "Password must be at least 6 characters.",
        "any.required": "Password is required.",
    }),
    confirmPassword: Joi.any().valid(Joi.ref("password")).required().messages({
        "any.only": "Confirm password must match password.",
        "any.required": "Confirm password is required.",
    }),
});

export const loginDto = Joi.object({
    email: Joi.string().email().required().messages({
        "string.empty": "Email is required.",
        "string.email": "Email must be a valid email address.",
        "any.required": "Email is required.",
    }),
    password: Joi.string().required().messages({
        "string.empty": "Password is required.",
        "any.required": "Password is required.",
    }),
});

export const refresh_token = Joi.object({
    token: Joi.string().trim().required().messages({
        "string.empty": "Token is required.",
        "any.required": "Token is required.",
    }),
});
