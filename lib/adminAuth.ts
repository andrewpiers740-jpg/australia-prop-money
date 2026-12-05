import { NextRequest } from 'next/server';

export const DEFAULT_ADMIN_PASSCODE = 'propshop2026';

export function getExpectedPasscode(): string {
  return process.env.ADMIN_PASSCODE || DEFAULT_ADMIN_PASSCODE;
}

export function checkAdminPasscode(request: NextRequest): boolean {
  const expected = getExpectedPasscode();

  // Check X-Admin-Passcode header
  const headerCode = request.headers.get('x-admin-passcode');
  if (headerCode && headerCode === expected) {
    return true;
  }

  // Also check Bearer Authorization header
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const bearerCode = authHeader.substring(7).trim();
    if (bearerCode === expected) {
      return true;
    }
  }

  // Also check URL query parameter 'passcode' for direct downloads or links
  const urlPasscode = request.nextUrl.searchParams.get('passcode');
  if (urlPasscode && urlPasscode === expected) {
    return true;
  }

  return false;
}
