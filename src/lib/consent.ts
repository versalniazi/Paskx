export type ConsentState = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

export const CONSENT_COOKIE = "paskx_consent";
export const CONSENT_EVENT = "paskx:consent-change";
export const OPEN_SETTINGS_EVENT = "paskx:open-cookie-settings";
const MAX_AGE = 60 * 60 * 24 * 180; // 6 months

export function readConsent(): ConsentState | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  if (!match) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(match.split("=").slice(1).join("=")));
    if (typeof parsed?.analytics === "boolean") return parsed as ConsentState;
  } catch {
    /* ignore malformed cookie */
  }
  return null;
}

export function writeConsent(choice: { analytics: boolean; marketing: boolean }) {
  const state: ConsentState = { necessary: true, ...choice, updatedAt: new Date().toISOString() };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(state))}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
  return state;
}
