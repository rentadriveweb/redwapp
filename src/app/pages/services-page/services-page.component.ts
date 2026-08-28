import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';

interface ServiceItem {
  title: string;
  description: string;
}

@Component({
    selector: 'app-services-page',
    imports: [CommonModule, RouterLink],
    templateUrl: './services-page.component.html'
})
export class ServicesPageComponent implements OnInit {
  services: ServiceItem[] = [
    {
      title: 'Corporate Car Rental',
      description:
        'Chauffeur-driven cars on call for client visits, airport transfers, and daily executive ' +
        'commute — billed transparently with GPS-tracked, real-time trip visibility.'
    },
    {
      title: 'Employee Transport',
      description:
        'Scheduled pickup-and-drop for BPO, IT/BT, and manufacturing teams, with route planning, ' +
        'roster management, and background-verified drivers.'
    },
    {
      title: 'Long-Term & Monthly Rentals',
      description:
        'Dedicated vehicles on long-term contract for teams that need consistent, budgeted ' +
        'mobility without owning or maintaining a fleet.'
    },
    {
      title: 'Events & Conferences',
      description:
        'Cars, Tempo Travellers, and 48-seater buses for conferences, offsites, and large group ' +
        'movement — scaled to guest count with a single point of contact.'
    },
    {
      title: 'Airport & Outstation Transfers',
      description:
        'Point-to-point airport drops/pickups and outstation trips, with the same chauffeur ' +
        'standards and transparent extra-hour/extra-km pricing as our local rentals.'
    },
    {
      title: 'Leisure & Family Travel',
      description:
        'Comfortable, air-conditioned cars for family outings and weekend trips — book by the ' +
        '8-hour package or by the day for longer journeys.'
    }
  ];

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.setPage({
      title: 'Services — Corporate & Leisure Car Rental in Bangalore | Rent A Drive',
      description:
        'Corporate car rental, employee transport, long-term rentals, event transport, and ' +
        'airport transfers — chauffeur-driven mobility solutions from Rent A Drive, Bangalore.',
      path: '/services'
    });
  }
}
