import type { CookiesType } from "../types";
import Cookies from "js-cookie";

export const WrappedCookies = {
  get: <K extends keyof CookiesType>(key: K): CookiesType[K] | undefined => {
    const item = Cookies.get(key);
    if (!item) return undefined;

    try {
      return JSON.parse(item) as CookiesType[K];
    } catch {
      // Fallback if the cookie is just a plain string (like a JWT)
      return item as CookiesType[K];
    }
  },

  set: <K extends keyof CookiesType>(
    key: K,
    value: CookiesType[K],
    options?: Cookies.CookieAttributes,
  ): void => {
    const stringValue =
      typeof value === "string" ? value : JSON.stringify(value);
    Cookies.set(key, stringValue, options);
  },

  remove: (
    key: keyof CookiesType,
    options?: Cookies.CookieAttributes,
  ): void => {
    Cookies.remove(key, options);
  },
};
