import type { UserRoles } from "../constants";

export type UserRolesTypes = (typeof UserRoles)[keyof typeof UserRoles];
