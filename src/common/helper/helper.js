import path from "path";
import fs from "fs";
/**
 * random string generator
 * @param {*} givenLength
 * @returns
 */
export const randomStringGenerator = (givenLength = 70) => {
  const characters =
    givenLength > 10
      ? "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
      : "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  const length = givenLength;
  let randomStr = "";

  for (let i = 0; i < length; i++) {
    const randomNum = Math.floor(Math.random() * characters.length);
    randomStr += characters[randomNum];
  }
  return randomStr;
};

/**
 * randomString : generate random string for given length
 * @param {number} length : length of random string to be generated (default 75)
 * @return {number} : generated random string
 */
export const randomNumberGenerator = (givenLength = 4) => {
  const characters = "123456789";
  const length = givenLength;
  let randomStr = "";

  for (let i = 0; i < length; i++) {
    const randomNum = Math.floor(Math.random() * characters.length);
    randomStr += characters[randomNum];
  }
  return randomStr;
};


export const unlinkFile = (filename) => {
  const deletFilePath = path.join(
    `${__dirname}../../../../public/img/${filename}`
  );
  if (fs.existsSync(deletFilePath)) {
    fs.unlinkSync(deletFilePath);
  }
  return;
};

export const SuccessResponceHandle = (statusCode, message, data, meta) => {
  return {
    status: statusCode,
    success: true,
    message: message,
    data: data,
    meta: meta,
  };
};


