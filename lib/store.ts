import { promises as fs } from 'fs';
import path from 'path';
import {
  STAYS,
  EXPERIENCES,
  GALLERY_ITEMS,
  RESORT_PHONES,
  RESORT_DESTINATIONS,
  type StayItem,
  type ExperienceItem,
  type GalleryItem,
} from './resort-data';

export type ReservationStatus = 'pending' | 'confirmed' | 'checked_in' | 'cancelled';

export interface ReservationItem {
  id: string;
  guestName: string;
  mobile: string;
  stayName: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  notes: string;
  status: ReservationStatus;
  estimatedTotal: number;
  createdAt: string;
}

export interface SiteSettings {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  welcomeMicroLabel: string;
  welcomeTitle: string;
  welcomeCopy: string;
  primaryPhone: string;
  primaryPhoneDisplay: string;
  secondaryPhone: string;
  secondaryPhoneDisplay: string;
  locationText: string;
  destinations: string[];
}

export interface ResortStore {
  settings: SiteSettings;
  stays: (StayItem & { available?: boolean })[];
  experiences: ExperienceItem[];
  gallery: GalleryItem[];
  reservations: ReservationItem[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'resort-store.json');

export function getDefaultStore(): ResortStore {
  return {
    settings: {
      heroEyebrow: 'LUXURY • NATURE • TRANQUILITY',
      heroTitleLine1: 'A Hidden Paradise',
      heroTitleLine2: 'in Kerala’s Hills',
      heroSubtitle:
        'Stay above the tea gardens, wake up to misty mountains, and immerse in the calm beauty of nature.',
      welcomeMicroLabel: 'WELCOME TO THE MIST',
      welcomeTitle: 'THE MIST',
      welcomeCopy:
        'Experience a one-of-a-kind stay surrounded by lush tea gardens in Kerala’s hills, with spacious balconies offering breathtaking mountain and valley views. Featuring Balinese-inspired cottages, Jacuzzi glamps, and private pool villas for a serene, rejuvenating getaway.',
      primaryPhone: RESORT_PHONES.primary,
      primaryPhoneDisplay: RESORT_PHONES.primaryDisplay,
      secondaryPhone: RESORT_PHONES.secondary,
      secondaryPhoneDisplay: RESORT_PHONES.secondaryDisplay,
      locationText: 'Vagamon · Idukki · Kerala, India',
      destinations: [...RESORT_DESTINATIONS],
    },
    stays: STAYS.map((s) => ({ ...s, available: true })),
    experiences: [...EXPERIENCES],
    gallery: [...GALLERY_ITEMS],
    reservations: [
      {
        id: 'RES-2026-101',
        guestName: 'Arjun & Meera Nair',
        mobile: '+91 98470 11223',
        stayName: 'Eagle Eye Nest with Pool',
        checkIn: '2026-12-19',
        checkOut: '2026-12-21',
        guests: '2 Adults',
        notes: 'Anniversary stay — requested candlelit private dining.',
        status: 'confirmed',
        estimatedTotal: 54000,
        createdAt: '2026-12-14T09:15:00.000Z',
      },
      {
        id: 'RES-2026-102',
        guestName: 'Rohan Kulkarni',
        mobile: '+91 98201 44556',
        stayName: 'Eagle Eye Nest',
        checkIn: '2026-12-22',
        checkOut: '2026-12-24',
        guests: '2 Adults',
        notes: 'Interested in early morning Jeep Safari.',
        status: 'pending',
        estimatedTotal: 44000,
        createdAt: '2026-12-15T04:10:00.000Z',
      },
      {
        id: 'RES-2026-103',
        guestName: 'Divya & Karthik Menon',
        mobile: '+91 97455 77889',
        stayName: 'Luxury Glamps',
        checkIn: '2026-12-15',
        checkOut: '2026-12-17',
        guests: '2 Adults',
        notes: 'Checked in at 2:30 PM, complimentary breakfast included.',
        status: 'checked_in',
        estimatedTotal: 31000,
        createdAt: '2026-12-12T11:30:00.000Z',
      },
    ],
  };
}

export async function readStore(): Promise<ResortStore> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<ResortStore>;
    const defaults = getDefaultStore();
    return {
      settings: { ...defaults.settings, ...(parsed.settings || {}) },
      stays: parsed.stays?.length ? parsed.stays : defaults.stays,
      experiences: parsed.experiences?.length ? parsed.experiences : defaults.experiences,
      gallery: parsed.gallery?.length ? parsed.gallery : defaults.gallery,
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : defaults.reservations,
    };
  } catch {
    const defaults = getDefaultStore();
    await writeStore(defaults);
    return defaults;
  }
}

export async function writeStore(data: ResortStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

export function estimateReservationTotal(
  stays: StayItem[],
  stayName: string,
  checkIn: string,
  checkOut: string
): number {
  const matched = stays.find((s) => s.name.toLowerCase() === stayName.toLowerCase());
  const rate = matched ? Number(matched.price.replace(/[^0-9]/g, '')) || 0 : 0;
  if (!checkIn || !checkOut) return rate;
  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const nights = Math.max(1, Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)));
  return rate * nights;
}
