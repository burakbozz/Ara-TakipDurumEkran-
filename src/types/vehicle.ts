export type VehicleStatus = 'active' | 'maintenance' | 'broken';

export interface Vehicle {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  status: VehicleStatus;
  lastServiceDate: string;
  mileage: number;
  imageColor: string;
  driver?: string;
  location?: string;
}
