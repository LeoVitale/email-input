import type { ValidationRule } from '../../domain/entities/ValidationRule';

/**
 * Required field validation
 */
export const requiredValidation: ValidationRule = {
  name: 'required',
  validate: (value: string): boolean | string => {
    return value.trim().length > 0 || 'This field is required';
  },
  message: 'Required field',
};

/**
 * Minimum length validation factory
 */
export const createMinLengthValidation = (
  minLength: number
): ValidationRule => ({
  name: `min-length-${minLength}`,
  validate: (value: string): boolean | string => {
    return (
      value.length >= minLength || `Must be at least ${minLength} characters`
    );
  },
  message: `Minimum ${minLength} characters required`,
});

/**
 * Maximum length validation factory
 */
export const createMaxLengthValidation = (
  maxLength: number
): ValidationRule => ({
  name: `max-length-${maxLength}`,
  validate: (value: string): boolean | string => {
    return (
      value.length <= maxLength ||
      `Must be no more than ${maxLength} characters`
    );
  },
  message: `Maximum ${maxLength} characters allowed`,
});

/**
 * No whitespace validation
 */
export const noWhitespaceValidation: ValidationRule = {
  name: 'no-whitespace',
  validate: (value: string): boolean | string => {
    return !/\s/.test(value) || 'No spaces allowed';
  },
  message: 'Spaces not allowed',
};
