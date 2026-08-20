import { connectDB } from "@/lib/db";
import Notification from "@/models/Notification";
import User from "@/models/User";

export const registerNotificationToken = async (
  userId: string,
  token: string
) => {
  await connectDB();

  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (!user.fcmTokens.includes(token)) {
    user.fcmTokens.push(token);
    await user.save();
  }

  return user;
};

export const markNotificationsAsRead = async (
  userId: string,
) => {
  await connectDB();

  await Notification.updateMany(
    {
      user: userId,
      isRead: false,
    },
    {
      isRead: true,
    },
  );
};


export const getNotifications = async (
  userId: string,
) => {
  await connectDB();

  const notifications = await Notification.find({
    user: userId,
  }).sort({
    createdAt: -1,
  });

  return notifications;
};


export const deleteNotification = async (
  userId: string,
  notificationId: string,
) => {
  await connectDB();

  const notification = await Notification.findOneAndDelete({
    _id: notificationId,
    user: userId,
  });

  if (!notification) {
    throw new Error("Notification not found");
  }

  return notification;
};

export const clearNotifications = async (
  userId: string,
) => {
  await connectDB();

  await Notification.deleteMany({
    user: userId,
  });

  return;
};