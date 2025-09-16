# Infrastructure Layer

**🎯 Purpose:** Contains implementations of repository interfaces and external service integrations. This is where framework-specific and external dependencies live.

## 📁 Structure

```
infrastructure/
├── validation/        # Validation implementations
│   ├── EmailValidator.ts # Email validation implementation
│   ├── UrlValidator.ts   # URL validation implementation
│   └── CustomValidators.ts # Custom validation rules
├── repositories/      # Repository implementations (future)
│   └── LocalStorageChipRepository.ts # Local storage implementation
└── services/          # External service integrations (future)
    └── ApiValidationService.ts # API-based validation
```

## 🎨 Principles

- **Implementation details** - Concrete implementations of domain interfaces
- **External dependencies** - Where third-party libraries live
- **Framework specific** - Platform and technology-specific code
- **Replaceable** - Can swap implementations without affecting domain/application

## 🔧 Validation Implementations

### EmailValidator

Implements email format validation:

```typescript
export const emailValidation: ValidationRule = {
  name: 'email',
  validate: (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) || 'Please enter a valid email address';
  },
  message: 'Invalid email format',
};
```

### UrlValidator

Implements URL format validation:

```typescript
export const urlValidation: ValidationRule = {
  name: 'url',
  validate: (value: string) => {
    try {
      new URL(value);
      return true;
    } catch {
      return 'Please enter a valid URL';
    }
  },
  message: 'Invalid URL format',
};
```

## 🗄️ Repository Implementations (Future)

### LocalStorageChipRepository

Implements IChipRepository using browser localStorage:

- Persists chips between sessions
- Implements CRUD operations
- Handles serialization/deserialization

### ApiChipRepository

Implements IChipRepository using REST API:

- Server-side chip persistence
- Network error handling
- Caching strategies

## 🌐 External Services (Future)

### ApiValidationService

Implements advanced validation using external APIs:

- Real-time email verification
- Domain validation
- Spam detection

## 🔄 Integration Points

- **Implements** domain repository interfaces
- **Used by** application use cases
- **Contains** React Aria integrations
- **Manages** external API calls

## ✅ What belongs here

- Validation implementations
- API client code
- Database/storage implementations
- Third-party library wrappers
- React Aria specific implementations

## 🚫 What NOT to put here

- Business logic (belongs in Domain)
- React components (belongs in Presentation)
- Use case orchestration (belongs in Application)
