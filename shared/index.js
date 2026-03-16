/**
 * SewaPrabaha — Shared Package Entry Point
 * Re-exports everything from constants, validators, and types
 *
 * Usage in other packages:
 *   const { CATEGORIES, COLORS, isValidEmail } = require('@sewaprabaha/shared');
 */

const constants = require('./constants');
const validators = require('./validators');
const types = require('./types');

module.exports = {
  ...constants,
  ...validators,
  ...types,
};
