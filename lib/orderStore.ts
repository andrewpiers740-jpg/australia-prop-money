import { getRedisClient } from '@/lib/redis';

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  companyName?: string;
  shippingAddress: string;
  shippingCity: string;
  shippingState: string;
  shippingPostcode: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  discountCode?: string;
  shippingFee: number;
  shippingMethod: string;
  total: number;
  paymentMethod: string;
  paymentStatus: 'pending_payment' | 'payment_details_sent' | 'payment_confirmed' | 'dispatched' | 'completed' | 'cancelled';
  channel: 'online' | 'whatsapp';
  notes?: string;
  paymentDetailsSentAt?: string;
  paymentDetailText?: string;
  paymentConfirmedAt?: string;
  proofNote?: string;
}

// In-memory fallback store
const inMemoryOrders = new Map<string, Order>();

// Seed initial demo orders so the Admin Reply Portal is full of life on first open
const demoOrders: Order[] = [
  {
    id: 'APM-1048',
    orderNumber: 'APM-1048',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    customerName: 'Marcus Vance',
    customerEmail: 'm.vance@southbankproductions.com.au',
    customerPhone: '0412 345 678',
    companyName: 'Southbank Feature Films',
    shippingAddress: '42 Sturt Street',
    shippingCity: 'Southbank',
    shippingState: 'VIC',
    shippingPostcode: '3006',
    items: [
      {
        id: 'apm-100-stack',
        name: 'Next-Gen $100 Prop Note Stack ($10,000 Bundle)',
        quantity: 2,
        price: 220,
      },
      {
        id: 'apm-heist-briefcase',
        name: 'The Heist Briefcase Bundle ($100,000 Visual Fillers)',
        quantity: 1,
        price: 890,
      },
    ],
    subtotal: 1330,
    discount: 133,
    discountCode: 'CRYPTO10',
    shippingFee: 0,
    shippingMethod: 'Express StarTrack Courier (Free over $1000)',
    total: 1197,
    paymentMethod: 'Cryptocurrency (USDT/BTC)',
    paymentStatus: 'pending_payment',
    channel: 'online',
    notes: 'Urgent for Monday filming on Docklands soundstage.',
  },
  {
    id: 'APM-1047',
    orderNumber: 'APM-1047',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    customerName: 'Chloe Sutherland',
    customerEmail: 'chloe.props@sydneytheatre.org.au',
    customerPhone: '0498 765 432',
    companyName: 'Sydney Repertory Theatre',
    shippingAddress: '15 Hickson Road',
    shippingCity: 'Walsh Bay',
    shippingState: 'NSW',
    shippingPostcode: '2000',
    items: [
      {
        id: 'apm-50-stack',
        name: 'Next-Gen $50 Film Prop Stack ($5,000 Bundle)',
        quantity: 1,
        price: 210,
      },
    ],
    subtotal: 210,
    discount: 10.5,
    discountCode: 'Newbie',
    shippingFee: 15,
    shippingMethod: 'Standard AusPost Tracked',
    total: 214.5,
    paymentMethod: 'PayID',
    paymentStatus: 'payment_confirmed',
    channel: 'whatsapp',
    paymentConfirmedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    notes: 'Transferred via mobile PayID. Receipt verified.',
  },
];

for (const order of demoOrders) {
  inMemoryOrders.set(order.id, order);
}

const REDIS_ORDERS_HASH = 'apm_orders_hash';

export async function saveOrder(order: Order): Promise<Order> {
  const redis = getRedisClient();
  inMemoryOrders.set(order.id, order);

  if (redis) {
    try {
      await redis.hset(REDIS_ORDERS_HASH, {
        [order.id]: JSON.stringify(order),
      });
    } catch (e) {
      console.warn('[OrderStore] Redis write error, persisted to memory only:', e);
    }
  }

  return order;
}

export async function getOrder(id: string): Promise<Order | null> {
  const redis = getRedisClient();
  if (redis) {
    try {
      const raw = await redis.hget(REDIS_ORDERS_HASH, id);
      if (raw) {
        return typeof raw === 'string' ? JSON.parse(raw) : (raw as Order);
      }
    } catch (e) {
      console.warn('[OrderStore] Redis read error, checking memory:', e);
    }
  }

  return inMemoryOrders.get(id) || null;
}

export async function listOrders(): Promise<Order[]> {
  const redis = getRedisClient();
  if (redis) {
    try {
      const rawMap = await redis.hgetall(REDIS_ORDERS_HASH);
      if (rawMap && Object.keys(rawMap).length > 0) {
        const orders: Order[] = [];
        for (const val of Object.values(rawMap)) {
          orders.push(typeof val === 'string' ? JSON.parse(val) : (val as Order));
        }
        // In-memory sort newest first
        return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
    } catch (e) {
      console.warn('[OrderStore] Redis list error, using memory:', e);
    }
  }

  return Array.from(inMemoryOrders.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function updateOrder(id: string, patch: Partial<Order>): Promise<Order | null> {
  const existing = await getOrder(id);
  if (!existing) return null;

  const updated: Order = { ...existing, ...patch };
  return await saveOrder(updated);
}

export async function deleteOrder(id: string): Promise<boolean> {
  const redis = getRedisClient();
  inMemoryOrders.delete(id);

  if (redis) {
    try {
      await redis.hdel(REDIS_ORDERS_HASH, id);
    } catch (e) {
      console.warn('[OrderStore] Redis delete error:', e);
    }
  }

  return true;
}

export async function markOrderSent(id: string, paymentDetailText: string): Promise<Order | null> {
  return await updateOrder(id, {
    paymentStatus: 'payment_details_sent',
    paymentDetailsSentAt: new Date().toISOString(),
    paymentDetailText,
  });
}

export async function markPaymentConfirmed(id: string, proofNote?: string): Promise<Order | null> {
  return await updateOrder(id, {
    paymentStatus: 'payment_confirmed',
    paymentConfirmedAt: new Date().toISOString(),
    proofNote: proofNote || 'Customer uploaded receipt / confirmed payment.',
  });
}
