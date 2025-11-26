import React from 'react';
import { TextField } from '@mui/material';

export const ColumnInput = ({ value, onChange, disabled }) => (
  <TextField
    fullWidth
    label="Стовбець для розділення"
    placeholder="Наприклад: A, B, C"
    value={value}
    onChange={(e) => onChange(e.target.value.toUpperCase())}
    inputProps={{
      maxLength: 3,
      style: { textTransform: 'uppercase' },
    }}
    disabled={disabled}
  />
);