// Validation rule entity - represents a validation rule for chips
export interface ValidationRule {
  name: string;
  validate: (value: string) => boolean | string;
  message?: string;
}
