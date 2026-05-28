import type { UserRolesTypes } from "./user-roles.type";

export type LocalStorageType = {
  role?: UserRolesTypes;
  theme?: "true" | "false";
};

export type CookiesType = { token?: string };
