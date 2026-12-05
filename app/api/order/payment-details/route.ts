import { NextRequest, NextResponse } from 'next/server';
import { getOrder } from '@/lib/orderStore';
import { SITE } from '@/src/config/site';
import { parsePaymentDetail } from '@/lib/order';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const ref = searchParams.get('ref');

  if (!ref) {
    return NextResponse.json({ error: 'Order reference required' }, { status: 400 });
  }

  const order = await getOrder(ref);
  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }

  // Determine payment detail text
  // 1. If admin has written specific payment details in order, use that
  // 2. Otherwise provide default configured detail based on order's paymentMethod
  let detailText = order.paymentDetailText || '';
  if (!detailText) {
    const methodKey = order.paymentMethod.toLowerCase();
    if (methodKey.includes('crypto')) {
      detailText = SITE.reply.paymentMethodsDetail.crypto.placeholderDetail.replace('APM-XXXX', order.orderNumber);
    } else if (methodKey.includes('payid')) {
      detailText = SITE.reply.paymentMethodsDetail.payid.placeholderDetail.replace('APM-XXXX', order.orderNumber);
    } else {
      detailText = SITE.reply.paymentMethodsDetail.bank_transfer.placeholderDetail.replace('APM-XXXX', order.orderNumber);
    }
  }

  const fields = parsePaymentDetail(detailText);

  return NextResponse.json({
    orderNumber: order.orderNumber,
    customerName: order.customerName,
    total: order.total,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    createdAt: order.createdAt,
    rawText: detailText,
    fields,
  });
}
