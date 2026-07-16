import { DriverItem, MatchedDriver, RideType } from "@/types/rider";

export function getMatchScore(
  driver: DriverItem,
  from: string,
  to: string,
  passengers: number
) {
  let score = 60;

  const route = driver.route.toLowerCase();
  if (from && route.includes(from.toLowerCase())) score += 15;
  if (to && route.includes(to.toLowerCase())) score += 15;
  if (driver.seats >= passengers) score += 5;
  if (driver.rating >= 4.8) score += 5;

  return Math.min(score, 98);
}

export function getMatchedDrivers(
  drivers: DriverItem[],
  from: string,
  to: string,
  passengers: number,
  rideType: RideType
): MatchedDriver[] {
  return drivers
    .filter((driver) => driver.seats >= passengers)
    .map((driver) => ({
      ...driver,
      matchScore: getMatchScore(driver, from, to, passengers),
      approxFare:
        rideType === "solo"
          ? Math.round(driver.baseFare * 1.2 + (passengers - 1) * 4)
          : Math.round(driver.baseFare * 0.95 + (passengers - 1) * 3),
    }))
    .sort((a, b) => b.matchScore - a.matchScore);
}