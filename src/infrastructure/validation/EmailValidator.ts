import type { ValidationRule } from '../../domain/entities/ValidationRule';

/**
 * Email validation implementation
 * Validates email format using a regex pattern
 */
export const emailValidation: ValidationRule = {
  name: 'email',
  validate: (value: string): boolean | string => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) || 'Please enter a valid email address';
  },
  message: 'Invalid email format',
};

/**
 * Relaxed email validation for development/testing
 * Only requires an @ symbol
 */
export const simpleEmailValidation: ValidationRule = {
  name: 'simple-email',
  validate: (value: string): boolean | string => {
    return value.includes('@') || 'Email must contain @ symbol';
  },
  message: 'Must contain @ symbol',
};
