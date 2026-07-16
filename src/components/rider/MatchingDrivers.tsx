import { MatchedDriver } from "@/types/rider";
import { money } from "@/lib/fare";

interface Props {
  drivers: MatchedDriver[];
  selectedDriverId: number | null;
  onSelect: (driverId: number) => void;
  onChat: (driverName: string) => void;
}

export default function MatchingDrivers({
  drivers,
  selectedDriverId,
  onSelect,
  onChat,
}: Props) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold">Matching Drivers</h3>
          <p className="text-sm text-slate-500">
            Drivers filtered by seats and ride details.
          </p>
        </div>
        <p className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium">
          {drivers.length} matches
        </p>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {drivers.map((driver) => (
          <div
            key={driver.id}
            className={`rounded-3xl border p-5 transition ${
              selectedDriverId === driver.id
                ? "border-blue-500 bg-blue-50"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-lg font-bold">{driver.name}</h4>
                <p className="text-sm text-slate-500">
                  {driver.vehicle} • ⭐ {driver.rating}
                </p>
              </div>
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                {driver.matchScore}% match
              </span>
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p><span className="font-semibold">Route:</span> {driver.route}</p>
              <p><span className="font-semibold">Pickup area:</span> {driver.pickupArea}</p>
              <p><span className="font-semibold">Window:</span> {driver.timeWindow}</p>
              <p><span className="font-semibold">ETA:</span> {driver.eta}</p>
              <p><span className="font-semibold">Seats available:</span> {driver.seats}</p>
              <p><span className="font-semibold">Approx fare:</span> {money(driver.approxFare)}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => onSelect(driver.id)}
                className="rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Select Ride
              </button>
              <button
                onClick={() => onChat(driver.name)}
                className="rounded-2xl border px-4 py-2 text-sm font-semibold"
              >
                Chat
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}