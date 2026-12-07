export const GA_MEASUREMENT_ID = "G-28T8525JCG";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __gaInitialized?: boolean;
    __gaLastTrackedPath?: string;
    __gaTrackedPurchases?: Set<string>;
  }
}

export type AnalyticsPrimitive = string | number | boolean;
export type AnalyticsEventParams = Record<string, AnalyticsPrimitive | undefined>;

export interface PurchaseItem {
  item_id: string;
  item_name: string;
  price?: number;
  quantity?: number;
  item_category?: string;
}

export interface PurchaseEventParams {
  transaction_id: string;
  value: number;
  currency?: "INR";
  items?: PurchaseItem[];
}

const BLOCKED_PII_KEYS = new Set([
  "name",
  "full_name",
  "fullname",
  "email",
  "phone",
  "mobile",
  "contact",
  "address",
  "password",
  "photo",
  "profile_image",
  "user_id",
  "uid",
  "dob",
  "date_of_birth",
  "query",
  "search_term",
]);

const ALLOWED_PAGE_PARAMS = new Set(["template", "category"]);
const CAMPAIGN_ATTRIBUTION_PARAMS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "gclid",
  "gbraid",
  "wbraid",
]);

/**
 * Returns true when GA4 should run: production builds on non-localhost hosts,
 * or whenever NEXT_PUBLIC_GA_ENABLED="true" is explicitly configured.
 */
export function isAnalyticsEnabled(): boolean {
  if (process.env.NEXT_PUBLIC_GA_ENABLED === "true") {
    return true;
  }

  if (process.env.NODE_ENV !== "production") {
    return false;
  }

  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") {
      return false;
    }
  }

  return true;
}

export function isDebugMode(): boolean {
  if (process.env.NEXT_PUBLIC_GA_DEBUG === "true") {
    return true;
  }
  if (typeof window !== "undefined") {
    return new URLSearchParams(window.location.search).get("ga_debug") === "1";
  }
  return false;
}

function isSafeQueryValue(value: string, maxLength: number): boolean {
  if (!value || value.length > maxLength || value.includes("@")) {
    return false;
  }
  return /^[a-zA-Z0-9._~+-]+$/.test(value);
}

/**
 * Strips any potentially sensitive query parameters so only allowlisted non-PII params are sent in page_path.
 */
export function sanitizePagePath(pathname: string, searchParams?: URLSearchParams | null): string {
  const cleanPath = pathname || "/";
  if (!searchParams) {
    return cleanPath;
  }

  const safeParams = new URLSearchParams();
  searchParams.forEach((value, key) => {
    if (ALLOWED_PAGE_PARAMS.has(key) && isSafeQueryValue(value, 64)) {
      safeParams.set(key, value);
    }
  });

  const qs = safeParams.toString();
  return qs ? `${cleanPath}?${qs}` : cleanPath;
}

/**
 * Builds a sanitized page_location that preserves non-PII campaign attribution parameters (UTM / gclid)
 * while stripping all unknown or sensitive query parameters.
 */
export function buildSanitizedPageLocation(
  origin: string,
  pathname: string,
  searchParams?: URLSearchParams | null,
): string {
  const cleanPath = pathname || "/";
  if (!searchParams) {
    return `${origin}${cleanPath}`;
  }

  const safeParams = new URLSearchParams();
  searchParams.forEach((value, key) => {
    if (ALLOWED_PAGE_PARAMS.has(key) && isSafeQueryValue(value, 64)) {
      safeParams.set(key, value);
    } else if (CAMPAIGN_ATTRIBUTION_PARAMS.has(key) && isSafeQueryValue(value, 160)) {
      safeParams.set(key, value);
    }
  });

  const qs = safeParams.toString();
  return qs ? `${origin}${cleanPath}?${qs}` : `${origin}${cleanPath}`;
}

function sanitizeParams(params: AnalyticsEventParams): Record<string, AnalyticsPrimitive> {
  const clean: Record<string, AnalyticsPrimitive> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (BLOCKED_PII_KEYS.has(key.toLowerCase())) continue;
    clean[key] = value;
  }
  return clean;
}

function callGtag(...args: unknown[]): void {
  try {
    if (typeof window === "undefined" || !isAnalyticsEnabled()) {
      return;
    }

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag === "function") {
      window.gtag(...args);
      return;
    }

    window.dataLayer.push(args);
  } catch {
    // Never interrupt user flow if analytics fails
  }
}

/**
 * Initializes GA4 once with send_page_view: false so SPA route transitions are tracked cleanly without duplicates.
 */
export function initializeAnalytics(): void {
  if (typeof window === "undefined" || !isAnalyticsEnabled()) {
    return;
  }

  if (window.__gaInitialized) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
    ...(isDebugMode() ? { debug_mode: true } : {}),
  });

  window.__gaInitialized = true;
}

/**
 * Tracks a single deduplicated page_view for the given sanitized path while preserving campaign attribution.
 */
export function trackPageView(pagePath: string, pageTitle?: string, pageLocation?: string): void {
  if (typeof window === "undefined" || !isAnalyticsEnabled()) {
    return;
  }

  initializeAnalytics();

  if (window.__gaLastTrackedPath === pagePath) {
    return;
  }
  window.__gaLastTrackedPath = pagePath;

  callGtag("event", "page_view", {
    page_path: pagePath,
    page_location: pageLocation ?? `${window.location.origin}${pagePath}`,
    ...(pageTitle ? { page_title: pageTitle } : {}),
  });
}

export function trackEvent(eventName: string, params: AnalyticsEventParams = {}): void {
  try {
    if (typeof window === "undefined" || !isAnalyticsEnabled()) {
      return;
    }

    initializeAnalytics();
    callGtag("event", eventName, sanitizeParams(params));
  } catch {
    // Analytics errors must never break application behavior
  }
}

/**
 * Reusable Firebase/GA4-compatible logEvent wrapper routed through the single initialized G-28T8525JCG tag.
 */
export function logEvent(eventName: string, params: AnalyticsEventParams = {}): void {
  trackEvent(eventName, params);
}

export function trackTemplateSelected(params: {
  template_name: string;
  template_category: string;
}): void {
  logEvent("template_selected", params);
}

export function trackBiodataStarted(params: { template_name: string }): void {
  logEvent("biodata_started", params);
}

export function trackFormStepCompleted(params: {
  step_name: string;
  step_number: number;
}): void {
  logEvent("form_step_completed", params);
}

export function trackBiodataCompleted(params: { template_name: string }): void {
  logEvent("biodata_completed", params);
}

export function trackPdfDownloaded(params: {
  template_name: string;
  file_type: "pdf";
}): void {
  logEvent("pdf_downloaded", params);
}

export function trackSignUp(params: { method: string; user_type?: string }): void {
  trackEvent("sign_up", params);
}

export function trackLogin(params: { method: string; user_type?: string }): void {
  trackEvent("login", params);
}

export function trackProfileCreated(params: {
  profile_type: string;
  completion_percentage: number;
}): void {
  trackEvent("profile_created", params);
}

export function trackProfileUpdated(params: {
  update_type: string;
  completion_percentage: number;
  sections_count?: number;
}): void {
  trackEvent("profile_updated", params);
}

export function trackProfilePhotoUploaded(params: {
  file_type: string;
  file_size_kb: number;
}): void {
  trackEvent("profile_photo_uploaded", params);
}

export function trackProfileCompleted(params: {
  profile_type: string;
  template_id: string;
  template_name: string;
  completion_percentage: number;
  sections_count: number;
  has_profile_image: boolean;
}): void {
  trackEvent("profile_completed", params);
}

export function trackProfileViewed(params: { profile_type: string; source: string }): void {
  trackEvent("profile_viewed", params);
}

export function trackSearch(params: { search_type: string; applied_filters_count: number }): void {
  trackEvent("search_performed", params);
}

export function trackInterestSent(params: { target_profile_type: string }): void {
  trackEvent("interest_sent", params);
}

/**
 * Records a confirmed purchase in INR, deduplicated by transaction_id.
 */
export function trackPurchase(params: PurchaseEventParams): void {
  if (typeof window === "undefined" || !isAnalyticsEnabled() || !params.transaction_id) {
    return;
  }

  window.__gaTrackedPurchases = window.__gaTrackedPurchases || new Set<string>();
  if (window.__gaTrackedPurchases.has(params.transaction_id)) {
    return;
  }
  window.__gaTrackedPurchases.add(params.transaction_id);

  initializeAnalytics();
  callGtag("event", "purchase", {
    transaction_id: params.transaction_id,
    value: params.value,
    currency: params.currency ?? "INR",
    ...(params.items ? { items: params.items } : {}),
  });
}
