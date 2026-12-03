import { cookies } from "next/headers";

export const THEMES = ["gold", "ink"] as const;
export type Theme = (typeof THEMES)[number];
export const THEME_COOKIE = "ww-theme";

export async function getTheme(): Promise<Theme> {
  const value = (await cookies()).get(THEME_COOKIE)?.value;
  return value === "ink" ? "ink" : "gold";
}
