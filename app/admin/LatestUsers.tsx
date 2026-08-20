import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

interface User {
  _id: string;
  name: string;
  email: string;
  createdAt?: string;
}

interface Props {
  users: User[];
}

export default function LatestUsers({ users }: Props) {
  return (
    <div className="mt-12 rounded-3xl bg-white p-8 shadow-lg">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Latest Users</h2>

        <Link
          href="/admin/users"
          className="flex w-fit items-center gap-2 font-semibold text-amber-600 hover:text-amber-700"
        >
          View All
          <FiArrowRight />
        </Link>
      </div>

      {users.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between gap-3 rounded-2xl bg-gray-50 px-5 py-4 transition hover:bg-amber-50"
            >
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-gray-900 sm:text-base">
                  {user.name}
                </h3>

                <p className="truncate text-xs text-gray-500 sm:text-sm">
                  {user.email}
                </p>
              </div>

              <p className="shrink-0 text-xs text-gray-600 sm:text-sm">
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
