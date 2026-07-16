export default function RiderHeader() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-green-500 text-lg font-bold text-white shadow">
            OT
          </div>
          <div>
            <h1 className="text-xl font-bold">On The Way</h1>
            <p className="text-sm text-slate-500">Your ride. Your time.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-xl border px-4 py-2 text-sm font-medium">
            Wallet
          </button>
          <button className="rounded-xl border px-4 py-2 text-sm font-medium">
            Rewards
          </button>
          <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white">
            Profile
          </button>
        </div>
      </div>
    </header>
  );
}