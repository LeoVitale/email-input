import React, { useState } from 'react';
import { useTextField } from '@react-aria/textfield';
import { useButton } from '@react-aria/button';
import { useLiveAnnouncer } from '@react-aria/live-announcer';
import type { Chip } from '../../domain/entities/Chip';

export const ChipsInputDemo: React.FC = () => {
  const [chips, setChips] = useState<Chip[]>([]);
  const [inputValue, setInputValue] = useState('');
  const { announce } = useLiveAnnouncer();

  const {
    labelProps,
    inputProps,
    descriptionProps,
    errorMessageProps,
    isInvalid,
  } = useTextField(
    {
      label: 'Email Recipients',
      description: 'Type email addresses and press Enter to create chips',
      value: inputValue,
      onChange: setInputValue,
      onKeyDown: (e) => {
        if (e.key === 'Enter' && inputValue.trim()) {
          const newChip: Chip = {
            id: Date.now().toString(),
            value: inputValue.trim(),
            isValid: inputValue.includes('@'),
            errorMessage: !inputValue.includes('@')
              ? 'Invalid email format'
              : undefined,
          };
          setChips([...chips, newChip]);
          setInputValue('');
          announce(`Added chip: ${newChip.value}`);
        }
      },
    },
    React.useRef(null)
  );

  const { buttonProps: clearButtonProps } = useButton(
    {
      onPress: () => {
        setChips([]);
        announce('All chips cleared');
      },
    },
    React.useRef(null)
  );

  const removeChip = (id: string) => {
    const chipToRemove = chips.find((chip) => chip.id === id);
    setChips(chips.filter((chip) => chip.id !== id));
    if (chipToRemove) {
      announce(`Removed chip: ${chipToRemove.value}`);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ color: '#333', marginBottom: '20px' }}>
        🎯 ChipsInput Demo - React Aria Integration
      </h1>

      <div style={{ marginBottom: '20px' }}>
        <label
          {...labelProps}
          style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}
        >
          {labelProps.children}
        </label>
        <div
          {...descriptionProps}
          style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}
        >
          Type email addresses and press Enter to create chips
        </div>
        <input
          {...inputProps}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{
            width: '100%',
            padding: '8px 12px',
            border: `2px solid ${isInvalid ? '#e74c3c' : '#ddd'}`,
            borderRadius: '4px',
            fontSize: '16px',
            outline: 'none',
          }}
        />
        {isInvalid && (
          <div
            {...errorMessageProps}
            style={{ color: '#e74c3c', fontSize: '14px', marginTop: '4px' }}
          >
            Please enter a valid email address
          </div>
        )}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            minHeight: '40px',
            padding: '8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            backgroundColor: '#f9f9f9',
          }}
        >
          {chips.map((chip) => (
            <ChipComponent key={chip.id} chip={chip} onRemove={removeChip} />
          ))}
          {chips.length === 0 && (
            <span style={{ color: '#999', fontStyle: 'italic' }}>
              No chips yet. Type an email and press Enter!
            </span>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <button
          {...clearButtonProps}
          disabled={chips.length === 0}
          style={{
            padding: '8px 16px',
            backgroundColor: chips.length === 0 ? '#ccc' : '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: chips.length === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          Clear All ({chips.length})
        </button>
        <span style={{ fontSize: '14px', color: '#666' }}>
          Total chips: {chips.length} | Valid:{' '}
          {chips.filter((c) => c.isValid).length}
        </span>
      </div>

      <div
        style={{
          marginTop: '30px',
          padding: '16px',
          backgroundColor: '#f0f8ff',
          borderRadius: '8px',
          border: '1px solid #b0d4f1',
        }}
      >
        <h3 style={{ margin: '0 0 12px 0', color: '#2c3e50' }}>
          ✨ React Aria Features Demo:
        </h3>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#555' }}>
          <li>
            <strong>useTextField:</strong> Accessible input with proper ARIA
            attributes
          </li>
          <li>
            <strong>useLiveAnnouncer:</strong> Screen reader announcements for
            chip actions
          </li>
          <li>
            <strong>useButton:</strong> Accessible button with proper focus
            management
          </li>
          <li>
            <strong>Keyboard Navigation:</strong> Enter key creates chips, focus
            management
          </li>
          <li>
            <strong>Clean Architecture:</strong> Domain entities (Chip
            interface) in action
          </li>
        </ul>
      </div>
    </div>
  );
};

interface ChipComponentProps {
  chip: Chip;
  onRemove: (id: string) => void;
}

const ChipComponent: React.FC<ChipComponentProps> = ({ chip, onRemove }) => {
  const { buttonProps } = useButton(
    {
      onPress: () => onRemove(chip.id),
      'aria-label': `Remove chip ${chip.value}`,
    },
    React.useRef(null)
  );

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 8px',
        backgroundColor: chip.isValid ? '#e8f5e8' : '#ffeaea',
        border: `1px solid ${chip.isValid ? '#28a745' : '#e74c3c'}`,
        borderRadius: '16px',
        fontSize: '14px',
        color: chip.isValid ? '#155724' : '#721c24',
      }}
    >
      <span>{chip.value}</span>
      <button
        {...buttonProps}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '2px',
          borderRadius: '50%',
          width: '16px',
          height: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: chip.isValid ? '#28a745' : '#e74c3c',
        }}
      >
        ✕
      </button>
    </div>
  );
};
