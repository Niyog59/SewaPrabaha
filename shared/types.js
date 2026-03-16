/**
 * SewaPrabaha — Shared Type Definitions
 * JSDoc type definitions for consistent data shapes across all packages
 *
 * Note: These are JSDoc types (not TypeScript) so they work in plain JS.
 * They provide IDE autocompletion and type checking without a build step.
 */

/**
 * @typedef {Object} User
 * @property {string} id - UUID
 * @property {string} name
 * @property {string} email
 * @property {'client'|'provider'|'admin'} role
 * @property {boolean} is_verified
 * @property {string|null} profile_pic_url - Cloudinary URL
 * @property {string|null} location
 * @property {string|null} bio
 * @property {boolean} onboarding_completed
 * @property {string} created_at - ISO date string
 */

/**
 * @typedef {Object} Service
 * @property {string} id - UUID
 * @property {string} provider_id - FK to users
 * @property {string} title
 * @property {string} description
 * @property {'pundit'|'fitness'|'astrology'|'tutor'} category
 * @property {number} price - Monthly subscription price in USD
 * @property {string|null} duration - e.g. "60 min/session"
 * @property {string|null} location - Provider's location
 * @property {string|null} image_url - Cloudinary URL
 * @property {boolean} is_active
 * @property {string} created_at - ISO date string
 * @property {number} [avg_rating] - Computed average rating (1-5)
 * @property {number} [review_count] - Total number of reviews
 * @property {User} [provider] - Populated provider details
 */

/**
 * @typedef {Object} Subscription
 * @property {string} id - UUID
 * @property {string} client_id - FK to users
 * @property {string} service_id - FK to services
 * @property {string|null} stripe_sub_id - Stripe subscription ID
 * @property {string} start_date - ISO date string
 * @property {string|null} end_date - ISO date string
 * @property {'active'|'cancelled'|'past_due'|'trialing'|'expired'} status
 */

/**
 * @typedef {Object} Payment
 * @property {string} id - UUID
 * @property {string} client_id - FK to users
 * @property {string} service_id - FK to services
 * @property {string|null} stripe_payment_id
 * @property {number} amount - In cents
 * @property {string} currency - e.g. 'usd'
 * @property {'succeeded'|'failed'|'pending'|'refunded'} status
 * @property {string} date - ISO date string
 */

/**
 * @typedef {Object} Review
 * @property {string} id - UUID
 * @property {string} client_id - FK to users
 * @property {string} provider_id - FK to users
 * @property {string} service_id - FK to services
 * @property {number} rating - 1 to 5
 * @property {string|null} comment
 * @property {string} created_at - ISO date string
 * @property {User} [client] - Populated client details
 */

/**
 * @typedef {Object} Booking
 * @property {string} id - UUID
 * @property {string} client_id - FK to users
 * @property {string} provider_id - FK to users
 * @property {string} service_id - FK to services
 * @property {string|null} slot_id - FK to availability_slots
 * @property {string} date - ISO date string (YYYY-MM-DD)
 * @property {string} start_time - HH:MM format
 * @property {string} end_time - HH:MM format
 * @property {'pending'|'confirmed'|'cancelled'|'completed'} status
 * @property {string|null} notes
 */

/**
 * @typedef {Object} AvailabilitySlot
 * @property {string} id - UUID
 * @property {string} provider_id - FK to users
 * @property {number} day_of_week - 0 (Sunday) to 6 (Saturday)
 * @property {string} start_time - HH:MM format
 * @property {string} end_time - HH:MM format
 * @property {boolean} is_recurring
 */

/**
 * @typedef {Object} Message
 * @property {string} id - UUID
 * @property {string} sender_id - FK to users
 * @property {string} receiver_id - FK to users
 * @property {string} text
 * @property {string|null} attachment_url - Cloudinary URL
 * @property {string|null} attachment_type - e.g. 'image', 'document'
 * @property {boolean} is_read
 * @property {string} created_at - ISO date string
 */

/**
 * @typedef {Object} Notification
 * @property {string} id - UUID
 * @property {string} user_id - FK to users
 * @property {string} type - e.g. 'message', 'call', 'payment', 'booking', 'review'
 * @property {string} title
 * @property {string} body
 * @property {string|null} link - Frontend route to navigate to
 * @property {boolean} is_read
 * @property {string} created_at - ISO date string
 */

/**
 * @typedef {Object} PaginatedResponse
 * @property {Array} data - Array of items
 * @property {number} total - Total item count
 * @property {number} page - Current page number
 * @property {number} totalPages - Total number of pages
 */

/**
 * @typedef {Object} ApiError
 * @property {boolean} success - Always false
 * @property {string} message - Human-readable error message
 * @property {Array} [errors] - Validation error details
 */

/**
 * @typedef {Object} ApiSuccess
 * @property {boolean} success - Always true
 * @property {string} [message] - Optional success message
 * @property {*} [data] - Response payload
 */

// Export empty object — this file is purely for JSDoc types
module.exports = {};
