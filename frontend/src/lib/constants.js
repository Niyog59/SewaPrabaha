/**
 * SewaPrabaha — Frontend Constants
 *
 * Frontend-specific constants like route paths, labels, etc.
 * Brand constants (colors, categories) come from @sewaprabaha/shared.
 */

// ─── App Routes ──────────────────────────────────────────
export const ROUTES = {
  HOME: '/',
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    FORGOT_PASSWORD: '/auth/forgot-password',
  },
  SERVICES: {
    LIST: '/services',
    DETAIL: (id) => `/services/${id}`,
  },
  DASHBOARD: {
    CLIENT: '/dashboard/client',
    PROVIDER: '/dashboard/provider',
  },
  ADMIN: {
    HOME: '/admin',
    USERS: '/admin/users',
    SUBSCRIPTIONS: '/admin/subscriptions',
    PAYMENTS: '/admin/payments',
    ANALYTICS: '/admin/analytics',
  },
  COMMUNICATIONS: {
    INBOX: '/communications',
    CHAT: (userId) => `/communications/${userId}`,
  },
  BOOKINGS: {
    MY: '/bookings',
    BOOK: (serviceId) => `/bookings/${serviceId}`,
  },
  ONBOARDING: '/onboarding',
};

// ─── Navbar Links ────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'Services', href: ROUTES.SERVICES.LIST },
];

export const AUTH_NAV_LINKS = {
  client: [
    { label: 'Dashboard', href: ROUTES.DASHBOARD.CLIENT },
    { label: 'Messages', href: ROUTES.COMMUNICATIONS.INBOX },
    { label: 'Bookings', href: ROUTES.BOOKINGS.MY },
  ],
  provider: [
    { label: 'Dashboard', href: ROUTES.DASHBOARD.PROVIDER },
    { label: 'Messages', href: ROUTES.COMMUNICATIONS.INBOX },
    { label: 'Bookings', href: ROUTES.BOOKINGS.MY },
  ],
  admin: [
    { label: 'Admin Panel', href: ROUTES.ADMIN.HOME },
  ],
};
