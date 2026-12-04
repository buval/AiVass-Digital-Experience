/**
 * AiVass GA4 Analytics Module
 *
 * Loads the production Tag Manager container after analytics consent.
 * PII POLICY: No name, email, phone, résumé URL, LinkedIn URL, assessment
 * responses, Stripe customer data, or other personal identifiers are ever
 * passed as event parameters.
 */

// ── Types ────────────────────────────────────────────────────────────────────
declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] };
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

// ── Constants ────────────────────────────────────────────────────────────────
const CONTAINER_ID = "GTM-59H7LPMD";
export const CONSENT_KEY = "aivass_analytics_consent";
export const analyticsActive = typeof window !== "undefined" && window.location.hostname === "aivass.com";
let initialized = false;

function publicPage() {
  return !/^\/(?:download|my-downloads|order-success|order-cancel)(?:\/|$)/.test(window.location.pathname);
}

function loadClarity() {
  window.clarity ??= function (...args) {
    (window.clarity!.q ??= []).push(args);
  };
  window.clarity("consentv2", { analytics_Storage: "granted", ad_Storage: "denied" });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.clarity.ms/tag/znz9zwif2h";
  document.head.appendChild(tag);
}

export function initGA() {
  if (!analyticsActive || initialized || !publicPage() || getStoredConsent() !== "granted") return;
  initialized = true;
  loadClarity();
  window.gtag("consent", "update", { analytics_storage: "granted" });
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${CONTAINER_ID}`;
  document.head.appendChild(script);
}

export function grantAnalyticsConsent() {
  localStorage.setItem(CONSENT_KEY, "granted-v2");
  if (initialized) {
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.clarity?.("consentv2", { analytics_Storage: "granted", ad_Storage: "denied" });
  }
  else initGA();
}

export function denyAnalyticsConsent() {
  localStorage.setItem(CONSENT_KEY, "denied");
  window.clarity?.("consentv2", { analytics_Storage: "denied", ad_Storage: "denied" });
  window.gtag("consent", "update", { analytics_storage: "denied" });
}

export function getStoredConsent(): "granted" | "denied" | null {
  const v = localStorage.getItem(CONSENT_KEY);
  // Ask again when the previous grant covered Google Analytics alone.
  if (v === "granted-v2") return "granted";
  if (v === "denied") return "denied";
  return null;
}

// ── Event helpers ─────────────────────────────────────────────────────────────
type EventParams = Record<string, string | number | boolean>;

function track(eventName: string, params?: EventParams) {
  if (!initialized || !publicPage() || getStoredConsent() !== "granted") return;
  window.gtag("event", eventName, params ?? {});
}

/** Nav "Start a Conversation" button */
export const trackStartConversation = () => track("start_conversation_click");

/** Assessment CTA clicks — does NOT include any PII */
export const trackAssessmentClick = (location: string) =>
  track("assessment_click", { click_location: location });

/** "Discuss a Partnership" CTA clicks */
export const trackDiscussPartnership = (location: string) =>
  track("discuss_partnership_click", { click_location: location });

/** Guide purchase button click — NOT a confirmed purchase event */
export const trackGuidePurchaseClick = (slug: string) =>
  track("guide_purchase_click", { guide_slug: slug });

export const trackGuidesExploreClick = (location: string) =>
  track("guides_explore_click", { location });

/** Guide sample PDF click */
export const trackGuideSampleClick = (slug: string) =>
  track("guide_sample_click", { guide_slug: slug });

/** Insights / editorial stream views */
export const trackInsightView = (stream: string) =>
  track("insight_view", { stream });

/** Outbound social link clicks */
export const trackSocialClick = (platform: string) =>
  track("outbound_social_click", { platform });
