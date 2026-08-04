import { createSlug } from "../functions";

export const PATHS = {
  HOME: "/",
  LOGIN: "/auth/login",
  SIGNUP: "/auth/signup",
  VERIFY_OTP: "/auth/verify-otp",
  DEBATE_DIRECTORY: "/debate/directory",
  DEBATE_DETAILS: (title: string, id: string) => {
    return `/debate/${createSlug(title)}?id=${id}`;
  },
  CREATE_DEBATE: "/debate/create",
} as const;

export const BASE_URL = window.location.origin;
