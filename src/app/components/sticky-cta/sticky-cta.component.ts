import { Component } from '@angular/core';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
  selector: 'app-sticky-cta',
  standalone: true,
  templateUrl: './sticky-cta.component.html'
})
export class StickyCtaComponent {
  readonly whatsappLink =
    'https://wa.me/919900010356?text=' +
    encodeURIComponent("Hi Rent A Drive, I'd like to enquire about a booking.");

  constructor(private analytics: AnalyticsService) {}

  trackWhatsApp(): void {
    this.analytics.trackEvent('whatsapp_click', { source: 'sticky_cta' });
  }

  trackCall(): void {
    this.analytics.trackEvent('phone_call_click', { source: 'sticky_cta' });
  }
}
