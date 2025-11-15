import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { createClient } from "@supabase/supabase-js";
import { products } from "@/data/products";

const supabaseServer = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("id");

  if (!orderId)
    return NextResponse.json({ error: "Order ID missing" }, { status: 400 });

  //Fetch order
  const { data: order, error } = await supabaseServer
    .from("orders")
    .select("*")
    .eq("id", orderId)
    .single();

  if (error || !order)
    return NextResponse.json({ error: "Order not found" }, { status: 404 });

  //Fetch user info from Supabase Auth
  const { data: userData, error: userError } = await supabaseServer.auth.admin.getUserById(order.user_id);

  const user = userData?.user;
  const userEmail = user?.email || "Registered User";
  const userName = user?.user_metadata?.full_name || user?.user_metadata?.name || "Valued Customer";

  //Merge order.items with product details
  const detailedItems = (order.items || []).map((item: any) => {
    const product = products.find((p) => p.id === item.id);
    return {
      ...product,
      quantity: item.quantity || 1,
      total: (product?.price || 0) * (item.quantity || 1),
    };
  });

  //Generate PDF
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const page = pdfDoc.addPage([600, 800]);
  const { width, height } = page.getSize();

  let y = height - 60;

  //Header
  page.drawText("NIMANTRAN HOMESTAY URGAM", {
    x: 50, y, size: 22, font, color: rgb(0.1, 0.5, 0.1),
  });
  y -= 20;
  page.drawText("Village Urgam , Joshimath, Chamoli, Uttarakhand - 246443", {
    x: 50, y, size: 10, font, color: rgb(0.3, 0.3, 0.3),
  });
  y -= 15;
  page.drawText("Phone: +91 8126978639  |  Email: hello@nimantranstay.com", {
    x: 50, y, size: 10, font, color: rgb(0.3, 0.3, 0.3),
  });

  y -= 20;
  page.drawLine({
    start: { x: 50, y },
    end: { x: width - 50, y },
    thickness: 1,
    color: rgb(0.8, 0.8, 0.8),
  });

  //Invoice Info
  y -= 40;
  page.drawText("INVOICE", {
    x: 50, y, size: 18, font, color: rgb(0.2, 0.2, 0.2),
  });

  y -= 25;
  const invoiceDetails = [
    `Invoice ID: ${order.id}`,
    `Payment ID: ${order.payment_id}`,
    `Status: ${order.status}`,
    `Amount Paid: Rs.${order.amount}`,
    `Date: ${new Date(order.created_at).toLocaleString()}`,
  ];
  invoiceDetails.forEach((text, i) =>
    page.drawText(text, { x: 50, y: y - i * 16, size: 11, font })
  );

  //Customer Info
  const userY = y - invoiceDetails.length * 16 - 30;
  page.drawText("Billed To:", { x: 50, y: userY, size: 13, font, color: rgb(0.2, 0.5, 0.2) });
  page.drawText(`${userName}`, { x: 50, y: userY - 15, size: 11, font });
  page.drawText(`${userEmail}`, { x: 50, y: userY - 30, size: 11, font });

  //Table
  y = userY - 70;
  page.drawText("Item", { x: 60, y, size: 12, font, color: rgb(0, 0.4, 0) });
  page.drawText("Qty", { x: 300, y, size: 12, font, color: rgb(0, 0.4, 0) });
  page.drawText("Price", { x: 370, y, size: 12, font, color: rgb(0, 0.4, 0) });
  page.drawText("Total", { x: 460, y, size: 12, font, color: rgb(0, 0.4, 0) });

  y -= 15;
  page.drawLine({ start: { x: 50, y }, end: { x: width - 50, y }, thickness: 0.5, color: rgb(0.8, 0.8, 0.8) });

  y -= 25;
  detailedItems.forEach((item: any) => {
    page.drawText(item.name || "Item", { x: 60, y, size: 11, font });
    page.drawText(String(item.quantity), { x: 305, y, size: 11, font });
    page.drawText(`Rs.${item.price}`, { x: 370, y, size: 11, font });
    page.drawText(`Rs.${item.total}`, { x: 460, y, size: 11, font });
    y -= 20;
  });

  //Totals
  y -= 10;
  page.drawLine({
    start: { x: 50, y },
    end: { x: width - 50, y },
    thickness: 0.5,
    color: rgb(0.8, 0.8, 0.8),
  });
  y -= 30;
  page.drawText("Grand Total:", { x: 370, y, size: 12, font, color: rgb(0.1, 0.5, 0.1) });
  page.drawText(`Rs.${order.amount}`, { x: 460, y, size: 12, font, color: rgb(0.1, 0.5, 0.1) });

  //Footer
  y -= 50;
  page.drawLine({
    start: { x: 50, y },
    end: { x: width - 50, y },
    thickness: 1,
    color: rgb(0.8, 0.8, 0.8),
  });
  y -= 25;
  page.drawText("Thank you for shopping with Nimantran Homestay!", {
    x: 100, y, size: 12, font, color: rgb(0.2, 0.4, 0.2),
  });
  y -= 15;
  page.drawText("For support, contact support@nimantranstay.com", {
    x: 130, y, size: 10, font, color: rgb(0.4, 0.4, 0.4),
  });

  //Return PDF
  const pdfBytes = await pdfDoc.save();
  return new NextResponse(Buffer.from(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="invoice_${order.id}.pdf"`,
    },
  });
}
