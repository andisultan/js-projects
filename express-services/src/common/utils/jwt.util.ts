import "dotenv/config";
import jwt, { type SignOptions } from "jsonwebtoken";
import type { UserRole } from "../../generated/prisma/client.js";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? "15m";

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined");
}

interface AccessTokenPayload {
  id: string;
  role: UserRole;
}

function isUserRole(value: unknown): value is UserRole {
  return value === "USER" || value === "ADMIN";
}

export function signAccessToken(
  user: AccessTokenPayload,
): string {
  return jwt.sign(
    {
      role: user.role,
    },
    JWT_SECRET!,
    {
      subject: user.id,
      expiresIn: JWT_EXPIRES_IN as SignOptions["expiresIn"],
      algorithm: "HS256",
    },
  );
}

export function verifyAccessToken(
  token: string,
): AccessTokenPayload {
  const decoded = jwt.verify(token, JWT_SECRET!, {
    algorithms: ["HS256"],
  });

  if (
    typeof decoded === "string" ||
    typeof decoded.sub !== "string" ||
    !isUserRole(decoded.role)
  ) {
    throw new Error("Invalid access token payload");
  }

  return {
    id: decoded.sub,
    role: decoded.role,
  };
}
