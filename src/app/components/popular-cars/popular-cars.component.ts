import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

interface PopularCar {
  name: string;
  image: string;
  price8Hr: number;
  fuel: string;
  transmission: string;
  seats: number;
}

@Component({
    selector: 'app-popular-cars',
    imports: [CommonModule, NgOptimizedImage, RouterLink],
    templateUrl: './popular-cars.component.html'
})
export class PopularCarsComponent {
  // A hand-picked spread from the full rate card (see fleet.component.ts) spanning
  // sedan, sedan, MPV and SUV body types, matching what's shown on the /fleet page.
  cars: PopularCar[] = [
    { name: 'Swift Dzire', image: 'assets/images/car-dzire.jpeg', price8Hr: 2200, fuel: 'Petrol', transmission: 'Manual', seats: 5 },
    { name: 'Toyota Corolla Altis', image: 'assets/images/car-altis.jpeg', price8Hr: 3500, fuel: 'Petrol', transmission: 'Automatic', seats: 5 },
    { name: 'Innova Crysta', image: 'assets/images/car-innova.png', price8Hr: 3200, fuel: 'Diesel', transmission: 'Manual', seats: 7 },
    { name: 'Fortuner', image: 'assets/images/car-fortuner.jpeg', price8Hr: 6500, fuel: 'Diesel', transmission: 'Automatic', seats: 7 }
  ];
}
