import { NextRequest, NextResponse } from 'next/server';
import { getOrder, markPaymentConfirmed } from '@/lib/orderStore';
import { sendEmail } from '@/lib/mailer';
import { SITE } from '@/src/config/site';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { orderNumber, proofNote, customerNote } = body;

    if (!orderNumber) {
      return NextResponse.json({ error: 'Order reference required' }, { status: 400 });
    }

    const order = await getOrder(orderNumber);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const note = customerNote || proofNote || 'Customer reported payment transfer.';
    const updated = await markPaymentConfirmed(orderNumber, note);

    // Notify shop
    sendEmail({
      to: process.env.ORDER_EMAIL || SITE.contact.ordersEmail,
      subject: `[PAYMENT CONFIRMED] Customer uploaded confirmation for #${orderNumber}`,
      html: `
        <p>Customer <strong>${order.customerName}</strong> has confirmed payment for order <strong>#${orderNumber}</strong> (${order.paymentMethod}).</p>
        <p><strong>Note / Reference:</strong> ${note}</p>
        <p><a href="https://${SITE.domain}/admin/orders/${orderNumber}/">Review order in Admin Portal</a></p>
      `,
    }).catch(err => console.error('[ConfirmPayment] Email alert error:', err));

    return NextResponse.json({
      success: true,
      message: 'Payment confirmation received. Our dispatch team is verifying the transaction.',
      order: updated,
    });
  } catch (e: unknown) {
    console.error('[API /order/confirm-payment] Error:', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
