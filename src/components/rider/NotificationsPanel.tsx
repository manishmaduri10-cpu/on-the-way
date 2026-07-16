import { NotificationItem } from "@/types/rider";

export default function NotificationsPanel({
  notifications,
}: {
  notifications: NotificationItem[];
}) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow">
      <h3 className="text-xl font-bold">Notifications</h3>

      <div className="mt-4 space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className="bg-gray-100 p-3 rounded-xl">
            <p className="font-semibold">{n.title}</p>
            <p className="text-sm text-gray-600">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}