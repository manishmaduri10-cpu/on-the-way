interface Props {
  from: string;
  to: string;
}

export default function MapPlaceholder({ from, to }: Props) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h3 className="text-xl font-bold">Map Preview</h3>
      <p className="mt-1 text-sm text-slate-500">
        Google Maps / Mapbox can be connected here next.
      </p>

      <div className="mt-5 flex h-64 items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 text-center text-slate-500">
        <div>
          <p className="text-lg font-semibold">Route Preview</p>
          <p className="mt-2 text-sm">
            {from || "Pickup"} → {to || "Destination"}
          </p>
        </div>
      </div>
    </div>
  );
}