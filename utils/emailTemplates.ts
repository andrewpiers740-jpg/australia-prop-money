import { SITE } from '@/src/config/site';
import { money } from '@/lib/order';

interface EmailShellOptions {
  preheader: string;
  title: string;
  subtitle?: string;
  bodyHtml: string;
}

/**
 * LIGHT email shell conforming to WebForge v11.1 email rules:
 * - White body card
 * - Dark brand header band (SITE.reply.brand.headerDark)
 * - Brand primary accent (SITE.reply.brand.primary)
 * - Near-black readable text (#1e293b)
 * - Fully responsive, works across Gmail, Outlook, Apple Mail, Zoho
 */
export function emailShell({ preheader, title, subtitle, bodyHtml }: EmailShellOptions): string {
  const brand = SITE.reply.brand;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body { margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6; }
    table { border-collapse: collapse; }
    a { color: ${brand.primary}; text-decoration: underline; }
  </style>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #f1f5f9;">
  <div style="display: none; max-height: 0px; overflow: hidden;">${preheader}</div>
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
          <!-- Dark Brand Header Band -->
          <tr>
            <td style="background-color: ${brand.headerDark}; padding: 32px 24px; text-align: center;">
              <h1 style="margin: 0; font-size: 24px; font-weight: 700; color: #ffffff; letter-spacing: -0.02em;">
                ${SITE.name}
              </h1>
              <p style="margin: 6px 0 0 0; font-size: 13px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em;">
                ${SITE.legalName} · ABN ${SITE.abn}
              </p>
            </td>
          </tr>
          <!-- Title Banner -->
          <tr>
            <td style="padding: 28px 28px 12px 28px; border-bottom: 1px solid #f1f5f9;">
              <h2 style="margin: 0; font-size: 20px; font-weight: 600; color: #0f172a;">${title}</h2>
              ${subtitle ? `<p style="margin: 6px 0 0 0; font-size: 14px; color: #64748b;">${subtitle}</p>` : ''}
            </td>
          </tr>
          <!-- Body Content -->
          <tr>
            <td style="padding: 24px 28px; font-size: 15px; color: #334155;">
              ${bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; padding: 20px 28px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center;">
              <p style="margin: 0 0 8px 0; font-weight: 500; color: #475569;">
                ${SITE.reply.headerTagline}
              </p>
              <p style="margin: 0 0 8px 0;">
                ${SITE.contact.location} · WhatsApp: ${SITE.contact.whatsappDisplay} · Phone: ${SITE.contact.phoneDisplay}
              </p>
              <p style="margin: 0; font-size: 11px; color: #94a3b8;">
                Disclaimer: Items sold are strictly for motion picture, TV, theatrical and training productions. Not legal tender.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Customer Order Confirmation Email Template
 * Sent UNCONDITIONALLY upon checkout (both email and WhatsApp orders).
 */
export function customerOrderConfirmationEmail(order: {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  shippingCity: string;
  shippingState: string;
  shippingPostcode: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  paymentMethod: string;
}): { subject: string; html: string } {
  const itemsHtml = order.items
    .map(
      item => `<tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #1e293b;">
          <strong>${item.name}</strong> × ${item.quantity}
        </td>
        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; text-align: right; color: #1e293b; font-weight: 600;">
          ${money(item.price * item.quantity)}
        </td>
      </tr>`
    )
    .join('');

  const bodyHtml = `
    <p>Dear ${order.customerName},</p>
    <p>Thank you for your order with <strong>${SITE.name}</strong>. We have received your order details and our production warehouse has registered order <strong>#${order.orderNumber}</strong>.</p>
    
    <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 18px; margin: 20px 0;">
      <h3 style="margin: 0 0 12px 0; font-size: 15px; color: #0f172a; text-transform: uppercase; letter-spacing: 0.04em;">Order Summary (#${order.orderNumber})</h3>
      <table width="100%" style="font-size: 14px;">
        ${itemsHtml}
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Subtotal:</td>
          <td style="padding: 8px 0; text-align: right; color: #1e293b;">${money(order.subtotal)}</td>
        </tr>
        ${
          order.discount > 0
            ? `<tr>
          <td style="padding: 8px 0; color: #0f766e; font-weight: 500;">Discount:</td>
          <td style="padding: 8px 0; text-align: right; color: #0f766e; font-weight: 600;">-${money(order.discount)}</td>
        </tr>`
            : ''
        }
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Shipping:</td>
          <td style="padding: 8px 0; text-align: right; color: #1e293b;">${order.shippingFee === 0 ? 'FREE' : money(order.shippingFee)}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0 0 0; border-top: 2px solid #e2e8f0; font-weight: 700; font-size: 16px; color: #0f172a;">Total Payable:</td>
          <td style="padding: 12px 0 0 0; border-top: 2px solid #e2e8f0; text-align: right; font-weight: 700; font-size: 18px; color: ${SITE.reply.brand.primary};">${money(order.total)}</td>
        </tr>
      </table>
    </div>

    <div style="margin: 20px 0; padding: 16px; background-color: #f0fdfa; border: 1px solid #ccfbf1; border-radius: 6px;">
      <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #0f766e;">Payment Method: ${order.paymentMethod}</h4>
      <p style="margin: 0; font-size: 13px; color: #134e4a;">
        Your official payment instructions will arrive in a separate email shortly, or you can access your secure payment portal below.
      </p>
    </div>

    <div style="text-align: center; margin: 28px 0;">
      <a href="https://${SITE.domain}/order/payment-details/?ref=${order.orderNumber}" style="display: inline-block; background-color: ${SITE.reply.brand.primary}; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 15px;">
        View Payment Instructions & Pay
      </a>
    </div>

    <p style="font-size: 13px; color: #64748b; margin-top: 24px;">
      <strong>Delivery Address:</strong><br>
      ${order.shippingAddress}, ${order.shippingCity} ${order.shippingState} ${order.shippingPostcode}, Australia
    </p>
  `;

  return {
    subject: `${SITE.name}: Order Confirmation #${order.orderNumber}`,
    html: emailShell({
      preheader: `Thank you for your order #${order.orderNumber}. Review your items and payment details.`,
      title: `Order Received (#${order.orderNumber})`,
      subtitle: `Placed on ${new Date().toLocaleDateString('en-AU', { dateStyle: 'long' })}`,
      bodyHtml,
    }),
  };
}

/**
 * Shop New Order Alert (Admin notification)
 */
export function shopOrderNotificationEmail(order: {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  channel: string;
  total: number;
  paymentMethod: string;
  items: Array<{ name: string; quantity: number }>;
}): { subject: string; html: string } {
  const itemsText = order.items.map(i => `• ${i.quantity}x ${i.name}`).join('<br>');
  const bodyHtml = `
    <p>A new prop currency order has been placed via <strong>${order.channel.toUpperCase()}</strong>:</p>
    <table width="100%" style="font-size: 14px; margin: 16px 0;">
      <tr><td><strong>Order Reference:</strong></td><td>#${order.orderNumber}</td></tr>
      <tr><td><strong>Customer:</strong></td><td>${order.customerName}</td></tr>
      <tr><td><strong>Email:</strong></td><td>${order.customerEmail}</td></tr>
      <tr><td><strong>Phone:</strong></td><td>${order.customerPhone}</td></tr>
      <tr><td><strong>Total Amount:</strong></td><td><strong>${money(order.total)}</strong></td></tr>
      <tr><td><strong>Payment Method:</strong></td><td>${order.paymentMethod}</td></tr>
    </table>
    <div style="background-color: #f8fafc; padding: 14px; border-radius: 6px; margin: 16px 0;">
      <strong>Ordered Items:</strong><br>
      ${itemsText}
    </div>
    <div style="text-align: center; margin: 24px 0;">
      <a href="https://${SITE.domain}/admin/orders/${order.orderNumber}/" style="display: inline-block; background-color: #0f172a; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">
        Open in Admin Portal
      </a>
    </div>
  `;

  return {
    subject: `[NEW ORDER] #${order.orderNumber} - ${order.customerName} (${money(order.total)})`,
    html: emailShell({
      preheader: `New order #${order.orderNumber} from ${order.customerName} for ${money(order.total)}`,
      title: `New Order Received (#${order.orderNumber})`,
      subtitle: `Channel: ${order.channel}`,
      bodyHtml,
    }),
  };
}

/**
 * Customer Payment Details Email Template (Sent from Admin Composer)
 */
export function customerPaymentDetailsEmail(order: {
  orderNumber: string;
  customerName: string;
  total: number;
  paymentDetailText: string;
  customMessage?: string;
}): { subject: string; html: string } {
  const bodyHtml = `
    <p>Dear ${order.customerName},</p>
    <p>Here are the payment details for your prop order <strong>#${order.orderNumber}</strong> with ${SITE.name}.</p>
    
    <div style="background-color: #f0fdfa; border: 1px solid #ccfbf1; border-radius: 6px; padding: 20px; margin: 20px 0;">
      <h3 style="margin: 0 0 12px 0; font-size: 16px; color: #0f766e;">Payment Information:</h3>
      <div style="background-color: #ffffff; padding: 16px; border-radius: 6px; border: 1px solid #e2e8f0; font-family: monospace; font-size: 14px; white-space: pre-wrap; line-height: 1.6; color: #0f172a;">
${order.paymentDetailText}
      </div>
      <p style="margin: 12px 0 0 0; font-size: 14px; font-weight: 600; color: #134e4a;">
        Total Amount: ${money(order.total)}
      </p>
    </div>

    ${order.customMessage ? `<p style="margin: 16px 0; font-style: italic; color: #475569;">"${order.customMessage}"</p>` : ''}

    <div style="text-align: center; margin: 28px 0;">
      <a href="https://${SITE.domain}/order/payment-details/?ref=${order.orderNumber}" style="display: inline-block; background-color: ${SITE.reply.brand.primary}; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 14px;">
        Tap-to-Copy Fields on Portal
      </a>
      &nbsp;
      <a href="https://${SITE.domain}/order/confirm-payment/?ref=${order.orderNumber}" style="display: inline-block; background-color: #0f172a; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 14px;">
        Upload Payment Receipt
      </a>
    </div>

    <p style="font-size: 13px; color: #64748b;">
      Once your payment is sent, please reply to this email or send a confirmation screenshot via WhatsApp (+61 489 989 442). Your order will be immediately packed and dispatched with tracking.
    </p>
  `;

  return {
    subject: `Payment Instructions for Order #${order.orderNumber} - ${SITE.name}`,
    html: emailShell({
      preheader: `Payment details for order #${order.orderNumber}. Total: ${money(order.total)}`,
      title: `Payment Details (#${order.orderNumber})`,
      subtitle: `Total Due: ${money(order.total)}`,
      bodyHtml,
    }),
  };
}

/**
 * Enquiry Reply Email Template (Sent from Admin Composer)
 */
export function customerEnquiryReplyEmail(enquiry: {
  name: string;
  subject: string;
  originalMessage: string;
  replyMessage: string;
}): { subject: string; html: string } {
  const bodyHtml = `
    <p>Dear ${enquiry.name},</p>
    <p>Thank you for contacting ${SITE.name} (PROP SHOP PTY LTD). In response to your enquiry regarding <strong>"${enquiry.subject}"</strong>:</p>
    
    <div style="background-color: #f8fafc; border-left: 4px solid ${SITE.reply.brand.primary}; padding: 16px; margin: 20px 0; font-size: 15px; color: #1e293b; white-space: pre-wrap; line-height: 1.6;">
${enquiry.replyMessage}
    </div>

    <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 14px; margin: 20px 0; font-size: 13px; color: #64748b;">
      <strong>Your original message:</strong><br>
      "${enquiry.originalMessage}"
    </div>

    <p style="font-size: 14px; color: #475569;">
      If you require any further custom props, film department quote invoices, or express delivery arrangements, please feel free to reply directly to this email or contact us on WhatsApp at <strong>+61 489 989 442</strong>.
    </p>
  `;

  return {
    subject: `Re: ${enquiry.subject} - ${SITE.name}`,
    html: emailShell({
      preheader: `Response from ${SITE.name} regarding your enquiry: ${enquiry.subject}`,
      title: `Enquiry Response`,
      subtitle: `PROP SHOP PTY LTD · Geelong North, VIC`,
      bodyHtml,
    }),
  };
}
