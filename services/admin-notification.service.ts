import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { sendNotification } from "./firebase-notification.service";

interface AdminNotificationProps {
  title: string;
  body: string;
}

export const notifyAdmins = async ({
  title,
  body,
}: AdminNotificationProps) => {
  await connectDB();

  const admins = await User.find({
    role: "admin",
  });

  for (const admin of admins) {
    await sendNotification({
      userId: admin._id.toString(),
      title,
      body,
    });
  }
};