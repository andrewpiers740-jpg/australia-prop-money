import { SITE } from '@/src/config/site';

export interface ParsedPaymentField {
  key: string;
  label: string;
  value: string;
  copyable: boolean;
}

export function money(amount: number): string {
  return new Intl.NumberFormat(SITE.currency.locale || 'en-AU', {
    style: 'currency',
    currency: SITE.currency.code,
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Parses any unstructured payment text (bank account, PayID, crypto addresses)
 * into structured, individually-copyable fields with labels.
 */
export function parsePaymentDetail(rawText: string): ParsedPaymentField[] {
  if (!rawText || !rawText.trim()) return [];

  const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const fields: ParsedPaymentField[] = [];

  for (const line of lines) {
    // Check key: value pattern
    const colonIdx = line.indexOf(':');
    if (colonIdx > 0) {
      const rawKey = line.substring(0, colonIdx).trim();
      const rawVal = line.substring(colonIdx + 1).trim();

      if (rawVal) {
        fields.push({
          key: rawKey.toLowerCase().replace(/[^a-z0-9]/g, '_'),
          label: rawKey,
          value: rawVal,
          copyable: true,
        });
        continue;
      }
    }

    // Pattern matching for specific formats if no colon
    // BSB pattern: 3 digits, hyphen/space, 3 digits
    const bsbMatch = line.match(/\b\d{3}[-\s]?\d{3}\b/);
    if (line.toLowerCase().includes('bsb') && bsbMatch) {
      fields.push({
        key: 'bsb',
        label: 'BSB',
        value: bsbMatch[0],
        copyable: true,
      });
      continue;
    }

    // Crypto address (USDT TRC20 starts with T, ETH starts with 0x, BTC starts with 1, 3 or bc1)
    if (/^T[a-zA-Z0-9]{33}$/.test(line)) {
      fields.push({
        key: 'usdt_trc20',
        label: 'USDT (TRC20) Address',
        value: line,
        copyable: true,
      });
      continue;
    }
    if (/^0x[a-fA-F0-9]{40}$/.test(line)) {
      fields.push({
        key: 'eth_erc20',
        label: 'ETH / USDT (ERC20) Address',
        value: line,
        copyable: true,
      });
      continue;
    }
    if (/^(1|3|bc1)[a-zA-HJ-NP-Z0-9]{25,59}$/.test(line)) {
      fields.push({
        key: 'btc_address',
        label: 'Bitcoin (BTC) Address',
        value: line,
        copyable: true,
      });
      continue;
    }

    // If it's a general informative line
    fields.push({
      key: `field_${fields.length + 1}`,
      label: 'Detail',
      value: line,
      copyable: line.length > 5 && !line.includes(' '),
    });
  }

  return fields;
}

export function paymentTermsLines(orderNumber: string, amount: number, paymentMethod: string): string[] {
  return [
    `Order Reference: ${orderNumber}`,
    `Total Payable: ${money(amount)}`,
    `Payment Method: ${paymentMethod}`,
    `Dispatch: Same-day or next business day once payment is confirmed.`,
    `Tracking: Australia Post Express / StarTrack tracking provided immediately on dispatch.`,
    `Support WhatsApp: +61 489 989 442`,
  ];
}
