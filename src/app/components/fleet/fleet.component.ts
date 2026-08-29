import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VehicleService } from '../../services/vehicle.service';
import { AnalyticsService } from '../../services/analytics.service';
import { Vehicle, FleetCategory } from '../../models/vehicle.model';
import { FALLBACK_VEHICLES, localVehicleImage } from '../../data/vehicles.data';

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

  localImage(vehicle: Vehicle): string {
    return localVehicleImage(vehicle);
  }

  trackEnquiry(vehicle: Vehicle): void {
    this.analytics.trackEvent('vehicle_enquiry', {
      vehicle_name: vehicle.name,
      category: vehicle.category
    });
  }
}
