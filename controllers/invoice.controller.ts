import { authenticateUser } from "@/lib/authMiddleware";
import { generateInvoice } from "@/services/invoice.service";
import { NextRequest } from "next/server";

export const generateInvoiceController = async (
  req: NextRequest,
  orderId: string,
) => {
  try {
    const userId = authenticateUser(req);
    const pdfBuffer = await generateInvoice(userId, orderId);

    return new Response(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="BuySphere-Invoice-${orderId}.pdf"`,
      },
    });
  } catch (err: any) {
    console.error("Invoice Generation Error:", err);

    return Response.json(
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
