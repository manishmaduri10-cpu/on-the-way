import { StatCard } from '../components/StatCard';
import { SimpleTable } from '../components/SimpleTable';
import { aiAlerts, aiRecommendations, complaints, drivers, payments, rides, users } from '../../lib/admin-data';



export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-slate-500">Master control center for OnTheWay.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Total Users" value={users.length} subtitle="All registered riders" />
        <StatCard title="Total Drivers" value={drivers.length} subtitle="Pending + approved + suspended" />
        <StatCard
          title="Active Rides"
          value={rides.filter((ride) => ride.rideStatus === 'ongoing').length}
          subtitle="Currently in progress"
        />
        <StatCard
          title="Pending Driver Approvals"
          value={drivers.filter((driver) => driver.approvalStatus === 'pending').length}
        />
        <StatCard
          title="Open Complaints"
          value={complaints.filter((complaint) => complaint.status !== 'resolved').length}
        />
        <StatCard
          title="Payments Pending / Disputed"
          value={payments.filter((payment) => payment.status !== 'payment_confirmed').length}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5 shadow-sm xl:col-span-2">
          <h2 className="text-lg font-semibold">Recent Rides</h2>
          <div className="mt-4">
            <SimpleTable
              headers={['Ride ID', 'Rider', 'Driver', 'Fare', 'Ride Status', 'Payment']}
              rows={rides.map((ride) => [
                ride.id,
                ride.riderName,
                ride.driverName,
                `$${ride.fare}`,
                ride.rideStatus,
                ride.paymentStatus,
              ])}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Quick Alerts</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {aiAlerts.map((alert) => (
                <li key={alert} className="rounded-xl bg-slate-50 p-3">
                  {alert}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Top AI Recommendation</h2>
            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="font-semibold">{aiRecommendations[0].title}</p>
              <p className="mt-2 text-sm text-slate-600">{aiRecommendations[0].issue}</p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Suggestion:</span> {aiRecommendations[0].suggestion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
