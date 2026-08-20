import { NextRequest, NextResponse } from "next/server";
import { createContactMessage } from "@/services/contact.service";

export const createContactController = async (req: NextRequest) => {
  try {
    const { name, email, phone, message } = await req.json();

    const contact = await createContactMessage({
      name,
      email,
      phone,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully.",
        data: contact,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create contact error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while sending your message.",
      },
      { status: 500 },
    );
  }
};