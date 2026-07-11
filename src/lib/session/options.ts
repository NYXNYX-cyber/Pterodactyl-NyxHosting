import { SessionOptions } from "iron-session";

export interface SessionData {
  userId: string;
  username: string;
  email: string;
  apiKey: string;
}

export const sessionOptions: SessionOptions = {
  cookieName: "nyxhosting_session",
  password: process.env.SESSION_SECRET || "dev-secret-change-me-in-production",
  cookieOptions: {
    secure: false,
    httpOnly: true,
    sameSite: "lax" as const,
    maxAge: 60 * 60 * 24 * 7,
  },
};
