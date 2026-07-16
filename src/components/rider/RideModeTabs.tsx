import { RideMode } from "@/types/rider";

interface Props {
  mode: RideMode;
  setMode: (mode: RideMode) => void;
}

export default function RideModeTabs({ mode, setMode }: Props) {
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      <button
        onClick={() => setMode("rideNow")}
        className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
          mode === "rideNow" ? "bg-white text-slate-900" : "bg-white/10 text-white"
        }`}
      >
        Ride Now
      </button>

      <button
        onClick={() => setMode("schedule")}
        className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
          mode === "schedule" ? "bg-white text-slate-900" : "bg-white/10 text-white"
        }`}
      >
        Schedule Ride
      </button>

      <button
        onClick={() => setMode("flexible")}
        className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
          mode === "flexible" ? "bg-white text-slate-900" : "bg-white/10 text-white"
        }`}
      >
        Flexible Match
      </button>
    </div>
  );
}