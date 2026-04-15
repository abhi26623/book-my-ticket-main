import ApiError from "../../common/utils/api_error.js";
import { verifyAccessToken } from "../../common/utils/jwt.utils.js";

const authenticate = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return next(ApiError.unauthorized("Not authenticated"));
    }

    const decoded = verifyAccessToken(token); 

    req.user = decoded; 

    next(); 
  } catch (err) {
    next(ApiError.unauthorized("Invalid or expired token"));
  }
};

export { authenticate };