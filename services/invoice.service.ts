import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import PDFDocument from "pdfkit";

export const generateInvoice = async (
  userId: string,
  orderId: string,
) => {
  await connectDB();

  const order = await Order.findOne({
    _id: orderId,
    user: userId,
  });

  if (!order) {
    throw new Error("Order not found");
  }

  const doc = new PDFDocument({
    size: "A4",
    margin: 40,
  });

  const buffers: Buffer[] = [];

  doc.on("data", (chunk) => buffers.push(chunk));

  // =========================
  // HEADER
  // =========================

  doc
    .rect(0, 0, 595, 105)
    .fill("#1F2937");

  doc
    .fillColor("#FACC15")
    .font("Helvetica-Bold")
    .fontSize(30)
    .text("BuySphere", 40, 32);

  doc
    .fillColor("white")
    .font("Helvetica-Bold")
    .fontSize(24)
    .text("INVOICE", 420, 38);

  // =========================
  // INFO CARDS
  // =========================

  const cardY = 130;

  // Left Card
doc
  .roundedRect(40, cardY, 245, 145, 10)
  .fillAndStroke("#F9FAFB", "#D1D5DB");

doc
  .fillColor("#111827")
  .font("Helvetica-Bold")
  .fontSize(13)
  .text("Order Summary", 55, cardY + 15);

doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor("#4B5563");

doc.text("Order ID:", 55, cardY + 45);
doc.text(`#${order._id}`, 125, cardY + 45);

doc.text("Date:", 55, cardY + 65);
doc.text(
  order.createdAt.toLocaleDateString(),
  125,
  cardY + 65,
);

doc.text("Status:", 55, cardY + 85);
doc.text(
  order.status.toUpperCase(),
  125,
  cardY + 85,
);

doc.text("Items:", 55, cardY + 105);
doc.text(
  `${order.items.length} Item${order.items.length > 1 ? "s" : ""}`,
  125,
  cardY + 105,
);

doc.text("Payment:", 55, cardY + 125);
doc.text(
  order.paymentStatus.toUpperCase(),
  125,
  cardY + 125,
);

  // Right Card
doc
  .roundedRect(310, cardY, 245, 145, 10)
  .fillAndStroke("#F9FAFB", "#D1D5DB");

doc
  .fillColor("#111827")
  .font("Helvetica-Bold")
  .fontSize(13)
  .text("Customer", 325, cardY + 15);

doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor("#4B5563");

doc.text("Name:", 325, cardY + 45);
doc.text(order.shippingAddress.name, 385, cardY + 45);

doc.text("Email:", 325, cardY + 65);
doc.text(order.shippingAddress.email, 385, cardY + 65, {
  width: 145,
});

doc.text("Phone:", 325, cardY + 85);
doc.text(order.shippingAddress.phone, 385, cardY + 85);

doc.text("Address:", 325, cardY + 105);

doc.text(
  order.shippingAddress.address,
  385,
  cardY + 105,
  {
    width: 145,
  },
);

doc.text(
  `${order.shippingAddress.city}, ${order.shippingAddress.postalCode}`,
  385,
  cardY + 122,
  {
    width: 145,
  },
);

  // =========================
  // TABLE HEADER
  // =========================

  let y = 285;

  doc
    .fillColor("#111827")
    .roundedRect(40, y, 515, 28, 6)
    .fill();

  doc
    .fillColor("white")
    .font("Helvetica-Bold")
    .fontSize(10);

  doc.text("Product", 55, y + 9);
  doc.text("Qty", 335, y + 9);
  doc.text("Price", 395, y + 9);
  doc.text("Total", 480, y + 9);

  y += 28;

  // =========================
  // TABLE ROWS
  // =========================

  order.items.forEach((item: {
      name: string;
      price: number;
      quantity: number;
    },
    index: number,) => {
    const total = item.price * item.quantity;

    if (index % 2 === 0) {
      doc
        .fillColor("#F9FAFB")
        .rect(40, y, 515, 26)
        .fill();
    }

    doc
      .fillColor("#111827")
      .font("Helvetica")
      .fontSize(10);

    doc.text(item.name, 55, y + 8, {
      width: 250,
    });

    doc.text(String(item.quantity), 340, y + 8);

    doc.text(`$${item.price.toFixed(2)}`, 390, y + 8);

    doc.text(`$${total.toFixed(2)}`, 480, y + 8);

    y += 26;
  });

  // =========================
  // PAYMENT CARD
  // =========================

  y += 25;

  doc
    .roundedRect(40, y, 240, 65, 8)
    .fillAndStroke("#FEFCE8", "#FACC15");

  doc
    .fillColor("#92400E")
    .font("Helvetica-Bold")
    .fontSize(12)
    .text("Payment", 55, y + 15);

  doc
    .font("Helvetica")
    .fontSize(10)
    .text(`Status: ${order.paymentStatus}`, 55, y + 38);

  // =========================
  // TOTAL CARD
  // =========================

  doc
    .roundedRect(360, y, 195, 65, 8)
    .fill("#059669");

  doc
    .fillColor("white")
    .font("Helvetica")
    .fontSize(12)
    .text("Grand Total", 380, y + 15);

  doc
    .font("Helvetica-Bold")
    .fontSize(20)
    .text(
      `$${order.totalAmount.toFixed(2)}`,
      380,
      y + 34,
    );

  // =========================
  // FOOTER
  // =========================

  doc
    .moveTo(40, 740)
    .lineTo(555, 740)
    .strokeColor("#D1D5DB")
    .stroke();

  doc
    .fillColor("#6B7280")
    .font("Helvetica")
    .fontSize(10)
    .text(
      "Thank you for choosing BuySphere.",
      40,
      755,
      {
        align: "center",
      },
    );

  return await new Promise<Buffer>((resolve, reject) => {
    doc.on("end", () => resolve(Buffer.concat(buffers)));
    doc.on("error", reject);
    doc.end();
  });
};