import { getRedisClient } from '@/lib/redis';

export interface Enquiry {
  id: string;
  createdAt: string;
  type: 'contact' | 'wholesale' | 'custom_prop';
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  status: 'new' | 'replied' | 'archived';
  repliedAt?: string;
  replyText?: string;
}

const inMemoryEnquiries = new Map<string, Enquiry>();

// Seed initial demo enquiry
const demoEnquiries: Enquiry[] = [
  {
    id: 'ENQ-201',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    type: 'wholesale',
    name: 'Harrison Wright',
    email: 'hwright@filmvictoria.gov.au',
    phone: '0433 112 233',
    company: 'Blackwood TV Drama Series',
    subject: 'Wholesale quotation for 50x $50k Half-Bricks (Bank Vault Scene)',
    message: 'Hi team, we are shooting a 6-part crime miniseries in Melbourne starting next month. We need quote pricing for 50 banded prop half-bricks ($2.5M visual volume) and certificate documentation for our legal clearances.',
    status: 'new',
  },
  {
    id: 'ENQ-202',
    createdAt: new Date(Date.now() - 3600000 * 26).toISOString(),
    type: 'contact',
    name: 'Liam Chen',
    email: 'liam@chenmedia.com.au',
    phone: '0421 998 877',
    company: 'Chen Media Agency',
    subject: 'Same-day courier dispatch to Sydney CBD',
    message: 'Do you offer urgent courier delivery for tomorrow morning if we order today before 2pm?',
    status: 'replied',
    repliedAt: new Date(Date.now() - 3600000 * 20).toISOString(),
    replyText: 'Hi Liam, yes! StarTrack Express courier dispatched from Geelong arrives in Sydney CBD next business morning for orders confirmed before 2:00 PM AEST.',
  },
];

for (const enq of demoEnquiries) {
  inMemoryEnquiries.set(enq.id, enq);
}

const REDIS_ENQUIRIES_HASH = 'apm_enquiries_hash';

export async function saveEnquiry(enquiry: Enquiry): Promise<Enquiry> {
  const redis = getRedisClient();
  inMemoryEnquiries.set(enquiry.id, enquiry);

  if (redis) {
    try {
      await redis.hset(REDIS_ENQUIRIES_HASH, {
        [enquiry.id]: JSON.stringify(enquiry),
      });
    } catch (e) {
      console.warn('[EnquiryStore] Redis write error:', e);
    }
  }

  return enquiry;
}

export async function getEnquiry(id: string): Promise<Enquiry | null> {
  const redis = getRedisClient();
  if (redis) {
    try {
      const raw = await redis.hget(REDIS_ENQUIRIES_HASH, id);
      if (raw) {
        return typeof raw === 'string' ? JSON.parse(raw) : (raw as Enquiry);
      }
    } catch (e) {
      console.warn('[EnquiryStore] Redis read error:', e);
    }
  }

  return inMemoryEnquiries.get(id) || null;
}

export async function listEnquiries(): Promise<Enquiry[]> {
  const redis = getRedisClient();
  if (redis) {
    try {
      const rawMap = await redis.hgetall(REDIS_ENQUIRIES_HASH);
      if (rawMap && Object.keys(rawMap).length > 0) {
        const enquiries: Enquiry[] = [];
        for (const val of Object.values(rawMap)) {
          enquiries.push(typeof val === 'string' ? JSON.parse(val) : (val as Enquiry));
        }
        return enquiries.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
    } catch (e) {
      console.warn('[EnquiryStore] Redis list error:', e);
    }
  }

  return Array.from(inMemoryEnquiries.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function updateEnquiry(id: string, patch: Partial<Enquiry>): Promise<Enquiry | null> {
  const existing = await getEnquiry(id);
  if (!existing) return null;

  const updated: Enquiry = { ...existing, ...patch };
  return await saveEnquiry(updated);
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const redis = getRedisClient();
  inMemoryEnquiries.delete(id);

  if (redis) {
    try {
      await redis.hdel(REDIS_ENQUIRIES_HASH, id);
    } catch (e) {
      console.warn('[EnquiryStore] Redis delete error:', e);
    }
  }

  return true;
}

export async function markEnquiryReplied(id: string, replyText: string): Promise<Enquiry | null> {
  return await updateEnquiry(id, {
    status: 'replied',
    repliedAt: new Date().toISOString(),
    replyText,
  });
}
