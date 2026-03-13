"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase/client";

export default function RiderPage() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [distance, setDistance] = useState("");
  const [price, setPrice] = useState<number | null>(null);

  const calculatePrice = () => {
    const km = Number(distance);

    if (!km || km <= 0) {
      alert("Enter a valid distance");
      return;
    }

    const baseFare = 5;
    const perKm = 2;
    const total = baseFare + km * perKm;

    setPrice(total);
  };

  const requestRide = async () => {
    if (!pickup || !destination || !distance) {
      alert("Please fill all fields");
      return;
    }

    const finalPrice = price ?? 0;

    const { error } = await supabase.from("rides").insert([
      {
        pickup,
        destination,
        price: finalPrice,
        status: "pending",
      },
    ]);

    if (error) {
  console.log("Supabase error:", error);
  alert(error.message);
}
    else {
      alert("Ride requested successfully!");
      setPickup("");
      setDestination("");
      setDistance("");
      setPrice(null);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Book a Ride</h1>

      <input
        placeholder="Pickup Location"
        value={pickup}
        onChange={(e) => setPickup(e.target.value)}
      />
      <br />
      <br />

      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />
      <br />
      <br />

      <input
        placeholder="Distance in km"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
      />
      <br />
      <br />

      <button onClick={calculatePrice}>Calculate Price</button>

      <br />
      <br />

      {price !== null && <p>Estimated Price: ${price}</p>}

      <button onClick={requestRide}>Request Ride</button>
    </div>
  );
}