import { MatchedDriver } from "@/types/rider";

interface Props {
  driver: MatchedDriver | null;
  onConfirm: () => void;
}

export default function BookingCard({ driver, onConfirm }: Props) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow">
      <h3 className="text-xl font-bold">Booking</h3>

      {driver ? (
        <>
          <p className="mt-3 font-semibold">{driver.name}</p>
          <p className="text-sm text-gray-500">{driver.vehicle}</p>
          <p className="mt-2">Fare: ${driver.approxFare}</p>

          <button
            onClick={onConfirm}
            className="mt-4 w-full bg-green-600 text-white p-3 rounded-xl"
          >
            Confirm Ride
          </button>
        </>
      ) : (
        <p className="text-gray-500 mt-3">No driver selected</p>
      )}
    </div>
  );
}