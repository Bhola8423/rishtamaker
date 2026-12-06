"use client";

import { Suspense, useEffect } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import {
  GA_MEASUREMENT_ID,
  buildSanitizedPageLocation,
  initializeAnalytics,
  isAnalyticsEnabled,
  sanitizePagePath,
  trackPageView,
} from "@/lib/analytics";

function AnalyticsRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!isAnalyticsEnabled()) {
      return;
    }

    initializeAnalytics();
    const cleanPath = sanitizePagePath(pathname, searchParams);
    const cleanLocation = buildSanitizedPageLocation(window.location.origin, pathname, searchParams);
    trackPageView(cleanPath, typeof document !== "undefined" ? document.title : undefined, cleanLocation);
  }, [pathname, searchParams]);

  return null;
}

/**
 * Loads official GA4 gtag.js once in production (or when explicitly enabled) and tracks SPA route page_views without duplicates.
 */
export function GoogleAnalytics() {
  const shouldLoadScript =
    process.env.NEXT_PUBLIC_GA_ENABLED === "true" || process.env.NODE_ENV === "production";

  if (!shouldLoadScript) {
    return null;
  }

  return (
    <>
      <Script
        id="ga4-gtag-js"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Suspense fallback={null}>
        <AnalyticsRouteTracker />
      </Suspense>
    </>
  );
}
