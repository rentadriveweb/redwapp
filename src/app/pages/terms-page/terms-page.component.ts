import { Component, OnInit } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';

@Component({
    selector: 'app-terms-page',
    imports: [NgOptimizedImage, RouterLink],
    templateUrl: './terms-page.component.html'
})
export class TermsPageComponent implements OnInit {
  // Bump this whenever the terms text below actually changes.
  lastUpdated = '28 August 2026';

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.setPage({
      title: 'Terms and Conditions — Rent A Drive Bangalore',
      description: 'The Terms and Conditions governing bookings, payments, cancellations, and pricing for Rent A Drive rentals.',
      path: '/terms'
    });
  }
}
