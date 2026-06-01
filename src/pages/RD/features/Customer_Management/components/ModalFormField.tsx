// src/pages/RD_Pages/Customer_Management/components/ModalFormField.tsx

import React from "react";
import { Box, Typography, Select, MenuItem, TextField, type SelectChangeEvent } from "@mui/material";

interface ModalFormFieldProps {
  label: string;
  required?: boolean;
  name: string;
  isSelect?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent) => void;
  options?: { value: string; label: string }[]; // For dynamically rendering Select items
  labelWidth?: string; // To handle the 180px vs 200px difference
}

export default function ModalFormField({ 
  label, 
  required, 
  name, 
  isSelect,
  value,
  onChange,
  options = [],
  labelWidth = '180px' // Default to 180px
}: ModalFormFieldProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <Typography variant="body2" sx={{ minWidth: labelWidth, textAlign: 'right', mr: 2, color: '#333', lineHeight: 1.2 }}>
        {required && <span style={{ color: 'red', marginRight: '4px' }}>*</span>}
        {label}:
      </Typography>
      {isSelect ? (
        <Select 
          fullWidth 
          size="small" 
          displayEmpty 
          name={name} 
          value={value} 
          onChange={onChange} 
          sx={{ '.MuiSelect-select': { py: 1 } }}
        >
          <MenuItem value=""><em>Please select</em></MenuItem>
          {options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
          ))}
        </Select>
      ) : (
        <TextField 
          fullWidth 
          size="small" 
          placeholder="Please input" 
          name={name} 
          value={value} 
          onChange={onChange} 
        />
      )}
    </Box>
  );
}