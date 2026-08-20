"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";
import { toast } from "sonner";
import Pagination from "@/components/Pagination";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import EditUserModal from "./EditUserModal";
import DeleteUserModal from "./DeleteUserModal";
import Spinner from "@/components/Spinner";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  isVerified: boolean;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleEditClick = (user: User) => {
    setSelectedUser(user);
    setIsEditOpen(true);
  };

  const handleDeleteClick = (user: User) => {
    setSelectedUser(user);
    setIsDeleteOpen(true);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const getUsers = async () => {
    try {
      setLoading(true);

      const response = await axiosInstance.get(
        `/admin/users?search=${debouncedSearch}&page=${page}&limit=8`,
      );

      setUsers(response.data.users);
      setTotalPages(response.data.totalPages);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, [debouncedSearch, page]);

  const capitalize = (value: string) => {
    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-2xl">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold text-gray-900">Manage Users</h1>

          <p className="mt-0 text-lg text-gray-600">
            View and manage registered users.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 outline-none focus:border-amber-500 md:w-80"
        />
      </div>

      {loading ? (
        <Spinner text="Loading Users..." />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b bg-amber-100">
                  <th className="p-4 text-left font-semibold text-gray-900">
                    Name
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Email
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Role
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Verified
                  </th>

                  <th className="p-4 text-center font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b transition hover:bg-amber-50"
                  >
                    <td className="p-4 font-medium text-gray-900">
                      {capitalize(user.name)}
                    </td>

                    <td className="p-4 text-gray-700">{user.email}</td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          user.role === "admin"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {capitalize(user.role)}
                      </span>
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          user.isVerified
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {user.isVerified ? "Verified" : "Not Verified"}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => handleEditClick(user)}
                          className="flex h-9 w-9 items-center justify-center cursor-pointer rounded-full bg-white text-gray-700 transition hover:bg-amber-600 hover:text-white"
                        >
                          <MdEdit />
                        </button>

                        <button
                          onClick={() => handleDeleteClick(user)}
                          className="flex h-9 w-9 items-center justify-center cursor-pointer rounded-full bg-white text-gray-700 transition hover:bg-red-600 hover:text-white"
                        >
                          <RiDeleteBin6Line />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            setPage={setPage}
          />
        </>
      )}
      <EditUserModal
        isOpen={isEditOpen}
        user={selectedUser}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedUser(null);
        }}
        onSuccess={getUsers}
      />
      <DeleteUserModal
        isOpen={isDeleteOpen}
        user={selectedUser}
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedUser(null);
        }}
        onSuccess={getUsers}
      />
    </div>
  );
}
