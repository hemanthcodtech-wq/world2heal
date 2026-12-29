import type { Locale } from "./site";

export interface HospitalRecord {
  id: string;
  slug: string;
  published: boolean;
  name: string;
  city: string;
  state: string;
  coverImage: string;
  gallery: string[];
  specialities: string[];
  accreditations: string[];
  overview: Record<Locale, string>;
  facilities: Record<Locale, string[]>;
}

// Published hospital records are added only after formal verification and institutional permission.
export const HOSPITALS: HospitalRecord[] = [];
