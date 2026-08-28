import { Component, OnInit } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';

@Component({
    selector: 'app-privacy-page',
    imports: [NgOptimizedImage, RouterLink],
    templateUrl: './privacy-page.component.html'
})
export class PrivacyPageComponent implements OnInit {
  // Bump this whenever the policy text below actually changes.
  lastUpdated = '28 August 2026';

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.setPage({
      title: 'Privacy Policy — Rent A Drive Bangalore',
      description: 'How Rent A Drive collects, uses, and protects your personal information.',
      path: '/privacy'
    });
  }
}
