/**
 * SewaPrabaha — Shared Validators
 * Reusable validation helpers used across backend and frontend
 */

const { CATEGORY_VALUES, ROLE_VALUES } = require('./constants');

/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 * Minimum 8 characters, at least one uppercase, one lowercase, one number
 * @param {string} password
 * @returns {{ valid: boolean, message: string }}
 */
function validatePassword(password) {
  if (!password || password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters long' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one uppercase letter' };
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one lowercase letter' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: 'Password must contain at least one number' };
  }
  return { valid: true, message: '' };
}

/**
 * Validate service category is in the allowed list
 * @param {string} category
 * @returns {boolean}
 */
function isValidCategory(category) {
  return CATEGORY_VALUES.includes(category);
}

/**
 * Validate user role is in the allowed list
 * @param {string} role
 * @returns {boolean}
 */
function isValidRole(role) {
  return ROLE_VALUES.includes(role);
}

/**
 * Validate price is a positive number
 * @param {number} price
 * @returns {boolean}
 */
function isValidPrice(price) {
  return typeof price === 'number' && price > 0 && isFinite(price);
}

/**
 * Sanitize string input — trim whitespace and remove script tags
 * @param {string} str
 * @returns {string}
 */
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
}

/**
 * Validate pagination parameters
 * @param {number} page
 * @param {number} limit
 * @returns {{ page: number, limit: number }}
 */
function sanitizePagination(page, limit) {
  const sanitizedPage = Math.max(1, parseInt(page, 10) || 1);
  const sanitizedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 12));
  return { page: sanitizedPage, limit: sanitizedLimit };
}

module.exports = {
  isValidEmail,
  validatePassword,
  isValidCategory,
  isValidRole,
  isValidPrice,
  sanitize,
  sanitizePagination,
};
