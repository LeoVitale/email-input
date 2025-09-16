# ChipsInput Component Architecture

This project follows **Clean Architecture** principles to ensure maintainability, testability, and scalability.

## 📁 Folder Structure

```
src/
├── 📁 domain/              # Core business logic (no dependencies)
│   ├── entities/           # Business objects (Chip, ValidationRule)
│   └── repositories/       # Data access contracts (interfaces only)
├── 📁 application/         # Use cases and application logic
│   ├── usecases/           # Business use cases (AddChip, RemoveChip)
│   └── hooks/              # React hooks for UI integration
├── 📁 infrastructure/      # External services and implementations
│   └── validation/         # Validation implementations
└── 📁 presentation/        # UI components and React-specific code
    └── components/         # React components
```

## 🎯 Architecture Principles

- **Domain Layer**: Pure TypeScript, no React/external dependencies
- **Application Layer**: Orchestrates domain logic, includes React hooks
- **Infrastructure Layer**: Implements domain interfaces with external services
- **Presentation Layer**: React components that use application hooks

## 🔧 React Aria Integration

This project uses React Aria for world-class accessibility:

- `useTextField` - Accessible input field
- `useFocusManager` - Keyboard navigation
- `useLiveAnnouncer` - Screen reader announcements
- `useButton` - Accessible chip removal buttons

## 🚀 Getting Started

1. Install dependencies: `pnpm install`
2. Start development: `pnpm dev`
3. Run tests: `pnpm test`
4. Format code: `pnpm format`
5. Lint code: `pnpm lint`
