# Application Layer

**🎯 Purpose:** Orchestrates the flow of data between the UI and business logic. Contains use cases and application-specific business rules.

## 📁 Structure

```
application/
├── usecases/          # Business use cases and workflows
│   ├── AddChip.ts     # Add chip use case
│   ├── RemoveChip.ts  # Remove chip use case
│   └── ValidateChip.ts # Validate chip use case
└── hooks/             # React hooks for UI integration
    ├── useChipsInput.ts # Main chips input hook
    ├── useValidation.ts # Validation hook
    └── useChipManagement.ts # Chip CRUD hook
```

## 🎨 Principles

- **Orchestration** - Coordinates domain entities and repositories
- **Use case focused** - Each use case represents a user action
- **Technology agnostic** - Business logic independent of React
- **Hook integration** - React hooks consume use cases for UI

## 📝 Use Cases

### AddChip

Handles the business logic for adding a new chip:

- Validates the input value
- Creates the chip entity
- Manages duplicate detection
- Enforces maximum limits

### RemoveChip

Handles chip removal logic:

- Finds the target chip
- Manages state updates
- Handles focus management after removal

### ValidateChip

Handles validation logic:

- Applies validation rules
- Manages async validation
- Returns validation results

## 🪝 React Hooks

### useChipsInput

Main hook that provides the complete chips input functionality:

```typescript
const { chips, inputValue, addChip, removeChip, clearAll } = useChipsInput({
  maxChips: 10,
  allowDuplicates: false,
  validationRules: [emailValidation],
});
```

### useValidation

Hook for validation logic:

```typescript
const { validate, isValid, errorMessage } = useValidation(validationRules);
```

## 🔄 Data Flow

1. **UI Event** → Hook → Use Case → Domain Entity → Repository Interface
2. **Repository Implementation** (Infrastructure) → Use Case → Hook → UI Update

## 🚫 What NOT to put here

- UI components (belongs in Presentation)
- Implementation details (belongs in Infrastructure)
- Framework-specific logic beyond React hooks
