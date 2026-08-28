import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
    selector: 'app-hero',
    imports: [RouterLink],
    templateUrl: './hero.component.html'
})
export class HeroComponent {
  // Update the phone number (91XXXXXXXXXX, no + or spaces) to your WhatsApp Business number.
  readonly whatsappLink =
    'https://wa.me/919900010356?text=' +
    encodeURIComponent("Hi Rent A Drive, I'd like to enquire about a booking.");

  constructor(private analytics: AnalyticsService) {}

  trackWhatsApp(): void {
    this.analytics.trackEvent('whatsapp_click', { source: 'hero' });
  }

  trackCall(): void {
    this.analytics.trackEvent('phone_call_click', { source: 'hero' });
  }
}
