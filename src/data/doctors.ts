import type { Locale } from "./site";

export interface DoctorRecord {
  id: string;
  slug: string;
  published: boolean;
  hospitalId: string;
  name: string;
  speciality: Record<Locale, string>;
  designation: Record<Locale, string>;
  qualifications: string;
  experienceYears: number;
  location: string;
  portrait: string;
  overview: Record<Locale, string>;
}

// Published doctor profiles are added only after formal credential verification and consent.
export const DOCTORS: DoctorRecord[] = [];
