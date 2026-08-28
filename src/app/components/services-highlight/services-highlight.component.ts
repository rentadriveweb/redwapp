import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type IconName = 'building' | 'car' | 'bus' | 'plane';

interface HighlightItem {
  icon: IconName;
  title: string;
  text: string;
}

@Component({
    selector: 'app-services-highlight',
    imports: [CommonModule, RouterLink],
    templateUrl: './services-highlight.component.html'
})
export class ServicesHighlightComponent {
  // A short sample of the full list on the Services page — see services-page.component.ts.
  items: HighlightItem[] = [
    { icon: 'building', title: 'Corporate Rentals', text: 'Chauffeur-driven cars for client visits and executive commute.' },
    { icon: 'car', title: 'Chauffeur-Driven', text: 'Every trip comes with a trained, background-verified chauffeur.' },
    { icon: 'bus', title: 'Employee Transport', text: 'Scheduled pickup-and-drop for corporate teams.' },
    { icon: 'plane', title: 'Airport Transfers', text: 'Hassle-free airport pick-up and drop, on time.' }
  ];
}
