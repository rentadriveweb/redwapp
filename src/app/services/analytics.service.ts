import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

declare global {
  interface Window {
    dataLayer: any[];
  }
}

/**
 * Thin wrapper around the GTM dataLayer. GTM (loaded in index.html) is the single
 * source of truth for tag firing — this service just pushes structured events into
 * dataLayer; wire up the matching GA4 event tags/triggers inside Tag Manager itself
 * rather than calling gtag() directly from the app.
 *
 * Events pushed by the app: whatsapp_click, phone_call_click, contact_form_submit,
 * contact_form_error, vehicle_enquiry, fleet_tab_select.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  trackEvent(eventName: string, params: Record<string, unknown> = {}): void {
    if (!this.isBrowser) return; // dataLayer only exists client-side

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...params
    });
  }
}
