import { BadRequestException } from "../error-exceptions.js";

const usertype = (validUserType) => {
  return (req, res, next) => {
    const authUserType = req.user.role;
    if (!validUserType.includes(parseInt(authUserType))) {
      throw new BadRequestException("You are not eligible for use this api");
    }
    next();
  };
};

export default usertype;
