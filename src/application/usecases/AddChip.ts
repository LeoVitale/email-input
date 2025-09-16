import type { Chip } from '../../domain/entities/Chip';
import type { ValidationRule } from '../../domain/entities/ValidationRule';

/**
 * Add Chip Use Case
 * Handles the business logic for adding a new chip to the collection
 */
export interface AddChipInput {
  value: string;
  existingChips: Chip[];
  maxChips?: number;
  allowDuplicates?: boolean;
  validationRules?: ValidationRule[];
}

export interface AddChipOutput {
  success: boolean;
  chip?: Chip;
  error?: string;
}

export class AddChipUseCase {
  execute(input: AddChipInput): AddChipOutput {
    const {
      value,
      existingChips,
      maxChips,
      allowDuplicates = true,
      validationRules = [],
    } = input;

    // Validate input value is not empty
    const trimmedValue = value.trim();
    if (!trimmedValue) {
      return {
        success: false,
        error: 'Value cannot be empty',
      };
    }

    // Check maximum chips limit
    if (maxChips && existingChips.length >= maxChips) {
      return {
        success: false,
        error: `Maximum ${maxChips} chips allowed`,
      };
    }

    // Check for duplicates if not allowed
    if (
      !allowDuplicates &&
      existingChips.some((chip) => chip.value === trimmedValue)
    ) {
      return {
        success: false,
        error: 'Duplicate values are not allowed',
      };
    }

    // Apply validation rules
    let isValid = true;
    let errorMessage: string | undefined;

    for (const rule of validationRules) {
      const result = rule.validate(trimmedValue);
      if (result !== true) {
        isValid = false;
        errorMessage = typeof result === 'string' ? result : rule.message;
        break;
      }
    }

    // Create new chip
    const newChip: Chip = {
      id: `chip-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      value: trimmedValue,
      isValid,
      errorMessage,
    };

    return {
      success: true,
      chip: newChip,
    };
  }
}
