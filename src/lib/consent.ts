export const CONSENT_KEY = "cookie-consent";
export type Consent = "accepted" | "declined" | null;

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}
export function writeConsent(v: "accepted" | "declined") {
  try {
    localStorage.setItem(CONSENT_KEY, v);
  } catch {}
  window.dispatchEvent(new CustomEvent("consent-change", { detail: v }));
}
/** ضع أدوات التحليلات خلف هذا الفحص: لا تُحمَّل قبل الموافقة (REQ-15). */
export const analyticsAllowed = () => readConsent() === "accepted";
