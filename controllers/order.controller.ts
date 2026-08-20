import { NextRequest, NextResponse } from "next/server";
import { authenticateUser } from "@/lib/authMiddleware";
import { cancelOrder, createOrder, getUserOrders, getOrders ,updateOrderStatus } from "@/services/order.service";

export const createOrderController = async (req: NextRequest) => {
  try {
    const userId = authenticateUser(req);

    const shippingAddress = await req.json();

    const order = await createOrder(userId, shippingAddress);

    return NextResponse.json(
      {
        success: true,
        message: "Order placed successfully",
        order,
      },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      { status: 400 }
    );
  }
};

export const getUserOrdersController = async (req: NextRequest) => {
  try {
    const userId = authenticateUser(req);
    const orders = await getUserOrders(userId);
    return NextResponse.json(
      {
        success: true,
        orders,
      },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      { status: 400 }
    );
  }
};

export const cancelOrderController = async (
  req: NextRequest,
  orderId: string,
) => {
  try {
    const userId = authenticateUser(req);
    const order = await cancelOrder(userId, orderId);
    return NextResponse.json(
      {
        success: true,
        message: "Order cancelled successfully",
        order,
      },
      { status: 200 },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      { status: 400 },
    );
  }
};



// Controllers Section for Admin Orders Page




export const getOrdersController = async (
  req: NextRequest,
) => {
  try {
    const search =
      req.nextUrl.searchParams.get("search") || "";

    const page =
      Number(req.nextUrl.searchParams.get("page")) || 1;

    const limit =
      Number(req.nextUrl.searchParams.get("limit")) || 10;

    const result = await getOrders(
      search,
      page,
      limit,
    );

    return NextResponse.json(
      {
        success: true,
        ...result,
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


export const updateOrderController = async (
  req: NextRequest,
  id: string,
) => {
  try {
    const { status } = await req.json();

    const updatedOrder = await updateOrderStatus(
      id,
      status,
    );

    return NextResponse.json(
      {
        success: true,
        message: "Order status updated successfully",
        order: updatedOrder,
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