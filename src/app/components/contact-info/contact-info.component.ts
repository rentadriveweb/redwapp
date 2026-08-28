import { Component } from '@angular/core';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
  selector: 'app-contact-info',
  standalone: true,
  templateUrl: './contact-info.component.html'
})
export class ContactInfoComponent {
  constructor(private analytics: AnalyticsService) {}

  trackCall(): void {
    this.analytics.trackEvent('phone_call_click', { source: 'contact_info' });
  }
}
