"use client";

import Script from "next/script";
import { useEffect } from "react";
import type { ReactNode } from "react";

const CALENDLY_URL = "https://calendly.com/yecc-sales/30min";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

/**
 * Opens the Calendly scheduler in Calendly's official popup overlay instead
 * of navigating away to a separate page.
 */
export function BookDemoButton({
  className,
  children = "Book Demo",
}: {
  className?: string;
  children?: ReactNode;
}) {
  useEffect(() => {
    if (document.getElementById("calendly-widget-css")) return;
    const link = document.createElement("link");
    link.id = "calendly-widget-css";
    link.rel = "stylesheet";
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(link);
  }, []);

  function openPopup(e: React.MouseEvent) {
    e.preventDefault();
    window.Calendly?.initPopupWidget({ url: CALENDLY_URL });
  }

  return (
    <>
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      <a href={CALENDLY_URL} onClick={openPopup} className={className}>
        {children}
      </a>
    </>
  );
}
