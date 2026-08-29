import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Vehicle } from '../../models/vehicle.model';
import { FALLBACK_VEHICLES, localVehicleImage } from '../../data/vehicles.data';

@Component({
    selector: 'app-popular-cars',
    imports: [CommonModule, NgOptimizedImage, RouterLink],
    templateUrl: './popular-cars.component.html'
})
export class PopularCarsComponent {
  // A hand-picked spread from the full rate card (see vehicles.data.ts) spanning
  // sedan, sedan, MPV and SUV body types, matching what's shown on the /fleet page.
  private readonly featuredNames = ['Swift Dzire', 'Toyota Corolla Altis', 'Innova Crysta', 'Fortuner'];

  cars: Vehicle[] = FALLBACK_VEHICLES.filter(v => this.featuredNames.includes(v.name));

  localImage(vehicle: Vehicle): string {
    return localVehicleImage(vehicle);
  }
}
