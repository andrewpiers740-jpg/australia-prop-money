# Australia Prop Money Authentication & Access

## Public Access
All storefront endpoints, product catalogs, search, tracking, and order placement endpoints are public and require no authentication.

## Admin Reply Portal Gating
The `/admin` dashboard and `/api/admin/*` routes are protected via an admin passcode passed in the `X-Admin-Passcode` HTTP header or Bearer authorization header.
The passcode is configured via the server environment variable `ADMIN_PASSCODE`.
Default local fallback: `propshop2026`.
