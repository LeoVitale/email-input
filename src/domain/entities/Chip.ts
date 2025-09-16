// Chip entity - represents a single chip/tag in our component
export interface Chip {
  id: string;
  value: string;
  isValid: boolean;
  errorMessage?: string;
}
