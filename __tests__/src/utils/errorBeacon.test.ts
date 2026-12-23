// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  errorBeaconKey,
  installGlobalErrorBeacons,
  reportErrorBeacon,
  resetErrorBeaconSessionForTests,
  sanitizeErrorMessage,
  setGlobalErrorTelemetryId,
} from "../../../src/utils/errorBeacon.js";

function installGoatCounterMock() {
  const count = vi.fn();
  window.goatcounter = { count };
  return count;
}

afterEach(() => {
  document.documentElement.className = "";
  document.documentElement.lang = "";
  document.body.innerHTML = "";
  vi.useRealTimers();
  vi.unstubAllEnvs();
  resetErrorBeaconSessionForTests();
  delete window.goatcounter;
});

describe("sanitizeErrorMessage", () => {
  it("strips URLs, emails, and long opaque tokens", () => {
    const message = sanitizeErrorMessage(
      "Failed to fetch https://example.com/secret?id=42 for user@example.com token aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    );
    expect(message).toBe("Failed to fetch <url> for <email> token <token>");
  });

  it("collapses whitespace and truncates long messages", () => {
    const message = sanitizeErrorMessage(`${"word ".repeat(60)}\n\tend`);
    expect(message.length).toBeLessThanOrEqual(120);
    expect(message).not.toMatch(/\s{2}|\n/);
  });
});

describe("errorBeaconKey", () => {
  it("slugifies component names and lens keys into path-safe segments", () => {
    expect(errorBeaconKey("CanonTSE90mmf28L")).toBe("canontse90mmf28l");
    expect(errorBeaconKey("Lens Diagram / Panel!")).toBe("lens-diagram-panel");
    expect(errorBeaconKey("///")).toBe("unknown");
  });
});

describe("reportErrorBeacon", () => {
  it("does nothing outside production builds", () => {
    const count = installGoatCounterMock();
    reportErrorBeacon("error-boundary", new Error("boom"));
    expect(count).not.toHaveBeenCalled();
  });

  it("sends one sanitized GoatCounter event per synthetic path in production", () => {
    vi.stubEnv("PROD", true);
    const count = installGoatCounterMock();

    reportErrorBeacon("lens-diagram-panel", new Error("trace failed"), "CanonTSE90mmf28L");
    reportErrorBeacon("lens-diagram-panel", new Error("trace failed again"), "CanonTSE90mmf28L");

    expect(count).toHaveBeenCalledTimes(1);
    expect(count).toHaveBeenCalledWith({
      path: "/_error/canontse90mmf28l",
      title: "lens-diagram-panel: trace failed",
      event: true,
    });
  });

  it("names the language of the site's own translations in the path", async () => {
    vi.stubEnv("PROD", true);
    const count = installGoatCounterMock();
    window.history.replaceState(null, "", "/ja/lens/example/");
    vi.resetModules();
    try {
      const japanesePage = await import("../../../src/utils/errorBeacon.js");
      japanesePage.reportErrorBeacon("error-boundary", new Error("boom"), "Example");
    } finally {
      window.history.replaceState(null, "", "/");
      vi.resetModules();
    }
    expect(count).toHaveBeenCalledWith({ path: "/_error/ja/example", title: "error-boundary: boom", event: true });
  });

  it("tags reports from a page Chrome has translated with the target language", () => {
    vi.stubEnv("PROD", true);
    const count = installGoatCounterMock();
    document.documentElement.className = "translated-ltr";
    document.documentElement.lang = "zh-CN";

    reportErrorBeacon(
      "route-error-boundary",
      new Error("The node to be removed is not a child of this node."),
      "/lens",
    );

    expect(count).toHaveBeenCalledWith({
      path: "/_error/lens",
      title: "route-error-boundary [translated:zh-cn]: The node to be removed is not a child of this node.",
      event: true,
    });
  });

  it("tags reports when only a translator's font wrappers mark the page", () => {
    vi.stubEnv("PROD", true);
    const count = installGoatCounterMock();
    document.body.innerHTML = '<p><font style="vertical-align: inherit;">Brennweite</font></p>';

    reportErrorBeacon("lens-diagram-panel", new Error("boom"), "lens-a", { telemetryId: "lens-builder" });

    expect(count).toHaveBeenCalledWith({
      path: "/_error/lens-builder",
      title: "lens-diagram-panel [translated]: Error",
      event: true,
    });
  });

  it("falls back to the source name when no lens key is given", () => {
    vi.stubEnv("PROD", true);
    const count = installGoatCounterMock();

    reportErrorBeacon("error-boundary", "string reason");

    expect(count).toHaveBeenCalledWith({
      path: "/_error/error-boundary",
      title: "error-boundary: string reason",
      event: true,
    });
  });

  it("sends only a constant telemetry id and the error class when one is given", () => {
    vi.stubEnv("PROD", true);
    const count = installGoatCounterMock();

    reportErrorBeacon("lens-diagram-panel", new TypeError('label "secret-surface" failed'), "secret-draft", {
      telemetryId: "lens-builder",
    });

    expect(count).toHaveBeenCalledWith({
      path: "/_error/lens-builder",
      title: "lens-diagram-panel: TypeError",
      event: true,
    });
  });

  it("queues startup errors until the async analytics script is ready", () => {
    vi.useFakeTimers();
    vi.stubEnv("PROD", true);
    window.goatcounter = {};

    reportErrorBeacon("route-error-boundary", new Error("startup failed"), "/lens/test-lens");

    const count = vi.fn();
    window.goatcounter.count = count;
    vi.advanceTimersByTime(100);

    expect(count).toHaveBeenCalledOnce();
    expect(count).toHaveBeenCalledWith({
      path: "/_error/lens-test-lens",
      title: "route-error-boundary: startup failed",
      event: true,
    });
  });
});

describe("installGlobalErrorBeacons", () => {
  it("beacons window error and unhandledrejection events", () => {
    vi.stubEnv("PROD", true);
    const count = installGoatCounterMock();
    installGlobalErrorBeacons();

    window.dispatchEvent(new ErrorEvent("error", { error: new Error("uncaught boom") }));
    // jsdom lacks a PromiseRejectionEvent constructor; a plain event with a reason field matches the listener's usage.
    const rejection = new Event("unhandledrejection") as Event & { reason?: unknown };
    rejection.reason = new Error("rejected boom");
    window.dispatchEvent(rejection);

    expect(count).toHaveBeenCalledWith({
      path: "/_error/window-error",
      title: "window-error: uncaught boom",
      event: true,
    });
    expect(count).toHaveBeenCalledWith({
      path: "/_error/unhandled-rejection",
      title: "unhandled-rejection: rejected boom",
      event: true,
    });
  });

  it("sends only the constant id while a private-data page redacts window-level reports", () => {
    vi.stubEnv("PROD", true);
    const count = installGoatCounterMock();
    installGlobalErrorBeacons();
    setGlobalErrorTelemetryId("lens-builder");
    try {
      window.dispatchEvent(new ErrorEvent("error", { error: new Error('Element "secret-draft" failed') }));
    } finally {
      setGlobalErrorTelemetryId(undefined);
    }

    expect(count).toHaveBeenCalledWith({ path: "/_error/lens-builder", title: "window-error: Error", event: true });
    expect(JSON.stringify(count.mock.calls)).not.toContain("secret");
  });
});
