export type RideMode = "rideNow" | "schedule" | "flexible";
export type RideType = "shared" | "solo";

export type NotificationType = "ride" | "match" | "payment" | "safety" | "system";

export interface NotificationItem {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
}

export interface DriverItem {
  id: number;
  name: string;
  rating: number;
  vehicle: string;
  route: string;
  eta: string;
  seats: number;
  baseFare: number;
  timeWindow: string;
  pickupArea: string;
}

export interface FlexibleRequest {
  id: number;
  from: string;
  to: string;
  date: string;
  earliest: string;
  latest: string;
  passengers: number;
  rideType: RideType;
  status: string;
  matches: number;
}

export interface RideHistoryItem {
  id: number;
  from: string;
  to: string;
  date: string;
  fare: string;
  status: string;
}

export interface FareEstimate {
  distance: number;
  minutes: number;
  minFare: number;
  maxFare: number;
  carbonSaved: number;
}

export interface MatchedDriver extends DriverItem {
  matchScore: number;
  approxFare: number;
}