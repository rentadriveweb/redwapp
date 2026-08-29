import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home-page/home-page.component').then(m => m.HomePageComponent),
    title: 'Rent A Drive — Chauffeur-Driven Car & Bus Rental in Bangalore'
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about-page/about-page.component').then(m => m.AboutPageComponent),
    title: 'About Us — Rent A Drive Bangalore'
  },
  {
    path: 'fleet',
    loadComponent: () =>
      import('./pages/fleet-page/fleet-page.component').then(m => m.FleetPageComponent),
    title: 'Our Fleet & Rates — Rent A Drive Bangalore'
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./pages/services-page/services-page.component').then(m => m.ServicesPageComponent),
    title: 'Services — Rent A Drive Bangalore'
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact-page/contact-page.component').then(m => m.ContactPageComponent),
    title: 'Contact Us — Rent A Drive Bangalore'
  },
  {
    path: 'blog',
    loadComponent: () =>
      import('./pages/blog-page/blog-page.component').then(m => m.BlogPageComponent),
    title: 'Blog — Rent A Drive Bangalore'
  },
  {
    path: 'terms',
    loadComponent: () =>
      import('./pages/terms-page/terms-page.component').then(m => m.TermsPageComponent),
    title: 'Terms and Conditions — Rent A Drive Bangalore'
  },
  {
    path: 'privacy',
    loadComponent: () =>
      import('./pages/privacy-page/privacy-page.component').then(m => m.PrivacyPageComponent),
    title: 'Privacy Policy — Rent A Drive Bangalore'
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./pages/checkout-page/checkout-page.component').then(m => m.CheckoutPageComponent),
    title: 'Complete Your Booking — Rent A Drive Bangalore'
  },
  { path: '**', redirectTo: '' }
];
