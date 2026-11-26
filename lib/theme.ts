/**
 * Theme model: "system" follows the OS, "light" and "dark" are explicit.
 * The default for first-time visitors is light (change DEFAULT_THEME to "system" to follow the OS instead).
 */
export type Theme = "system" | "light" | "dark";

export const THEME_STORAGE_KEY = "stamunity-theme";
export const DEFAULT_THEME: Theme = "light";

export function isTheme(value: unknown): value is Theme {
  return value === "system" || value === "light" || value === "dark";
}

/**
 * Runs before first paint (inlined in <head>) so there is no flash of the wrong theme.
 * Keep it dependency-free and wrapped in try/catch (storage can be blocked).
 */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(
  THEME_STORAGE_KEY,
)};var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"&&t!=="system")t=${JSON.stringify(
  DEFAULT_THEME,
)};var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;
