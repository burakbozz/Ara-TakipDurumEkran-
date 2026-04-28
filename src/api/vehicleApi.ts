import type { Vehicle } from '../types/vehicle';

const VEHICLES: Vehicle[] = [
  {
    id: '1',
    plate: '34 ABC 001',
    brand: 'Ford',
    model: 'Transit',
    year: 2021,
    status: 'active',
    lastServiceDate: '2024-11-15',
    mileage: 42350,
    imageColor: '#3B82F6',
    driver: 'Ahmet Yılmaz',
    location: 'İstanbul, Kadıköy',
  },
  {
    id: '2',
    plate: '06 DEF 202',
    brand: 'Mercedes',
    model: 'Sprinter',
    year: 2020,
    status: 'maintenance',
    lastServiceDate: '2024-10-05',
    mileage: 87200,
    imageColor: '#F59E0B',
    driver: 'Mehmet Demir',
    location: 'Ankara, Çankaya',
  },
  {
    id: '3',
    plate: '35 GHI 303',
    brand: 'Volkswagen',
    model: 'Crafter',
    year: 2022,
    status: 'active',
    lastServiceDate: '2025-01-20',
    mileage: 18900,
    imageColor: '#10B981',
    driver: 'Fatma Kaya',
    location: 'İzmir, Bornova',
  },
  {
    id: '4',
    plate: '16 JKL 404',
    brand: 'Renault',
    model: 'Master',
    year: 2019,
    status: 'broken',
    lastServiceDate: '2024-08-30',
    mileage: 123400,
    imageColor: '#EF4444',
    driver: 'Ali Çelik',
    location: 'Bursa, Nilüfer',
  },
  {
    id: '5',
    plate: '01 MNO 505',
    brand: 'Peugeot',
    model: 'Boxer',
    year: 2023,
    status: 'active',
    lastServiceDate: '2025-02-10',
    mileage: 9500,
    imageColor: '#8B5CF6',
    driver: 'Zeynep Arslan',
    location: 'Adana, Seyhan',
  },
  {
    id: '6',
    plate: '07 PRS 606',
    brand: 'Fiat',
    model: 'Ducato',
    year: 2020,
    status: 'maintenance',
    lastServiceDate: '2024-09-14',
    mileage: 65000,
    imageColor: '#F97316',
    driver: 'Hasan Koç',
    location: 'Antalya, Muratpaşa',
  },
  {
    id: '7',
    plate: '34 TUV 707',
    brand: 'Toyota',
    model: 'HiAce',
    year: 2021,
    status: 'active',
    lastServiceDate: '2024-12-01',
    mileage: 55200,
    imageColor: '#06B6D4',
    driver: 'Ayşe Yıldız',
    location: 'İstanbul, Bakırköy',
  },
  {
    id: '8',
    plate: '31 WXY 808',
    brand: 'Iveco',
    model: 'Daily',
    year: 2018,
    status: 'broken',
    lastServiceDate: '2024-07-22',
    mileage: 198700,
    imageColor: '#EC4899',
    driver: 'Mustafa Şahin',
    location: 'Hatay, Antakya',
  },
  {
    id: '9',
    plate: '55 ZAB 909',
    brand: 'Citroën',
    model: 'Jumper',
    year: 2022,
    status: 'active',
    lastServiceDate: '2025-01-05',
    mileage: 27100,
    imageColor: '#14B8A6',
    driver: 'Elif Özcan',
    location: 'Samsun, İlkadım',
  },
  {
    id: '10',
    plate: '42 CDE 010',
    brand: 'MAN',
    model: 'TGE',
    year: 2023,
    status: 'maintenance',
    lastServiceDate: '2025-03-01',
    mileage: 6800,
    imageColor: '#6366F1',
    driver: 'İbrahim Kılıç',
    location: 'Konya, Selçuklu',
  },
];

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function fetchVehicles(): Promise<Vehicle[]> {
  await delay(1500);
  if (Math.random() < 0.15) {
    throw new Error('Sunucuya ulaşılamadı. Lütfen bağlantınızı kontrol edin.');
  }
  return [...VEHICLES];
}

export async function fetchVehicleById(id: string): Promise<Vehicle> {
  await delay(800);
  const vehicle = VEHICLES.find((v) => v.id === id);
  if (!vehicle) {
    throw new Error(`ID ${id} olan araç bulunamadı.`);
  }
  return { ...vehicle };
}
