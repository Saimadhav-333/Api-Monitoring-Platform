import { auth } from "./auth";
import { ROLE_ACCESS } from "./roles";

export function hasAccess(feature) {
  const role = auth.getRole();
  if (!role) return false;

  return ROLE_ACCESS[role]?.[feature] ?? false;
}
