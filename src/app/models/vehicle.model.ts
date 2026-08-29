export type FleetCategory = 'Standard' | 'Superior' | 'Luxury' | 'Bus';

export interface Vehicle {
  id: number;
  name: string;
  category: FleetCategory;
  imageUrl: string;
  price8Hr?: number | null;
  extraHourRate?: number | null;
  extraKmRate?: number | null;
  pricePerDay?: number | null;
  pricePerDayNonAc?: number | null;
  note?: string | null;
  // Generic specs of the car model itself (not per-unit) — used on the
  // homepage "Popular Cars" teaser and the checkout summary.
  fuel?: string;
  transmission?: string;
  seats?: number;
}
