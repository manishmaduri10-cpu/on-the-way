import { supabase } from "@/lib/client";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white">
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="max-w-3xl">

          <h1 className="text-6xl font-bold tracking-tight">
            On The Way
          </h1>

          <p className="mt-6 text-xl text-slate-300">
            Your Ride, Your Time
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Smart ride sharing platform connecting riders and drivers for affordable travel.
          </p>

          <div className="mt-10 flex gap-4 justify-center">

            <Link
              href="/rider"
              className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Rider
            </Link>

            <Link
              href="/driver"
              className="border border-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Driver
            </Link>

            <Link
              href="/admin"
              className="border border-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Admin
            </Link>

          </div>

        </div>
      </section>
    </main>
  );
}