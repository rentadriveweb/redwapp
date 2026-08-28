import { Component } from '@angular/core';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
    selector: 'app-emergency-banner',
    imports: [],
    templateUrl: './emergency-banner.component.html'
})
export class EmergencyBannerComponent {
  constructor(private analytics: AnalyticsService) {}

  trackCall(): void {
    this.analytics.trackEvent('phone_call_click', { source: 'emergency_banner' });
  }
}
