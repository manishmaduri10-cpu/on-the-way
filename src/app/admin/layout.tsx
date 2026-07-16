import type { ReactNode } from 'react';
import Link from 'next/link';

const navItems = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/users', label: 'Users' },
  { href: '/admin/drivers', label: 'Drivers' },
  { href: '/admin/rides', label: 'Rides' },
  { href: '/admin/payments', label: 'Payments' },
  { href: '/admin/complaints', label: 'Complaints' },
  { href: '/admin/ai-copilot', label: 'AI Copilot' },
  { href: '/admin/settings', label: 'Settings' },
  { href: '/admin/logs', label: 'Activity Logs' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="w-64 border-r bg-white p-4">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">OnTheWay</h1>
            <p className="text-sm text-slate-500">Admin Panel</p>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1">
          <header className="flex items-center justify-between border-b bg-white px-6 py-4">
            <div>
              <h2 className="text-lg font-semibold">Master Control</h2>
              <p className="text-sm text-slate-500">Observe, control, improve</p>
            </div>

            <div className="flex items-center gap-3">
              <button className="rounded-lg border px-3 py-2 text-sm">Notifications</button>
              <button className="rounded-lg border px-3 py-2 text-sm">Admin</button>
            </div>
          </header>

          <section className="p-6">{children}</section>
        </main>
      </div>
    </div>
  );
}
