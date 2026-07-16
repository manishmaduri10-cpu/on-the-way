import {
  DriverItem,
  FlexibleRequest,
  NotificationItem,
  RideHistoryItem,
} from "@/types/rider";

export const baseDrivers: DriverItem[] = [
  {
    id: 1,
    name: "Sarah K",
    rating: 4.9,
    vehicle: "Toyota Camry",
    route: "FAU → Downtown Miami",
    eta: "8 min",
    seats: 3,
    baseFare: 18,
    timeWindow: "4:00 PM - 5:00 PM",
    pickupArea: "Boca Raton",
  },
  {
    id: 2,
    name: "John D",
    rating: 4.8,
    vehicle: "Honda Accord",
    route: "Boca Raton → Fort Lauderdale",
    eta: "12 min",
    seats: 2,
    baseFare: 14,
    timeWindow: "2:00 PM - 4:00 PM",
    pickupArea: "FAU / Boca",
  },
  {
    id: 3,
    name: "Maya P",
    rating: 4.7,
    vehicle: "Hyundai Tucson",
    route: "FAU → Miami Airport",
    eta: "10 min",
    seats: 4,
    baseFare: 22,
    timeWindow: "5:00 PM - 6:30 PM",
    pickupArea: "Campus North Gate",
  },
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    type: "ride",
    title: "Ride reminder",
    message: "Your scheduled ride starts in 30 minutes.",
    time: "2 min ago",
  },
  {
    id: 2,
    type: "match",
    title: "New match found",
    message: "2 drivers match your FAU → Miami request.",
    time: "12 min ago",
  },
];

export const initialRequests: FlexibleRequest[] = [
  {
    id: 101,
    from: "FAU",
    to: "Downtown Miami",
    date: "2026-03-15",
    earliest: "14:00",
    latest: "18:00",
    passengers: 2,
    rideType: "shared",
    status: "Matching",
    matches: 3,
  },
];

export const initialHistory: RideHistoryItem[] = [
  {
    id: 1,
    from: "FAU",
    to: "Boca Center",
    date: "Mar 10, 2026",
    fare: "$12",
    status: "Completed",
  },
  {
    id: 2,
    from: "FAU",
    to: "Fort Lauderdale",
    date: "Mar 8, 2026",
    fare: "$16",
    status: "Completed",
  },
];