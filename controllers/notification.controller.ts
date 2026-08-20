import { NextRequest, NextResponse } from "next/server";
import { authenticateUser } from "@/lib/authMiddleware";
import { clearNotifications, deleteNotification, getNotifications, markNotificationsAsRead, registerNotificationToken } from "@/services/notification.service";
export const registerNotificationTokenController = async (
  req: NextRequest
) => {
  try {
    const userId = authenticateUser(req);

    const { token } = await req.json();

    if (!token) {
      throw new Error("FCM token is required");
    }

    const user = await registerNotificationToken(
      userId,
      token
    );

    return NextResponse.json(
      {
        success: true,
        message: "Notification token registered",
        user,
      },
      {
        status: 200,
      }
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 400,
      }
    );
  }
};

export const markNotificationsAsReadController = async (
  req: NextRequest,
) => {
  try {
    const userId = authenticateUser(req);

    await markNotificationsAsRead(userId);

    return NextResponse.json(
      {
        success: true,
        message: "Notifications marked as read",
      },
      {
        status: 200,
      },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 400,
      },
    );
  }
};


export const getNotificationsController = async (
  req: NextRequest
) => {
  try {
    const userId = authenticateUser(req);
    const notifications = await getNotifications(userId);

    return NextResponse.json(
      {
        success: true,
        notifications,
      },
      {
        status: 200,
      }
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 400,
      }
    );
  }
};


export const deleteNotificationController = async (
  req: NextRequest,
  notificationId: string,
) => {
  try {
    const userId = authenticateUser(req);

    const notification = await deleteNotification(
      userId,
      notificationId,
    );

    return NextResponse.json(
      {
        success: true,
        message: "Notification deleted successfully",
        notification,
      },
      {
        status: 200,
      },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 400,
      },
    );
  }
};

export const clearNotificationsController = async (
  req: NextRequest,
) => {
  try {
    const userId = authenticateUser(req);

    await clearNotifications(userId);

    return NextResponse.json(
      {
        success: true,
        message: "Notifications cleared successfully",
      },
      {
        status: 200,
      },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 400,
      },
    );
  }
};