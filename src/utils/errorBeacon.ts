/**
 * errorBeacon — lightweight production error telemetry via GoatCounter events.
 *
 * Reports runtime errors as synthetic GoatCounter events under `/_error/<key>`,
 * or `/_error/<language>/<key>` on the site's own translations,
 * so error rates and offending lens keys become visible in the existing
 * analytics dashboard without new infrastructure. Messages are sanitized
 * (URLs, emails, and long opaque tokens stripped) and truncated before
 * sending; reports from a machine-translated page are tagged as such. Startup
 * events wait briefly for the async analytics script, and
 * beacons are deduped and capped per session so a render loop cannot flood
 * analytics.
 */

import { localePrefix } from "../i18n/locales.js";
import { LOCALE } from "../i18n/pageLocale.js";

const MAX_MESSAGE_LENGTH = 120;
const MAX_KEY_LENGTH = 60;
const MAX_BEACONS_PER_SESSION = 20;
const RETRY_INTERVAL_MS = 100;
const RETRY_LIMIT = 300;

interface ErrorBeacon {
  path: string;
  title: string;
  event: true;
}

const sentPaths = new Set<string>();
const pendingBeacons = new Map<string, ErrorBeacon>();
let retryTimer: number | null = null;
let retryAttempts = 0;

/**
 * Strip potential PII and noise from an error message before it leaves the
 * browser: URLs, email addresses, and long opaque tokens (stack fragments,
 * base64 blobs, file paths) are replaced with placeholders, whitespace is
 * collapsed, and the result is truncated.
 *
 * @param message - raw error message
 * @returns sanitized message safe to send to analytics
 */
export function sanitizeErrorMessage(message: string): string {
  const cleaned = message
    .replace(/https?:\/\/\S+/gi, "<url>")
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "<email>")
    .replace(/\S{40,}/g, "<token>")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length > MAX_MESSAGE_LENGTH ? `${cleaned.slice(0, MAX_MESSAGE_LENGTH - 1)}…` : cleaned;
}

/**
 * Reduce a component name or lens key to a safe synthetic-path segment.
 *
 * @param key - component name or lens key
 * @returns lowercase slug limited to URL-safe characters
 */
export function errorBeaconKey(key: string): string {
  const slug = key
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_KEY_LENGTH);
  return slug || "unknown";
}

/** The error's class name alone, for reports that must not carry message text. */
function describeErrorClass(error: unknown): string {
  return error instanceof Error && /^[A-Za-z]{1,40}$/.test(error.name) ? error.name : "Error";
}

/**
 * ` [translated:<lang>]` when a page translator has rewritten the document, else `""`. Chrome's translator marks
 * `<html>` with `translated-ltr`/`translated-rtl` and sets `lang` to the target language; other translators may only
 * leave `<font style="vertical-align: inherit">` wrappers. Translators replace React-owned text nodes, so this tag
 * separates their `removeChild`/`insertBefore` NotFoundErrors from application bugs in the dashboard
 * (`agent_docs/code_conventions.md`, Translator-Safe Display Text).
 */
function translationTag(): string {
  if (typeof document === "undefined") return "";
  const root = document.documentElement;
  if (root.classList.contains("translated-ltr") || root.classList.contains("translated-rtl"))
    return ` [translated:${errorBeaconKey(root.lang || "unknown")}]`;
  return document.querySelector('font[style*="vertical-align: inherit"]') ? " [translated]" : "";
}

function describeError(error: unknown): string {
  if (error instanceof Error) return error.message || error.name;
  if (typeof error === "string") return error;
  try {
    return String(error);
  } catch {
    return "unserializable error";
  }
}

function sendErrorBeacon(beacon: ErrorBeacon): boolean {
  if (typeof window === "undefined" || !window.goatcounter?.count) return false;
  try {
    window.goatcounter.count(beacon);
    return true;
  } catch {
    return false;
  }
}

function stopRetryTimer(): void {
  if (retryTimer !== null && typeof window !== "undefined") window.clearInterval(retryTimer);
  retryTimer = null;
  retryAttempts = 0;
}

function flushPendingBeacons(): void {
  for (const [path, beacon] of pendingBeacons) {
    if (!sendErrorBeacon(beacon)) continue;
    pendingBeacons.delete(path);
    sentPaths.add(path);
  }
  if (pendingBeacons.size === 0) stopRetryTimer();
}

function schedulePendingBeaconFlush(): void {
  if (typeof window === "undefined" || retryTimer !== null) return;
  retryTimer = window.setInterval(() => {
    retryAttempts += 1;
    flushPendingBeacons();
    if (retryAttempts >= RETRY_LIMIT) stopRetryTimer();
  }, RETRY_INTERVAL_MS);
}

export interface ErrorBeaconOptions {
  /**
   * Constant id sent in place of the lens key, for callers whose keys and messages can hold private text (the lens
   * builder's drafts). The event then carries only this id, the source and the error's class name.
   */
  telemetryId?: string;
}

/**
 * Send one GoatCounter event for a runtime error. No-op outside production
 * builds, for repeat errors on the same synthetic path, and once the
 * per-session cap is reached. If the async analytics script is still loading,
 * retain the event for up to 30 seconds and flush it once count() is ready.
 *
 * @param source - where the error was caught (boundary or listener name)
 * @param error - the caught error or rejection reason
 * @param lensKey - offending lens key when known; preferred as the path segment
 * @param options - `telemetryId` replaces the lens key and drops the message
 */
export function reportErrorBeacon(
  source: string,
  error: unknown,
  lensKey?: string,
  { telemetryId }: ErrorBeaconOptions = {},
): void {
  if (!import.meta.env.PROD) return;
  if (typeof window === "undefined") return;
  flushPendingBeacons();
  const anonymous = telemetryId !== undefined;
  const path = `/_error${localePrefix(LOCALE)}/${errorBeaconKey(anonymous ? telemetryId : lensKey || source)}`;
  if (sentPaths.has(path) || pendingBeacons.has(path)) return;
  if (sentPaths.size + pendingBeacons.size >= MAX_BEACONS_PER_SESSION) return;

  const beacon: ErrorBeacon = {
    path,
    title: sanitizeErrorMessage(
      `${source}${translationTag()}: ${anonymous ? describeErrorClass(error) : describeError(error)}`,
    ),
    event: true,
  };
  if (sendErrorBeacon(beacon)) {
    sentPaths.add(path);
    return;
  }

  pendingBeacons.set(path, beacon);
  schedulePendingBeaconFlush();
}

/* Set while a page that renders private user data is mounted; the global listeners then send only this id. */
let globalTelemetryId: string | undefined;

/** Redact window-level reports to a constant id (pass `undefined` to restore the default). */
export function setGlobalErrorTelemetryId(telemetryId: string | undefined): void {
  globalTelemetryId = telemetryId;
}

/**
 * Register window-level listeners so uncaught errors and unhandled promise
 * rejections outside React error boundaries are also beaconed.
 */
export function installGlobalErrorBeacons(): void {
  if (typeof window === "undefined") return;
  window.addEventListener("error", (event) => {
    reportErrorBeacon("window-error", event.error ?? event.message, undefined, { telemetryId: globalTelemetryId });
  });
  window.addEventListener("unhandledrejection", (event) => {
    reportErrorBeacon("unhandled-rejection", event.reason, undefined, { telemetryId: globalTelemetryId });
  });
}

/** Reset per-session dedupe state — for tests only. */
export function resetErrorBeaconSessionForTests(): void {
  stopRetryTimer();
  sentPaths.clear();
  pendingBeacons.clear();
}
