import { NextRequest, NextResponse } from 'next/server';
import { checkAdminPasscode } from '@/lib/adminAuth';
import { listOrders } from '@/lib/orderStore';

export async function GET(request: NextRequest) {
  if (!checkAdminPasscode(request)) {
    return NextResponse.json({ error: 'Unauthorized. Invalid or missing passcode.' }, { status: 401 });
  }

  const orders = await listOrders();
  return NextResponse.json({ orders, count: orders.length });
}
