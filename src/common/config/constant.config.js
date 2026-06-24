/**
 * Get base url
 * @param {*} path
 * @returns
 */

export function baseUrl(path = "") {
  let url = `${process.env.BASE_URL}:${process.env.PORT}`;
  if (process.env.ENV == "production") {
      url = `${process.env.URL}`;
  }
  return url + (path ? `${path}` : "");
  }

 export function apibaseUrl(path = "")  {
  let url = `${process.env.BASE_URL}:${process.env.PORT}/api/v1`;
  if (process.env.ENV == "production") {
      url = `${process.env.URL}/api/v1`;
  }
  return url + (path ? `${path}` : "");
  }
