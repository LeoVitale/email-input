// Validation repository interface - contract for validation operations
import type { ValidationRule } from '../entities/ValidationRule';

export interface IValidationRepository {
  getValidationRules(): Promise<ValidationRule[]>;
  validateValue(
    value: string,
    rules: ValidationRule[]
  ): Promise<boolean | string>;
}
