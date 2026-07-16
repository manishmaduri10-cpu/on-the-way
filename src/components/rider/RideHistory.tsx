import { RideHistoryItem } from "@/types/rider";

export default function RideHistory({
  history,
}: {
  history: RideHistoryItem[];
}) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow">
      <h3 className="text-xl font-bold">Ride History</h3>

      <div className="mt-4 space-y-3">
        {history.map((h) => (
          <div key={h.id} className="border p-3 rounded-xl">
            <p className="font-semibold">
              {h.from} → {h.to}
            </p>
            <p className="text-sm text-gray-500">{h.date}</p>
            <p className="text-sm">{h.fare}</p>
          </div>
        ))}
      </div>
    </div>
  );
}