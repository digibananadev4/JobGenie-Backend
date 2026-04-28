export const roleMiddleware = (...roles) => {
  return (req, res, next) => {

    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "User does not have the required role to access this resource",
      });
    }

    next();
  };
};