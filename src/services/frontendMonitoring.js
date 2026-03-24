const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '');
const ENDPOINT = `${API_BASE_URL}/monitoring/frontend/events`;

let installed = false;
const errorTimestamps = [];
const apiFailureTimestamps = [];

const ERROR_BURST_WINDOW_MS = 60_000;
const ERROR_BURST_THRESHOLD = 15;
const API_FAILURE_SPIKE_WINDOW_MS = 60_000;
const API_FAILURE_SPIKE_THRESHOLD = 12;

const ALLOWED_SCRIPT_HOSTS = ['localhost', 'www.google.com', 'www.gstatic.com'];

const sendMonitoringEvent = (payload) => {
  const body = JSON.stringify(payload);

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon(ENDPOINT, blob);
      return;
    }

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {
      // Silent by design: monitoring must never break UX.
    });
  } catch (_) {
    // Silent by design: monitoring must never break UX.
  }
};

const basePayload = () => ({
  url: window.location.href,
  userAgent: navigator.userAgent,
  timestamp: new Date().toISOString(),
});

const pushTimestamp = (bucket, now, windowMs) => {
  bucket.push(now);
  while (bucket.length > 0 && (now - bucket[0]) > windowMs) {
    bucket.shift();
  }
};

const maybeReportErrorBurst = () => {
  const now = Date.now();
  pushTimestamp(errorTimestamps, now, ERROR_BURST_WINDOW_MS);
  if (errorTimestamps.length === ERROR_BURST_THRESHOLD) {
    sendMonitoringEvent({
      eventType: 'ERROR_BURST',
      severity: 'CRITICAL',
      message: `Frontend error burst detected: ${errorTimestamps.length} events in 60 seconds`,
      stack: 'n/a',
      ...basePayload(),
    });
  }
};

const isSuspiciousScript = (scriptElement) => {
  if (!scriptElement) {
    return false;
  }

  if (!scriptElement.src) {
    return true;
  }

  try {
    const host = new URL(scriptElement.src, window.location.href).hostname;
    return !ALLOWED_SCRIPT_HOSTS.includes(host);
  } catch (_) {
    return true;
  }
};

export const reportFrontendApiFailure = (statusCode, endpoint) => {
  const now = Date.now();
  pushTimestamp(apiFailureTimestamps, now, API_FAILURE_SPIKE_WINDOW_MS);

  if (apiFailureTimestamps.length >= API_FAILURE_SPIKE_THRESHOLD) {
    sendMonitoringEvent({
      eventType: 'API_FAILURE_SPIKE',
      severity: 'ERROR',
      message: `API failure spike detected (${apiFailureTimestamps.length}/60s)`,
      stack: `status=${statusCode || 'n/a'} endpoint=${endpoint || 'n/a'}`,
      ...basePayload(),
    });
    apiFailureTimestamps.length = 0;
  }
};

export const installFrontendMonitoring = () => {
  if (installed) {
    return;
  }
  installed = true;

  window.addEventListener('error', (event) => {
    maybeReportErrorBurst();
    sendMonitoringEvent({
      eventType: 'JS_ERROR',
      severity: 'ERROR',
      message: event.message || 'Unhandled JavaScript error',
      stack: event.error?.stack || 'n/a',
      ...basePayload(),
    });
  });

  window.addEventListener('unhandledrejection', (event) => {
    maybeReportErrorBurst();
    const reason = event.reason;
    const message = typeof reason === 'string'
      ? reason
      : (reason?.message || 'Unhandled promise rejection');

    sendMonitoringEvent({
      eventType: 'UNHANDLED_REJECTION',
      severity: 'ERROR',
      message,
      stack: reason?.stack || 'n/a',
      ...basePayload(),
    });
  });

  window.addEventListener('securitypolicyviolation', (event) => {
    maybeReportErrorBurst();
    sendMonitoringEvent({
      eventType: 'CSP_VIOLATION',
      severity: 'WARN',
      message: `CSP blocked: ${event.violatedDirective}`,
      stack: `blockedUri=${event.blockedURI || 'n/a'}`,
      ...basePayload(),
    });
  });

  const observer = new MutationObserver((mutationList) => {
    mutationList.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLScriptElement)) {
          return;
        }

        if (!isSuspiciousScript(node)) {
          return;
        }

        sendMonitoringEvent({
          eventType: 'SCRIPT_INJECTION_SUSPECTED',
          severity: 'CRITICAL',
          message: 'Suspicious script injection candidate detected in DOM',
          stack: `src=${node.src || 'inline-script'}`,
          ...basePayload(),
        });
      });
    });
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });
};
