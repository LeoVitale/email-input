# Presentation Layer

**🎯 Purpose:** Contains React components and UI-related logic. This layer is responsible for rendering the user interface and handling user interactions.

## 📁 Structure

```
presentation/
├── components/        # React components
│   ├── ChipsInput/    # Main component directory
│   │   ├── ChipsInput.tsx      # Main container component
│   │   ├── ChipsInput.types.ts # Component props and types
│   │   ├── ChipsInput.styles.ts # Styled components/CSS
│   │   └── ChipsInput.test.tsx  # Component tests
│   ├── Chip/          # Individual chip component
│   │   ├── Chip.tsx
│   │   ├── Chip.types.ts
│   │   ├── Chip.styles.ts
│   │   └── Chip.test.tsx
│   ├── InputField/    # Text input component
│   │   ├── InputField.tsx
│   │   ├── InputField.types.ts
│   │   ├── InputField.styles.ts
│   │   └── InputField.test.tsx
│   └── Demo.tsx       # Demo component (current)
├── hooks/             # Presentation-specific hooks (optional)
│   └── useKeyboardNavigation.ts # UI-specific keyboard handling
└── styles/            # Global styles and themes
    ├── theme.ts       # Design system tokens
    └── globalStyles.ts # Global CSS styles
```

## 🎨 Principles

- **React specific** - Components, hooks, JSX
- **User interface** - Visual components and interactions
- **React Aria integration** - Accessibility implementation
- **Consumes application layer** - Uses application hooks for business logic

## 🧩 Component Architecture

### ChipsInput (Container)

Main component that orchestrates the entire chips input experience:

```typescript
interface ChipsInputProps {
  maxChips?: number;
  allowDuplicates?: boolean;
  validationRules?: ValidationRule[];
  placeholder?: string;
  onChipsChange?: (chips: Chip[]) => void;
  // React Aria props
  label?: string;
  description?: string;
  errorMessage?: string;
}
```

### Chip (Presentational)

Individual chip component with removal capability:

```typescript
interface ChipProps {
  chip: Chip;
  onRemove: (id: string) => void;
  isRemovable?: boolean;
  // React Aria integration
  'aria-label'?: string;
}
```

### InputField (Controlled)

Text input field with React Aria integration:

```typescript
interface InputFieldProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  // React Aria props from useTextField
  label?: string;
  description?: string;
  errorMessage?: string;
}
```

## ♿ React Aria Integration

### useTextField

```typescript
const { labelProps, inputProps, descriptionProps, errorMessageProps } =
  useTextField(
    {
      label: 'Email Recipients',
      description: 'Enter email addresses',
      value: inputValue,
      onChange: setInputValue,
    },
    inputRef
  );
```

### useButton (for chip removal)

```typescript
const { buttonProps } = useButton(
  {
    onPress: () => onRemove(chip.id),
    'aria-label': `Remove ${chip.value}`,
  },
  buttonRef
);
```

### useFocusManager (for navigation)

```typescript
const focusManager = useFocusManager();
// Navigate between chips with arrow keys
```

## 🎨 Styling Strategy

### Styled Components (Recommended)

```typescript
import styled from 'styled-components';

const ChipContainer = styled.div<{ isValid: boolean }>`
  background-color: ${(props) => (props.isValid ? '#e8f5e8' : '#ffeaea')};
  border: 1px solid ${(props) => (props.isValid ? '#28a745' : '#e74c3c')};
  border-radius: 16px;
  padding: 4px 8px;
`;
```

### CSS Modules (Alternative)

```typescript
import styles from './Chip.module.css';

<div className={`${styles.chip} ${isValid ? styles.valid : styles.invalid}`} />
```

## 🔄 Data Flow

1. **User interaction** → Component event handler
2. **Component** → Application hook
3. **Hook** → Use case → Domain logic
4. **Result** → Hook → Component re-render

## ✅ What belongs here

- React components (TSX files)
- Component props and types
- Styling and CSS
- User interaction handlers
- React Aria hook integration
- Component-specific state management

## 🚫 What NOT to put here

- Business logic (use Application layer)
- Data validation logic (use Domain/Infrastructure)
- API calls (use Infrastructure layer)
- Non-React code
