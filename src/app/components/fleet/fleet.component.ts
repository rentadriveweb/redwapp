import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VehicleService } from '../../services/vehicle.service';
import { AnalyticsService } from '../../services/analytics.service';
import { Vehicle, FleetCategory } from '../../models/vehicle.model';

// Mirrors the published rentadrive.in rate card. Used as a fallback whenever
// the RentADrive.Api backend isn't reachable, so the fleet section still
// renders the real lineup and prices instead of an error state.
const FALLBACK_VEHICLES: Vehicle[] = [
  { id: 1, name: 'Toyota Etios', category: 'Standard', imageUrl: '', price8Hr: 2200, extraHourRate: 175, extraKmRate: 15 },
  { id: 2, name: 'Swift Dzire', category: 'Standard', imageUrl: '', price8Hr: 2200, extraHourRate: 175, extraKmRate: 15 },
  { id: 3, name: 'Toyota Corolla Altis', category: 'Superior', imageUrl: '', price8Hr: 3500, extraHourRate: 350, extraKmRate: 35 },
  { id: 4, name: 'Nissan Sunny', category: 'Superior', imageUrl: '', price8Hr: 3500, extraHourRate: 350, extraKmRate: 35 },
  { id: 5, name: 'Innova Crysta', category: 'Superior', imageUrl: '', price8Hr: 3200, extraHourRate: 275, extraKmRate: 20 },
  { id: 6, name: 'Mercedes Benz C Class', category: 'Luxury', imageUrl: '', price8Hr: 10000, extraHourRate: 1000, extraKmRate: 100 },
  { id: 7, name: 'Mercedes E Class', category: 'Luxury', imageUrl: '', price8Hr: 14000, extraHourRate: 1400, extraKmRate: 140 },
  { id: 8, name: 'Mercedes S Class', category: 'Luxury', imageUrl: '', price8Hr: 20000, extraHourRate: 2000, extraKmRate: 200 },
  { id: 9, name: 'Fortuner', category: 'Luxury', imageUrl: '', price8Hr: 6500, extraHourRate: 650, extraKmRate: 65 },
  { id: 10, name: 'BMW', category: 'Luxury', imageUrl: '', price8Hr: 14000, extraHourRate: 1400, extraKmRate: 140 },
  { id: 11, name: 'Toyota Commuter', category: 'Luxury', imageUrl: '', price8Hr: 12000, extraHourRate: 1200, extraKmRate: 75 },
  { id: 12, name: 'Tempo Traveller', category: 'Bus', imageUrl: '', pricePerDay: 8500, pricePerDayNonAc: 7000 },
  { id: 13, name: '48 Seater Bus', category: 'Bus', imageUrl: '', pricePerDay: 14500, note: 'Tata, Ashok Leyland, SML, Volvo etc.' }
];

@Component({
    selector: 'app-fleet',
    imports: [CommonModule, NgOptimizedImage, RouterLink],
    templateUrl: './fleet.component.html'
})
export class FleetComponent implements OnInit {
  categories: FleetCategory[] = ['Standard', 'Superior', 'Luxury', 'Bus'];
  activeCategory: FleetCategory = 'Standard';

  allVehicles: Vehicle[] = [];
  loading = true;
  error = false;

  constructor(
    private vehicleService: VehicleService,
    private analytics: AnalyticsService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    // During SSR/prerendering there's no browser context to resolve a relative
    // API URL against (and no live backend to call anyway), so skip the network
    // request server-side and render straight from the known rate card. The
    // browser still attempts the live API on hydration for real visitors.
    if (!isPlatformBrowser(this.platformId)) {
      this.allVehicles = FALLBACK_VEHICLES;
      this.loading = false;
      return;
    }

    this.vehicleService.getAll().subscribe({
      next: (vehicles) => {
        this.allVehicles = vehicles.length ? vehicles : FALLBACK_VEHICLES;
        this.loading = false;
      },
      error: () => {
        // Backend unreachable — fall back to the known rate card rather than
        // showing an error, so the fleet still renders correctly.
        this.allVehicles = FALLBACK_VEHICLES;
        this.loading = false;
      }
    });
  }

  selectCategory(category: FleetCategory): void {
    this.activeCategory = category;
    this.analytics.trackEvent('fleet_tab_select', { category });
  }

  get visibleVehicles(): Vehicle[] {
    return this.allVehicles.filter(v => v.category === this.activeCategory);
  }

  // Maps a vehicle name to its local image key. Falls back to the API-supplied
  // imageUrl (still WordPress-hosted) only if a local asset hasn't been mapped yet.
  localImage(vehicle: Vehicle): string {
    const map: Record<string, string> = {
      'Toyota Etios': 'car-etios.jpeg',
      'Swift Dzire': 'car-dzire.jpeg',
      'Toyota Corolla Altis': 'car-altis.jpeg',
      'Nissan Sunny': 'car-sunny.jpeg',
      'Innova Crysta': 'car-innova.png',
      'Mercedes Benz C Class': 'car-cclass.jpeg',
      'Mercedes E Class': 'car-eclass.jpeg',
      'Mercedes S Class': 'car-sclass.jpeg',
      'Fortuner': 'car-fortuner.jpeg',
      'BMW': 'car-bmw.jpeg',
      'Toyota Commuter': 'car-commuter.jpeg',
      'Tempo Traveller': 'car-tempo.jpeg',
      '48 Seater Bus': 'car-bus48.jpeg'
    };
    const key = map[vehicle.name];
    return key ? `assets/images/${key}` : vehicle.imageUrl;
  }

  trackEnquiry(vehicle: Vehicle): void {
    this.analytics.trackEvent('vehicle_enquiry', {
      vehicle_name: vehicle.name,
      category: vehicle.category
    });
  }
}
