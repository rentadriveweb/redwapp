import { Vehicle } from '../models/vehicle.model';

// Mirrors the published rentadrive.in rate card. Used as a fallback whenever
// the RentADrive.Api backend isn't reachable, so the fleet/checkout sections
// still render the real lineup and prices instead of an error state. Shared
// by the Fleet page, the homepage "Popular Cars" teaser, and Checkout so
// there's exactly one source of truth for vehicle data.
export const FALLBACK_VEHICLES: Vehicle[] = [
  { id: 1, name: 'Toyota Etios', category: 'Standard', imageUrl: '', price8Hr: 2200, extraHourRate: 175, extraKmRate: 15, fuel: 'Petrol', transmission: 'Manual', seats: 5 },
  { id: 2, name: 'Swift Dzire', category: 'Standard', imageUrl: '', price8Hr: 2200, extraHourRate: 175, extraKmRate: 15, fuel: 'Petrol', transmission: 'Manual', seats: 5 },
  { id: 3, name: 'Toyota Corolla Altis', category: 'Superior', imageUrl: '', price8Hr: 3500, extraHourRate: 350, extraKmRate: 35, fuel: 'Petrol', transmission: 'Automatic', seats: 5 },
  { id: 4, name: 'Nissan Sunny', category: 'Superior', imageUrl: '', price8Hr: 3500, extraHourRate: 350, extraKmRate: 35, fuel: 'Petrol', transmission: 'Manual', seats: 5 },
  { id: 5, name: 'Innova Crysta', category: 'Superior', imageUrl: '', price8Hr: 3200, extraHourRate: 275, extraKmRate: 20, fuel: 'Diesel', transmission: 'Manual', seats: 7 },
  { id: 6, name: 'Mercedes Benz C Class', category: 'Luxury', imageUrl: '', price8Hr: 10000, extraHourRate: 1000, extraKmRate: 100, fuel: 'Petrol', transmission: 'Automatic', seats: 5 },
  { id: 7, name: 'Mercedes E Class', category: 'Luxury', imageUrl: '', price8Hr: 14000, extraHourRate: 1400, extraKmRate: 140, fuel: 'Petrol', transmission: 'Automatic', seats: 5 },
  { id: 8, name: 'Mercedes S Class', category: 'Luxury', imageUrl: '', price8Hr: 20000, extraHourRate: 2000, extraKmRate: 200, fuel: 'Petrol', transmission: 'Automatic', seats: 5 },
  { id: 9, name: 'Fortuner', category: 'Luxury', imageUrl: '', price8Hr: 6500, extraHourRate: 650, extraKmRate: 65, fuel: 'Diesel', transmission: 'Automatic', seats: 7 },
  { id: 10, name: 'BMW', category: 'Luxury', imageUrl: '', price8Hr: 14000, extraHourRate: 1400, extraKmRate: 140, fuel: 'Petrol', transmission: 'Automatic', seats: 5 },
  { id: 11, name: 'Toyota Commuter', category: 'Luxury', imageUrl: '', price8Hr: 12000, extraHourRate: 1200, extraKmRate: 75, fuel: 'Diesel', transmission: 'Manual', seats: 12 },
  { id: 12, name: 'Tempo Traveller', category: 'Bus', imageUrl: '', pricePerDay: 8500, pricePerDayNonAc: 7000, fuel: 'Diesel', transmission: 'Manual', seats: 12 },
  { id: 13, name: '48 Seater Bus', category: 'Bus', imageUrl: '', pricePerDay: 14500, note: 'Tata, Ashok Leyland, SML, Volvo etc.', fuel: 'Diesel', transmission: 'Manual', seats: 48 }
];

// Maps a vehicle name to its local image key.
const IMAGE_MAP: Record<string, string> = {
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

export function localVehicleImage(vehicle: Vehicle): string {
  const key = IMAGE_MAP[vehicle.name];
  return key ? `assets/images/${key}` : vehicle.imageUrl;
}

// A rough "per day" rate for the checkout summary — the 8-hour package rate
// for cars, or the AC per-day rate for buses. This isn't a distinct pricing
// tier of its own, just the existing rate re-used for a multi-day estimate.
export function dailyRate(vehicle: Vehicle): number {
  return vehicle.price8Hr ?? vehicle.pricePerDay ?? 0;
}
