import type { RequestHandler } from "express";
import { AppError } from "../common/errors/app-error.js";
import { verifyAccessToken } from "../common/utils/jwt.util.js";

export const authenticate: RequestHandler = (
  req,
  _res,
  next,
) => {
  const authorization = req.get("authorization");

  if (!authorization) {
    return next(
      new AppError(
        "Authentication required",
        401,
        "UNAUTHORIZED",
      ),
    );
  }

  const match = /^Bearer\s+(\S+)$/i.exec(authorization);

  if (!match) {
    return next(
      new AppError(
        "Invalid authorization format",
        401,
        "UNAUTHORIZED",
      ),
    );
  }

  const token = match[1];

  try {
    req.user = verifyAccessToken(token!);
    next();
  } catch {
    next(
      new AppError(
        "Invalid or expired access token",
        401,
        "INVALID_TOKEN",
      ),
    );
  }
};
