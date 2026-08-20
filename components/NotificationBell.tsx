"use client";

import { useEffect, useRef, useState } from "react";
import { FiBell, FiTrash2 } from "react-icons/fi";
import axiosInstance from "@/lib/axios";

interface NotificationBellProps {
  className?: string;
  onOpen?: () => void;
}

interface Notification {
  _id: string;
  title: string;
  body: string;
  createdAt: string;
  isRead: boolean;
}

export default function NotificationBell({
  className = "",
  onOpen,
}: NotificationBellProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const fetchNotifications = async () => {
    try {
      const response = await axiosInstance.get("/notifications");
      setNotifications(response.data.notifications);
    } catch (error) {
      console.error(error);
    }
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  const handleOpen = async () => {
    onOpen?.();
    setOpen(true);

    try {
      setLoading(true);
      await fetchNotifications();
    } finally {
      setLoading(false);
    }
  };

  const handleClose = async () => {
    setOpen(false);

    try {
      await axiosInstance.put("/notifications/read");

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          isRead: true,
        })),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (notificationId: string) => {
    try {
      await axiosInstance.delete(`/notifications/${notificationId}`);

      setNotifications((previous) =>
        previous.filter((notification) => notification._id !== notificationId),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleClearNotifications = async () => {
    try {
      await axiosInstance.delete("/notifications/clear");

      setNotifications([]);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        handleClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={notificationRef} className="relative">
      <button
        onClick={() => {
          if (open) {
            handleClose();
          } else {
            handleOpen();
          }
        }}
        className={`relative flex h-6 w-6 items-center justify-center cursor-pointer transition hover:text-yellow-500 ${className}`}
      >
        <FiBell className="text-xl" />

        {unreadCount > 0 && (
          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed left-4 right-4 top-30 z-50 overflow-hidden rounded-2xl border border-sky-100 bg-sky-50 shadow-2xl md:absolute md:left-auto md:right-0 md:top-auto md:mt-3 md:w-80">
          <div className="flex items-center justify-between border-b border-sky-100 bg-sky-100 p-4">
            <h2 className="font-semibold text-slate-900">Notifications</h2>

            {notifications.length > 0 && (
              <button
                onClick={handleClearNotifications}
                className="cursor-pointer text-sm font-medium text-red-500 transition hover:text-red-600"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {loading ? (
              <div className="p-4 text-center text-slate-500">Loading...</div>
            ) : notifications.length === 0 ? (
              <div className="p-4 text-center text-slate-500">
                No notifications
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`border-b border-sky-100 p-4 transition ${
                    !notification.isRead
                      ? "bg-yellow-100 hover:bg-yellow-200"
                      : "bg-sky-50 hover:bg-sky-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {notification.title}
                      </h3>

                      <p className="mt-1 text-sm text-gray-600">
                        {notification.body}
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <button
                      onClick={() => handleDelete(notification._id)}
                      className="cursor-pointer rounded-lg p-2 text-red-500 transition hover:bg-red-100 hover:text-red-600"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
