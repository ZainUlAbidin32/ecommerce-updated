import { getMessaging } from "firebase-admin/messaging";
import "@/lib/firebase-admin";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Notification from "@/models/Notification";

interface SendNotificationProps {
  userId: string;
  title: string;
  body: string;
}

export const sendNotification = async ({
  userId,
  title,
  body,
}: SendNotificationProps) => {
  await connectDB();
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  await Notification.create({
    user: userId,
    title,
    body,
  });

  if (user.fcmTokens.length === 0) {
    return;
  }

  for (const token of user.fcmTokens) {
    try {
      await getMessaging().send({
        token,
        notification: {
          title,
          body,
        },
      });
    } catch (error: any) {
      console.error("Failed to send notification:", error);

      if (
        error.code === "messaging/registration-token-not-registered" ||
        error.code === "messaging/invalid-registration-token"
      ) {
        user.fcmTokens = user.fcmTokens.filter(
          (fcmToken: string) => fcmToken !== token,
        );

        await user.save();
      }
    }
  }
};
