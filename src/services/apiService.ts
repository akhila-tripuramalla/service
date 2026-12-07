import { siteConfig } from '../config/siteConfig';
import {
  ApiResponse,
  BookingFormData,
  BookingRecord,
  ContactEnquiryData,
  ContactEnquiryRecord,
} from '../types';

const BOOKINGS_STORAGE_KEY = 'voltnest_service_bookings_v1';
const ENQUIRIES_STORAGE_KEY = 'voltnest_contact_enquiries_v1';

function generateReferenceCode(prefix: string): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${randomDigits}`;
}

function readLocalList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeLocalList<T>(key: string, items: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items.slice(0, 20)));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/**
 * Submits a service booking enquiry.
 * Ready for future backend integration: when VITE_API_BASE_URL is configured,
 * this posts JSON to `${apiBaseUrl}/api/bookings`. Otherwise, it persists cleanly
 * in browser localStorage for immediate verification and demo continuity.
 */
export async function submitBookingRequest(
  payload: BookingFormData
): Promise<ApiResponse<BookingRecord>> {
  if (siteConfig.apiBaseUrl) {
    try {
      const response = await fetch(`${siteConfig.apiBaseUrl}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = (await response.json()) as BookingRecord;
      return { ok: true, data };
    } catch (error) {
      return {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : 'Unable to submit booking request. Please try again.',
      };
    }
  }

  // Simulated network latency for clean async UI feedback
  await new Promise((resolve) => setTimeout(resolve, 450));

  const record: BookingRecord = {
    ...payload,
    referenceId: generateReferenceCode('VN-BK'),
    submittedAt: new Date().toISOString(),
    status: 'received',
  };

  const existing = readLocalList<BookingRecord>(BOOKINGS_STORAGE_KEY);
  writeLocalList<BookingRecord>(BOOKINGS_STORAGE_KEY, [record, ...existing]);

  return { ok: true, data: record };
}

export function getSavedBookings(): BookingRecord[] {
  return readLocalList<BookingRecord>(BOOKINGS_STORAGE_KEY);
}

/**
 * Submits a customer contact enquiry.
 * Ready for future backend integration via `${apiBaseUrl}/api/enquiries`.
 */
export async function submitContactEnquiry(
  payload: ContactEnquiryData
): Promise<ApiResponse<ContactEnquiryRecord>> {
  if (siteConfig.apiBaseUrl) {
    try {
      const response = await fetch(`${siteConfig.apiBaseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = (await response.json()) as ContactEnquiryRecord;
      return { ok: true, data };
    } catch (error) {
      return {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : 'Unable to send your enquiry right now. Please try again.',
      };
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  const record: ContactEnquiryRecord = {
    ...payload,
    referenceId: generateReferenceCode('VN-IQ'),
    submittedAt: new Date().toISOString(),
    status: 'received',
  };

  const existing = readLocalList<ContactEnquiryRecord>(ENQUIRIES_STORAGE_KEY);
  writeLocalList<ContactEnquiryRecord>(ENQUIRIES_STORAGE_KEY, [record, ...existing]);

  return { ok: true, data: record };
}
