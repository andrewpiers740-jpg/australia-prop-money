import { NextRequest, NextResponse } from 'next/server';
import { checkAdminPasscode } from '@/lib/adminAuth';
import { listEnquiries } from '@/lib/enquiryStore';

export async function GET(request: NextRequest) {
  if (!checkAdminPasscode(request)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const enquiries = await listEnquiries();
  return NextResponse.json({ enquiries, count: enquiries.length });
}
