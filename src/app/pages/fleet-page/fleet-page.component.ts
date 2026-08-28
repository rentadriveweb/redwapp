import { Component, OnInit } from '@angular/core';
import { FleetComponent } from '../../components/fleet/fleet.component';
import { SeoService } from '../../services/seo.service';

@Component({
    selector: 'app-fleet-page',
    imports: [FleetComponent],
    templateUrl: './fleet-page.component.html'
})
export class FleetPageComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.setPage({
      title: 'Our Fleet & Rates — Rent A Drive Bangalore',
      description:
        'Standard, Superior, Luxury cars and buses for rent in Bangalore, from Toyota Etios ' +
        'to Mercedes S-Class and 48-seater coaches. Transparent 8-hour and per-day pricing.',
      path: '/fleet'
    });
  }
}
