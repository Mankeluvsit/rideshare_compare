export interface RideResult {
  provider: string;
  priceUsd: number;
  distanceKm: number;
  etaMinutes: number;
  availabilityPct: number;
}

export interface CompareResponse {
  origin: string;
  destination: string;
  passengers: number;
  comparedAt: string;
  results: RideResult[];
}
