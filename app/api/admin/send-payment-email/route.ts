import { NextRequest, NextResponse } from 'next/server';
import { checkAdminPasscode } from '@/lib/adminAuth';
import { getOrder, markOrderSent } from '@/lib/orderStore';
import { customerPaymentDetailsEmail } from '@/utils/emailTemplates';
import { sendEmail } from '@/lib/mailer';
import { waAdminPaymentDetailsMessage, waLink } from '@/lib/whatsapp';

export async function POST(request: NextRequest) {
  if (!checkAdminPasscode(request)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { orderNumber, paymentDetailText, customMessage } = body;

    if (!orderNumber || !paymentDetailText) {
      return NextResponse.json(
        { error: 'Order number and payment detail text are required.' },
        { status: 400 }
      );
    }

    const order = await getOrder(orderNumber);
    if (!order) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }

    // Update order status in store
    const updated = await markOrderSent(orderNumber, paymentDetailText);

    // Send customer email
    const emailPayload = customerPaymentDetailsEmail({
      orderNumber,
      customerName: order.customerName,
      total: order.total,
      paymentDetailText,
      customMessage,
    });

    const mailResult = await sendEmail({
      to: order.customerEmail,
      subject: emailPayload.subject,
      html: emailPayload.html,
    });

    // Generate WhatsApp text for admin to copy or send directly
    const waText = waAdminPaymentDetailsMessage({
      orderNumber,
      customerName: order.customerName,
      total: order.total,
      paymentDetailText,
    });

    const customerWaLink = waLink(order.customerPhone, waText);

    return NextResponse.json({
      success: true,
      message: mailResult.sent
        ? 'Payment details email dispatched successfully to customer.'
        : 'Payment details saved to order. Note: SMTP is unconfigured; please send details via WhatsApp.',
      emailSent: mailResult.sent,
      unconfiguredSmtp: mailResult.unconfigured,
      order: updated,
      waText,
      customerWaLink,
    });
  } catch (err: unknown) {
    console.error('[API send-payment-email] Error:', err);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
