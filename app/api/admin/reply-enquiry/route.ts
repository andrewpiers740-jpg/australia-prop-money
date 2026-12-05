import { NextRequest, NextResponse } from 'next/server';
import { checkAdminPasscode } from '@/lib/adminAuth';
import { getEnquiry, markEnquiryReplied } from '@/lib/enquiryStore';
import { customerEnquiryReplyEmail } from '@/utils/emailTemplates';
import { sendEmail } from '@/lib/mailer';
import { waAdminEnquiryReplyMessage, waLink } from '@/lib/whatsapp';

export async function POST(request: NextRequest) {
  if (!checkAdminPasscode(request)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { enquiryId, replyText } = body;

    if (!enquiryId || !replyText) {
      return NextResponse.json(
        { error: 'Enquiry ID and reply text are required.' },
        { status: 400 }
      );
    }

    const enquiry = await getEnquiry(enquiryId);
    if (!enquiry) {
      return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 });
    }

    const updated = await markEnquiryReplied(enquiryId, replyText);

    const emailPayload = customerEnquiryReplyEmail({
      name: enquiry.name,
      subject: enquiry.subject,
      originalMessage: enquiry.message,
      replyMessage: replyText,
    });

    const mailResult = await sendEmail({
      to: enquiry.email,
      subject: emailPayload.subject,
      html: emailPayload.html,
    });

    const waText = waAdminEnquiryReplyMessage(
      { name: enquiry.name, message: enquiry.message },
      replyText
    );
    const customerWaLink = enquiry.phone ? waLink(enquiry.phone, waText) : null;

    return NextResponse.json({
      success: true,
      message: mailResult.sent
        ? 'Reply dispatched to customer email.'
        : 'Reply recorded in portal.',
      emailSent: mailResult.sent,
      enquiry: updated,
      waText,
      customerWaLink,
    });
  } catch (err: unknown) {
    console.error('[API reply-enquiry] Error:', err);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
