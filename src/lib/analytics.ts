import ReactGA from 'react-ga4';

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

let initialized = false;

export function initAnalytics(): void {
  if (!MEASUREMENT_ID || initialized) return;
  ReactGA.initialize(MEASUREMENT_ID);
  initialized = true;
}

export function trackPageview(path: string): void {
  if (!initialized) return;
  ReactGA.send({ hitType: 'pageview', page: path });
}

export function trackEvent(name: string, params?: Record<string, unknown>): void {
  if (!initialized) return;
  ReactGA.event(name, params);
}
