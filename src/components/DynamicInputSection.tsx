// src/components/DynamicInputSection.tsx

import { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  OutlinedInput,
  Chip,
  Checkbox,
  ListItemText,
  FormHelperText,
} from "@mui/material";

export type InputFieldType = "text" | "number" | "textarea" | "select" | "multiselect";

export interface InputFieldConfig {
  name: string;
  label: string;
  type: InputFieldType;
  options?: string[];
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  fullWidthRow?: boolean;
}

interface DynamicInputSectionProps {
  fields: InputFieldConfig[];
  values: Record<string, unknown>;
  onChange: (name: string, value: unknown) => void;
  onSubmit: () => void;
  submitLabel?: string;
  submitStartIcon?: React.ReactNode; 
  submitEndIcon?: React.ReactNode;
}

export default function DynamicInputSection({
  fields,
  values,
  onChange,
  onSubmit,
  submitLabel = "Add",
  submitStartIcon,
  submitEndIcon,
}: DynamicInputSectionProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      if (field.required) {
        const value = values[field.name];
        if (field.type === "multiselect") {
          if (!Array.isArray(value) || value.length === 0) {
            newErrors[field.name] = `${field.label} is required`;
          }
        } else {
          if (!value || (typeof value === "string" && value.trim() === "")) {
            newErrors[field.name] = `${field.label} is required`;
          }
        }
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFieldChange = (name: string, value: unknown) => {
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    onChange(name, value);
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit();
    }
  };
  
  const renderField = (field: InputFieldConfig) => {
    const value = values[field.name] || (field.type === "multiselect" ? [] : "");
    const error = errors[field.name];

    switch (field.type) {
      case "select":
        return (
          <TextField
            key={field.name}
            size="small"
            select
            label={field.label}
            required={field.required}
            disabled={field.disabled}
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            error={!!error}
            helperText={error}
            fullWidth
          >
            {field.options?.map((opt) => (
              <MenuItem key={opt} value={opt}>
                {opt}
              </MenuItem>
            ))}
          </TextField>
        );

      case "multiselect":
        return (
          <FormControl
            key={field.name}
            size="small"
            fullWidth
            required={field.required}
            disabled={field.disabled}
            error={!!error}
          >
            <InputLabel>{field.label}</InputLabel>
            <Select
              multiple
              value={value as string[]}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              input={<OutlinedInput label={field.label} />}
              renderValue={(selected) => (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                  {(selected as string[]).map((chipVal) => (
                    <Chip 
                      key={chipVal} 
                      label={chipVal} 
                      size="small" 
                      sx={{ height: 20, fontSize: "0.75rem" }} 
                      onMouseDown={(e) => e.stopPropagation()}
                      onDelete={() => {
                        const newArray = (value as string[]).filter((v) => v !== chipVal);
                        handleFieldChange(field.name, newArray);
                      }}
                    />
                  ))}
                </Box>
              )}
            >
                {field.options?.map((opt) => (
                    <MenuItem key={opt} value={opt}>
                        <Checkbox checked={(value as string[]).includes(opt)} size="small" />
                        <ListItemText primary={opt} />
                    </MenuItem>
                ))}
            </Select>
            {error && <FormHelperText>{error}</FormHelperText>}
          </FormControl>
        );

      case "textarea":
        return (
          <TextField
            key={field.name}
            size="small"
            label={field.label}
            multiline
            rows={3}
            required={field.required}
            disabled={field.disabled}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            error={!!error}
            helperText={error}
            fullWidth
          />
        );

      case "number":
      case "text":
      default:
        return (
          <TextField
            key={field.name}
            size="small"
            type={field.type}
            label={field.label}
            required={field.required}
            disabled={field.disabled}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            error={!!error}
            helperText={error}
            fullWidth
          />
        );
    }
  };

  return (
    <Paper elevation={0} sx={{ p: 3, bgcolor: "#F7F8FA", border: "1px solid #E1E4E8", borderRadius: 1 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
          gap: 2.5,
          alignItems: "start",
        }}
      >
        {fields.map((field) => (
          <Box
            key={field.name}
            sx={{
              gridColumn: field.fullWidthRow ? "1 / -1" : "auto",
            }}
          >
            {renderField(field)}
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 3, display: "flex" }}>
        <Button 
          variant="contained" 
          disableElevation 
          onClick={handleSubmit} 
          startIcon={submitStartIcon} 
          endIcon={submitEndIcon}
          sx={{ px: 4, textTransform: "none" }}
        >
          {submitLabel}
        </Button>
      </Box>
    </Paper>
  );
}