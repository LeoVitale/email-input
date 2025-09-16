# Domain Layer

**🎯 Purpose:** Contains the core business logic and enterprise rules. This layer is independent of any external frameworks, databases, or UI frameworks.

## 📁 Structure

```
domain/
├── entities/           # Business objects and data structures
│   ├── Chip.ts        # Core chip/tag entity
│   └── ValidationRule.ts # Validation rule entity
└── repositories/       # Data access contracts (interfaces only)
    ├── IChipRepository.ts # Chip CRUD operations contract
    └── IValidationRepository.ts # Validation operations contract
```

## 🎨 Principles

- **No external dependencies** - Pure TypeScript/JavaScript
- **Framework agnostic** - No React, no UI libraries
- **Business-focused** - Represents the problem domain
- **Stable** - Changes here should be rare and well-considered

## 📝 Entities

### Chip

Represents a single chip/tag in our input component.

```typescript
interface Chip {
  id: string;
  value: string;
  isValid: boolean;
  errorMessage?: string;
}
```

### ValidationRule

Represents a validation rule for chip values.

```typescript
interface ValidationRule {
  name: string;
  validate: (value: string) => boolean | string;
  message?: string;
}
```

## 🔌 Repository Interfaces

Define contracts for data operations without implementation details:

- **IChipRepository** - Chip CRUD operations
- **IValidationRepository** - Validation logic contracts

## 🚫 What NOT to put here

- React components
- HTTP requests
- Database queries
- UI logic
- Framework-specific code
