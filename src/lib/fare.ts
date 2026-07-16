import { FareEstimate, RideType } from "@/types/rider";

function seed(text: string) {
  return text.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

export function money(value: number) {
  return `$${value.toFixed(0)}`;
}

export function estimateTrip(
  from: string,
  to: string,
  passengers: number,
  rideType: RideType
): FareEstimate {
  if (!from.trim() || !to.trim()) {
    return {
      distance: 0,
      minutes: 0,
      minFare: 0,
      maxFare: 0,
      carbonSaved: 0,
    };
  }

  const base = (seed(from) + seed(to)) % 22;
  const distance = 4 + base + passengers * 1.2;
  const minutes = Math.round(distance * 2.1 + 8);
  const rideMultiplier = rideType === "solo" ? 1.25 : 0.95;
  const passengerMultiplier = 1 + (passengers - 1) * 0.28;
  const avgFare = distance * 1.35 * rideMultiplier * passengerMultiplier;
  const minFare = Math.max(8, Math.round(avgFare - 3));
  const maxFare = Math.max(minFare + 2, Math.round(avgFare + 3));
  const carbonSaved =
    rideType === "shared" ? Number((distance * 0.08).toFixed(1)) : 0;

  return {
    distance: Number(distance.toFixed(1)),
    minutes,
    minFare,
    maxFare,
    carbonSaved,
  };
}