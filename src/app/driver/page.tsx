"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase/client";

type Ride = {
  id: string;
  pickup: string;
  destination: string;
  price: number;
  status: string;
};

export default function DriverPage() {
  const [rides, setRides] = useState<Ride[]>([]);

  const fetchRides = async () => {
    const { data, error } = await supabase
      .from("rides")
      .select("*")
      .eq("status", "pending");

    if (error) {
      console.log(error);
      alert(error.message);
    } else {
      setRides(data || []);
    }
  };

  useEffect(() => {
    fetchRides();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Available Ride Requests</h1>

      {rides.length === 0 ? (
        <p>No pending rides available.</p>
      ) : (
        rides.map((ride) => (
          <div
            key={ride.id}
            style={{
              border: "1px solid #ccc",
              padding: "16px",
              marginTop: "16px",
              borderRadius: "8px",
            }}
          >
            <p><strong>Pickup:</strong> {ride.pickup}</p>
            <p><strong>Destination:</strong> {ride.destination}</p>
            <p><strong>Price:</strong> ${ride.price}</p>
            <p><strong>Status:</strong> {ride.status}</p>
          </div>
        ))
      )}
    </div>
  );
}