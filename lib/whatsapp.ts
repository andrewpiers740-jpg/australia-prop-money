import { SITE } from '@/src/config/site';
import { money } from '@/lib/order';

/**
 * Encodes text for WhatsApp wa.me URLs.
 */
export function waLink(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

/**
 * Customer-originated messages:
 * MANDATORY RULE: Must open with literal greeting "Hi {SITE.name}," — NOT bold.
 */
export function waCustomerOrderLink(order: {
  orderNumber: string;
  customerName: string;
  total: number;
  paymentMethod: string;
  items: Array<{ name: string; quantity: number }>;
}): string {
  const itemsText = order.items.map(i => `• ${i.quantity}x ${i.name}`).join('\n');
  const message = [
    `Hi ${SITE.name},`,
    ``,
    `I would like to place an order for the following prop currency:`,
    itemsText,
    ``,
    `Order Reference: ${order.orderNumber}`,
    `Total Amount: ${money(order.total)}`,
    `Payment Method: ${order.paymentMethod}`,
    `Name: ${order.customerName}`,
    ``,
    `Please send me the payment details to finalize my order. Thank you!`,
  ].join('\n');

  return waLink(SITE.contact.whatsapp, message);
}

export function waCustomerPaymentConfirmationLink(order: {
  orderNumber: string;
  customerName: string;
  total: number;
}): string {
  const message = [
    `Hi ${SITE.name},`,
    ``,
    `I have transferred the payment for my prop order:`,
    `Order Reference: ${order.orderNumber}`,
    `Amount: ${money(order.total)}`,
    `Customer: ${order.customerName}`,
    ``,
    `I am attaching my payment receipt / screenshot below. Please confirm and queue for dispatch.`,
  ].join('\n');

  return waLink(SITE.contact.whatsapp, message);
}

export function waCustomerGeneralChatLink(): string {
  const message = `Hi ${SITE.name}, I have an enquiry regarding your RBA compliant prop banknotes.`;
  return waLink(SITE.contact.whatsapp, message);
}

/**
 * Admin-originated messages:
 * MANDATORY RULE: Starts with bold "*{SITE.name}*" header.
 */
export function waAdminPaymentDetailsMessage(order: {
  orderNumber: string;
  customerName: string;
  total: number;
  paymentDetailText: string;
}): string {
  return [
    `*${SITE.name}*`,
    `Order Confirmation: ${order.orderNumber}`,
    ``,
    `Hi ${order.customerName}, thank you for your order!`,
    `Total payable: ${money(order.total)}`,
    ``,
    `Here are your payment details:`,
    order.paymentDetailText,
    ``,
    `You can also view and copy these details securely on your personal payment page:`,
    `https://${SITE.domain}/order/payment-details/?ref=${order.orderNumber}`,
    ``,
    `Once transferred, please reply with a screenshot here or upload it at:`,
    `https://${SITE.domain}/order/confirm-payment/?ref=${order.orderNumber}`,
    ``,
    `We will dispatch your order via Express Post immediately upon payment clearance.`,
  ].join('\n');
}

export function waAdminEnquiryReplyMessage(enquiry: {
  name: string;
  message: string;
}, replyText: string): string {
  return [
    `*${SITE.name}*`,
    ``,
    `Hi ${enquiry.name}, thank you for reaching out to PROP SHOP PTY LTD.`,
    ``,
    replyText,
    ``,
    `Feel free to reply directly to this chat if you have any further questions.`,
  ].join('\n');
}
