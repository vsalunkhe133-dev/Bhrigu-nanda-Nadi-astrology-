export interface UserDetails {
  name: string;
  dob: string;
  time: string;
  place: string;
  latitude?: string;
  longitude?: string;
  rashi?: string;
  lagna?: string;
  nakshatra?: string;
  query: string;
}

export interface ApiResponse {
  result?: string;
  error?: string;
}

export interface HistoryEntry {
  id: string;
  date: string;
  details: UserDetails;
  result: string;
}
