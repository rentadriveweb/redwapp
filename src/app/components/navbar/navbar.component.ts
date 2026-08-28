import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
    selector: 'app-navbar',
    imports: [NgOptimizedImage, RouterLink, RouterLinkActive],
    templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  menuOpen = false;

  constructor(private analytics: AnalyticsService) {}

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  trackCall(): void {
    this.analytics.trackEvent('book_now_click', { source: 'navbar' });
  }
}
