"use client";

import { useMemo, useState } from "react";
import RiderHeader from "@/components/rider/RiderHeader";
import RideModeTabs from "@/components/rider/RideModeTabs";
import RideSearchForm from "@/components/rider/RideSearchForm";
import FareEstimateCard from "@/components/rider/FareEstimateCard";
import MatchingDrivers from "@/components/rider/MatchingDrivers";
import BookingCard from "@/components/rider/BookingCard";
import NotificationsPanel from "@/components/rider/NotificationsPanel";
import { estimateTrip } from "@/lib/fare";
import { getMatchedDrivers } from "@/lib/match";
import { baseDrivers, initialNotifications } from "@/lib/riderData";

export default function RiderPage() {
  const [mode, setMode] = useState<"rideNow" | "schedule" | "flexible">("rideNow");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [rideType, setRideType] = useState<"shared" | "solo">("shared");
  const [selectedDriverId, setSelectedDriverId] = useState<number | null>(null);
  const [notifications, setNotifications] = useState(initialNotifications);

  function handleSearch() {
    setNotifications((prev) => [
      {
        id: Date.now(),
        title: "Search complete",
        message: `Ride search completed for ${from || "pickup"} → ${to || "destination"}.`,
        type: "ride",
        time: "now",
      },
      ...prev,
    ]);
  }

  const estimate = useMemo(() => {
    return estimateTrip(from, to, passengers, rideType);
  }, [from, to, passengers, rideType]);

  const drivers = useMemo(() => {
    return getMatchedDrivers(baseDrivers, from, to, passengers, rideType);
  }, [from, to, passengers, rideType]);

  const selectedDriver =
    drivers.find((driver) => driver.id === selectedDriverId) || null;

  function handleChat(driverName: string) {
    setNotifications((prev) => [
      {
        id: Date.now(),
        title: "Chat opened",
        message: `You opened chat with ${driverName}.`,
        type: "ride",
        time: "now",
      },
      ...prev,
    ]);
  }

  function handleConfirm() {
    if (!selectedDriver) return;

    setNotifications((prev) => [
      {
        id: Date.now(),
        title: "Ride confirmed",
        message: `Your ride with ${selectedDriver.name} has been confirmed.`,
        type: "ride",
        time: "now",
      },
      ...prev,
    ]);
  }

  return (
    <div>
      <RiderHeader />

      <div className="p-10">
        <RideModeTabs mode={mode} setMode={setMode} />

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <RideSearchForm
            mode={mode}
            from={from}
            to={to}
            passengers={passengers}
            rideType={rideType}
            setFrom={setFrom}
            setTo={setTo}
            setPassengers={setPassengers}
            setRideType={setRideType}
            onSearch={handleSearch}
          />

          <FareEstimateCard estimate={estimate} rideType={rideType} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <MatchingDrivers
            drivers={drivers}
            selectedDriverId={selectedDriverId}
            onSelect={setSelectedDriverId}
            onChat={handleChat}
          />

          <BookingCard driver={selectedDriver} onConfirm={handleConfirm} />
        </div>

        <div className="mt-6">
          <NotificationsPanel notifications={notifications} />
        </div>
      </div>
    </div>
  );
}