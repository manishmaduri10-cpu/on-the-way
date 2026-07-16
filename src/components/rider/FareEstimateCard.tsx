import { FareEstimate, RideType } from "@/types/rider";
import { money } from "@/lib/fare";

interface Props {
  estimate: FareEstimate;
  rideType: RideType;
}

export default function FareEstimateCard({ estimate, rideType }: Props) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h3 className="text-xl font-bold">Estimated Fare</h3>
      <p className="mt-1 text-sm text-slate-500">
        Approximate cost before booking.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Distance</p>
          <p className="mt-1 text-2xl font-bold">
            {estimate.distance ? `${estimate.distance} mi` : "--"}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Travel time</p>
          <p className="mt-1 text-2xl font-bold">
            {estimate.minutes ? `${estimate.minutes} min` : "--"}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Estimated fare</p>
          <p className="mt-1 text-2xl font-bold">
            {estimate.minFare
              ? `${money(estimate.minFare)} - ${money(estimate.maxFare)}`
              : "--"}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Carbon saved</p>
          <p className="mt-1 text-2xl font-bold">
            {rideType === "shared" && estimate.carbonSaved
              ? `${estimate.carbonSaved} kg`
              : "--"}
          </p>
        </div>
      </div>
    </div>
  );
}