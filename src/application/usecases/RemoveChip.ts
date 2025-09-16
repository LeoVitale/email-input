import type { Chip } from '../../domain/entities/Chip';

/**
 * Remove Chip Use Case
 * Handles the business logic for removing a chip from the collection
 */
export interface RemoveChipInput {
  chipId: string;
  existingChips: Chip[];
}

export interface RemoveChipOutput {
  success: boolean;
  updatedChips: Chip[];
  removedChip?: Chip;
  error?: string;
}

export class RemoveChipUseCase {
  execute(input: RemoveChipInput): RemoveChipOutput {
    const { chipId, existingChips } = input;

    // Find the chip to remove
    const chipIndex = existingChips.findIndex((chip) => chip.id === chipId);

    if (chipIndex === -1) {
      return {
        success: false,
        updatedChips: existingChips,
        error: `Chip with ID ${chipId} not found`,
      };
    }

    // Remove the chip and return updated array
    const removedChip = existingChips[chipIndex];
    const updatedChips = existingChips.filter((chip) => chip.id !== chipId);

    return {
      success: true,
      updatedChips,
      removedChip,
    };
  }
}
