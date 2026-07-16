'use client';

import { useState } from 'react';

const initialUsers = [
  {
    id: 'U001',
    name: 'Ava James',
    email: 'ava@example.com',
    status: 'active',
  },
  {
    id: 'U002',
    name: 'Mia Brown',
    email: 'mia@example.com',
    status: 'blocked',
  },
  {
    id: 'U003',
    name: 'Liam Scott',
    email: 'liam@example.com',
    status: 'active',
  },
];

export default function UsersPage() {
  const [users, setUsers] = useState(initialUsers);

  function toggleStatus(id: string) {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === 'active' ? 'blocked' : 'active',
            }
          : user
      )
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Users</h1>

      <div className="rounded-2xl border bg-white p-5 shadow-sm overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-sm text-gray-500">
              <th className="p-3">User ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b text-sm">
                <td className="p-3">{user.id}</td>
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      user.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                <td className="p-3 flex gap-2">
                  <button className="border px-3 py-1 rounded text-xs">
                    View
                  </button>

                  <button
                    onClick={() => toggleStatus(user.id)}
                    className="border px-3 py-1 rounded text-xs"
                  >
                    {user.status === 'active' ? 'Block' : 'Unblock'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            No users found
          </p>
        )}
      </div>
    </div>
  );
}