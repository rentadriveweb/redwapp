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
}
