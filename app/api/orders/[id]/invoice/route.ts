import { NextRequest } from "next/server";
import { generateInvoiceController } from "@/controllers/invoice.controller";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  return generateInvoiceController(req, id);
}