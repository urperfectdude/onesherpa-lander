/**
 * Analytics hook. The analytics tool is not chosen yet, so events are pushed
 * to a GTM-style `dataLayer` and also dispatched as a DOM event
 * ("simplrun:track") that any future tool can listen for.
 */
type TrackEvent = "book_demo_click" | "demo_form_submit" | "sign_up_click";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: TrackEvent, props: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event, ...props });
  window.dispatchEvent(new CustomEvent("simplrun:track", { detail: { event, ...props } }));
}
