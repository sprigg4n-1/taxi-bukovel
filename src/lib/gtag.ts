export const GA_EVENT = {
  call: "call_click",
  telegram: "telegram_click",
  faqOpen: "faq_open",
} as const;

export type GaEventName = (typeof GA_EVENT)[keyof typeof GA_EVENT];

// Which block a contact button sits in, sent as the `placement` event param.
export type ContactPlacement = "hero" | "contacts" | "footer" | "fixed";

export const trackEvent = (
  eventName: GaEventName,
  params?: Record<string, unknown>,
) => {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", eventName, params);
};
