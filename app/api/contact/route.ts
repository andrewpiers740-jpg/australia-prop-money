import { NextRequest, NextResponse } from 'next/server';
import { SITE } from '@/src/config/site';
import { saveOrder, Order } from '@/lib/orderStore';
import { saveEnquiry, Enquiry } from '@/lib/enquiryStore';
import { sendEmail } from '@/lib/mailer';
import {
  customerOrderConfirmationEmail,
  shopOrderNotificationEmail,
} from '@/utils/emailTemplates';
import { waCustomerOrderLink } from '@/lib/whatsapp';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const formName = body.formName || 'order';

    // 1. ORDER SUBMISSION (Channel: 'online' or 'whatsapp')
    if (formName === 'order') {
      const {
        customerName,
        customerEmail,
        customerPhone,
        companyName,
        shippingAddress,
        shippingCity,
        shippingState,
        shippingPostcode,
        items,
        subtotal,
        discount,
        discountCode,
        shippingFee,
        shippingMethod,
        total,
        paymentMethod,
        channel = 'online',
        notes,
      } = body;

      if (!customerName || !customerEmail || !customerPhone || !shippingAddress || !items || items.length === 0) {
        return NextResponse.json(
          { error: 'Missing required order fields: name, email, phone, shipping address and items are required.' },
          { status: 400 }
        );
      }

      // Check minimum order rule ($200)
      if (subtotal < SITE.rules.minOrder) {
        return NextResponse.json(
          { error: `Minimum order amount is $${SITE.rules.minOrder}. Your current subtotal is $${subtotal}.` },
          { status: 400 }
        );
      }

      // Generate unique order number (e.g. APM-1051)
      const orderNumber = `${SITE.reply.orderPrefix}${Math.floor(1000 + Math.random() * 9000)}`;

      const newOrder: Order = {
        id: orderNumber,
        orderNumber,
        createdAt: new Date().toISOString(),
        customerName,
        customerEmail,
        customerPhone,
        companyName: companyName || '',
        shippingAddress,
        shippingCity: shippingCity || '',
        shippingState: shippingState || 'VIC',
        shippingPostcode: shippingPostcode || '',
        items,
        subtotal: Number(subtotal),
        discount: Number(discount || 0),
        discountCode: discountCode || '',
        shippingFee: Number(shippingFee || 0),
        shippingMethod: shippingMethod || 'Standard AusPost Tracked',
        total: Number(total),
        paymentMethod: paymentMethod || 'Bank Transfer',
        paymentStatus: 'pending_payment',
        channel: channel === 'whatsapp' ? 'whatsapp' : 'online',
        notes: notes || '',
      };

      // 1. Save to OrderStore (Redis or memory fallback)
      await saveOrder(newOrder);

      // 2. UNCONDITIONAL: Send customer confirmation email on EVERY checkout (including WhatsApp)
      const customerEmailPayload = customerOrderConfirmationEmail({
        orderNumber,
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        shippingCity: shippingCity || '',
        shippingState: shippingState || '',
        shippingPostcode: shippingPostcode || '',
        items,
        subtotal: newOrder.subtotal,
        discount: newOrder.discount,
        shippingFee: newOrder.shippingFee,
        total: newOrder.total,
        paymentMethod: newOrder.paymentMethod,
      });

      sendEmail({
        to: customerEmail,
        subject: customerEmailPayload.subject,
        html: customerEmailPayload.html,
      }).catch(err => console.error('[Order] Customer email error:', err));

      // 3. Send shop notification email
      const shopEmailPayload = shopOrderNotificationEmail({
        orderNumber,
        customerName,
        customerEmail,
        customerPhone,
        channel: newOrder.channel,
        total: newOrder.total,
        paymentMethod: newOrder.paymentMethod,
        items,
      });

      sendEmail({
        to: process.env.ORDER_EMAIL || SITE.contact.ordersEmail,
        subject: shopEmailPayload.subject,
        html: shopEmailPayload.html,
      }).catch(err => console.error('[Order] Shop notification email error:', err));

      // Generate WhatsApp order message link if customer selected WhatsApp channel
      const waLink = waCustomerOrderLink({
        orderNumber,
        customerName,
        total: newOrder.total,
        paymentMethod: newOrder.paymentMethod,
        items,
      });

      return NextResponse.json({
        success: true,
        orderNumber,
        order: newOrder,
        waLink,
        message: 'Order created successfully. Confirmation email dispatched.',
      });
    }

    // 2. CONTACT OR WHOLESALE SUBMISSION
    if (formName === 'contact' || formName === 'wholesale') {
      const { name, email, phone, company, subject, message } = body;

      if (!name || !email || !message) {
        return NextResponse.json(
          { error: 'Name, email, and message are required.' },
          { status: 400 }
        );
      }

      const enquiryId = `ENQ-${Math.floor(200 + Math.random() * 800)}`;
      const newEnquiry: Enquiry = {
        id: enquiryId,
        createdAt: new Date().toISOString(),
        type: formName === 'wholesale' ? 'wholesale' : 'contact',
        name,
        email,
        phone: phone || '',
        company: company || '',
        subject: subject || (formName === 'wholesale' ? 'Film/TV Wholesale Studio Quote' : 'General Prop Enquiry'),
        message,
        status: 'new',
      };

      await saveEnquiry(newEnquiry);

      // Send alert email to shop
      const destEmail =
        formName === 'wholesale'
          ? process.env.WHOLESALE_EMAIL || SITE.contact.wholesaleEmail
          : process.env.CONTACT_EMAIL || SITE.contact.email;

      sendEmail({
        to: destEmail,
        subject: `[${formName.toUpperCase()}] New enquiry from ${name} (${enquiryId})`,
        html: `<p><strong>Type:</strong> ${formName}</p>
               <p><strong>Name:</strong> ${name}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
               <p><strong>Company:</strong> ${company || 'N/A'}</p>
               <p><strong>Subject:</strong> ${newEnquiry.subject}</p>
               <p><strong>Message:</strong></p>
               <div style="background:#f1f5f9;padding:12px;border-radius:6px;white-space:pre-wrap;">${message}</div>`,
      }).catch(err => console.error('[Enquiry] Alert email error:', err));

      return NextResponse.json({
        success: true,
        enquiryId,
        message: 'Thank you. Your message has been received by our prop department.',
      });
    }

    return NextResponse.json({ error: 'Unknown form type' }, { status: 400 });
  } catch (error: unknown) {
    console.error('[API /contact] Error processing submission:', error);
    return NextResponse.json(
      { error: 'Internal server error processing request.' },
      { status: 500 }
    );
  }
}
