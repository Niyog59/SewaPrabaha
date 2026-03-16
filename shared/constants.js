/**
 * SewaPrabaha — Shared Constants
 * Single source of truth for brand values, categories, and config
 * Used by: backend, frontend, mobile
 */

// ─── Brand Colors ────────────────────────────────────────────────
const COLORS = {
  primary: '#008080',        // Muted Teal — headers, active states, links
  accent: '#FFC857',         // Soft Gold — CTA buttons, highlights
  background: '#FAFAFA',     // Light Grey — page backgrounds
  text: '#1A1A2E',           // Dark Navy — body text
  white: '#FFFFFF',
  error: '#E74C3C',
  success: '#27AE60',
  warning: '#F39C12',
};

// ─── Service Categories (MVP) ────────────────────────────────────
// These values must match the PostgreSQL ENUM defined in M1 migration
const CATEGORIES = [
  {
    value: 'pundit',
    label: 'Pundit & Priest',
    description: 'Puja, bratabandha, bibah, shraddha, satyanarayan',
    icon: 'flame',           // Lucide icon name
    tint: '#FF8C42',         // Saffron
  },
  {
    value: 'fitness',
    label: 'Fitness Trainer',
    description: 'Personal training, workout plans, accountability coaching',
    icon: 'dumbbell',
    tint: '#27AE60',         // Energetic green
  },
  {
    value: 'astrology',
    label: 'Astrology & Jyotish',
    description: 'Kundali, muhurta, naming ceremonies, compatibility',
    icon: 'sparkles',
    tint: '#4A3F8F',         // Deep indigo
  },
  {
    value: 'tutor',
    label: 'Tutor',
    description: 'Nepali language, academic subjects, cultural education',
    icon: 'book-open',
    tint: '#3498DB',         // Soft blue
  },
];

// Helper: array of just the enum values (for validation)
const CATEGORY_VALUES = CATEGORIES.map((c) => c.value);

// ─── User Roles ──────────────────────────────────────────────────
const ROLES = {
  CLIENT: 'client',
  PROVIDER: 'provider',
  ADMIN: 'admin',
};

const ROLE_VALUES = Object.values(ROLES);

// ─── Subscription Statuses ───────────────────────────────────────
const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  CANCELLED: 'cancelled',
  PAST_DUE: 'past_due',
  TRIALING: 'trialing',
  EXPIRED: 'expired',
};

// ─── Payment Statuses ────────────────────────────────────────────
const PAYMENT_STATUS = {
  SUCCEEDED: 'succeeded',
  FAILED: 'failed',
  PENDING: 'pending',
  REFUNDED: 'refunded',
};

// ─── Booking Statuses ────────────────────────────────────────────
const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
};

// ─── Call Types ──────────────────────────────────────────────────
const CALL_TYPES = {
  VOICE: 'voice',
  VIDEO: 'video',
};

// ─── API Routes (path constants) ─────────────────────────────────
const API_ROUTES = {
  AUTH: {
    SIGNUP: '/api/auth/signup',
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    VERIFY_EMAIL: '/api/auth/verify-email',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password',
    ME: '/api/auth/me',
  },
  SERVICES: {
    BASE: '/api/services',
    SEARCH: '/api/services/search',
  },
  SUBSCRIPTIONS: {
    BASE: '/api/subscriptions',
    CREATE_CHECKOUT: '/api/subscriptions/create-checkout',
    MY: '/api/subscriptions/my',
  },
  PAYMENTS: {
    BASE: '/api/payments',
    MY: '/api/payments/my',
  },
  UPLOADS: {
    IMAGE: '/api/uploads/image',
    FILE: '/api/uploads/file',
  },
  REVIEWS: {
    BASE: '/api/reviews',
  },
  NOTIFICATIONS: {
    BASE: '/api/notifications',
  },
  BOOKINGS: {
    BASE: '/api/bookings',
    MY: '/api/bookings/my',
  },
  AVAILABILITY: {
    BASE: '/api/availability',
  },
  MESSAGES: {
    BASE: '/api/messages',
  },
  CALLS: {
    TOKEN: '/api/calls/token',
    END: '/api/calls/end',
  },
  ADMIN: {
    BASE: '/api/admin',
  },
  USERS: {
    BASE: '/api/users',
  },
  WEBHOOKS: {
    STRIPE: '/api/webhooks/stripe',
  },
};

// ─── Pagination Defaults ─────────────────────────────────────────
const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  MAX_LIMIT: 100,
};

module.exports = {
  COLORS,
  CATEGORIES,
  CATEGORY_VALUES,
  ROLES,
  ROLE_VALUES,
  SUBSCRIPTION_STATUS,
  PAYMENT_STATUS,
  BOOKING_STATUS,
  CALL_TYPES,
  API_ROUTES,
  PAGINATION,
};
