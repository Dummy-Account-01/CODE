// src\components\SearchSection.tsx

import { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  MenuItem,
  Chip,
  Typography,
} from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DateRangePickerInput from "@/utils/DateRangePickerInput";

import CascaderSelect from './CascaderSelect';

// Define the structure for a single search field
export type SearchFieldType = "text" | "select" | "dateRange" | "cascader" | "multiselect";

interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

export interface SearchFieldConfig {
  name: string;        // The key in your form state (e.g., 'sapId')
  label: string;       // The label for the input (e.g., 'SAP ID')
  type: SearchFieldType;
  options?: string[];      // for select
  cascaderOptions?: TreeNode[];  // for cascader
  cascaderProps?: { showAllOption?: boolean; allOptionLabel?: string };
  isFocus?:boolean
  required?: boolean;
}

// Define the props for the component
interface SearchSectionProps {
  primaryFields: SearchFieldConfig[];   // Fields to show when folded
  advancedFields?: SearchFieldConfig[]; // Additional fields to show when unfolded
  hasFoldButton?: boolean;              // Whether to allow folding/unfolding
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  values: Record<string, any>;          // The current form state from parent
  defaultUnfold?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (name: string, value: any) => void; // Handler to update parent state
  onSearch: () => void;                 // Search button click handler
  onReset: () => void;                  // Reset button click handler
}

const renderLabel = (field: SearchFieldConfig) => (
  <Typography
    sx={{ mb: 1, fontSize: "0.85rem", color: "#333", fontWeight: 500 }}
  >
    {field.required && <span style={{ color: "red", marginRight: 4 }}>*</span>}
    {field.label}:
  </Typography>
);

export default function SearchSection({
  primaryFields,
  advancedFields = [],
  hasFoldButton = false,
  values,
  defaultUnfold = false,
  onChange,
  onSearch,
  onReset,
}: SearchSectionProps) {
  // The component manages its own folding state
  const [unfold, setUnfold] = useState(defaultUnfold);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      onSearch();
    }
  };

  // Helper to render the correct input based on field type
  const renderField = (field: SearchFieldConfig) => {
    if (field.type === "select") {
      return (
        <Box key={field.name}>
          <TextField
            key={field.name}
            size="small"
            label={field.label}
            fullWidth
            select
            value={values[field.name] || ""}
            onChange={(e) => onChange(field.name, e.target.value)}
            required={field.required}
            InputLabelProps={{
              sx: {
                display: "flex",
                alignItems: "center",
                "& .MuiInputLabel-asterisk": {
                  order: -1, // move asterisk to start
                  color: "red",
                  marginRight: 0.5,
                },
              },
            }}
            // onKeyDown={handleKeyDown}          //Can be added here: but it will cause a minor unexpected UI behaviour
          >
            <MenuItem value="">
              <em>Clear</em>
            </MenuItem>
            {field.options?.map((opt) => (
              <MenuItem key={opt} value={opt}>
                {opt}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      );
    }

    if (field.type === "dateRange") {
      return (
        <Box key={field.name} sx={{ width: '100%' }}>
           <DateRangePickerInput 
              value={values[field.name] || ""} 
              onChange={(val) => onChange(field.name, val)} 
              labelText={field.label}
              // if the component supports onKeyDown, you can pass it:
              // onKeyDown={handleKeyDown}
           />
        </Box>
      );
    }

    if (field.type === "cascader") {
      return (
        <CascaderSelect
          key={field.name}
          label={field.label}
          value={values[field.name] || ""}
          onChange={(val) => onChange(field.name, val)}
          options={field.cascaderOptions || []}
          {...field.cascaderProps}
        />
      );
    }

    if (field.type === "multiselect") {
      // Ensure the value is an array to prevent MUI errors
      const currentValue = Array.isArray(values[field.name]) ? values[field.name] : [];

      return (
        <TextField
          key={field.name}
          size="small"
          label={field.label}
          fullWidth
          select
          required={field.required}
          InputLabelProps={{
            sx: {
              display: "flex",
              alignItems: "center",
              "& .MuiInputLabel-asterisk": {
                order: -1, // move asterisk to start
                color: "red",
                marginRight: 0.5,
              },
            },
          }}
          SelectProps={{
            multiple: true,
            renderValue: (selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {(selected as string[]).map((value) => (
                  <Chip
                    key={value}
                    label={value}
                    size="small"
                    onMouseDown={(e) => e.stopPropagation()} // Prevents dropdown from opening when clicking 'x'
                    onDelete={() => {
                      // Filter out the deleted chip and send the new array to the parent
                      const newArray = currentValue.filter(
                        (item: string) => item !== value,
                      );
                      onChange(field.name, newArray);
                    }}
                    sx={{ height: 20, fontSize: "0.75rem" }}
                  />
                ))}
              </Box>
            ),
          }}
          value={currentValue}
          onChange={(e) => onChange(field.name, e.target.value)}
        >
          {field.options?.map((opt) => (
            <MenuItem key={opt} value={opt}>
              {opt}
            </MenuItem>
          ))}
        </TextField>
      );
    }

    // Default to standard text input
    return (
      <TextField
        key={field.name}
        size="small"
        label={field.label}
        fullWidth
        required={field.required}
        InputLabelProps={{
          sx: {
            display: "flex",
            alignItems: "center",
            "& .MuiInputLabel-asterisk": {
              order: -1, // move asterisk to start
              color: "red",
              marginRight: 0.5,
            },
          },
        }}
        value={values[field.name] || ""}
        onChange={(e) => onChange(field.name, e.target.value)}
        onKeyDown={handleKeyDown}
      />
    );
  };

  const allFields = [...primaryFields, ...advancedFields];
  const fieldsToRender = unfold ? allFields : primaryFields;

  return (
    <Paper elevation={0} sx={{ p: 2.5, bgcolor: "#F7F8FA", border: "1px solid #E1E4E8", borderRadius: 1 }}>
      
      {/* Dynamic Grid Layout */}
      <Box 
        sx={{ 
          display: "grid", 
          // If folded, put inputs and buttons on one line. If unfolded, use 3 columns.
          gridTemplateColumns: unfold ? "repeat(3, 1fr)" : `repeat(${primaryFields.length}, 1fr) auto`, 
          gap: 2, 
          alignItems: "center",
          mb: unfold ? 3 : 0
        }}
      >
        {fieldsToRender.map(renderField)}

        {/* Action Buttons (Render inline if folded) */}
        {!unfold && (
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button variant="contained" onClick={onSearch}>Search</Button>
            <Button variant="outlined" onClick={onReset}>Reset</Button>
            {hasFoldButton && advancedFields.length > 0 && (
              <Button variant="text" onClick={() => setUnfold(true)} sx={{ display: "flex", gap: 0.5 }}>
                Unfold <ExpandMoreIcon sx={{ fontSize: 18 }} />
              </Button>
            )}
          </Box>
        )}
      </Box>

      {/* Action Buttons (Render below grid if unfolded) */}
      {unfold && (
        <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
          <Button variant="contained" onClick={onSearch}>Search</Button>
          <Button variant="outlined" onClick={onReset}>Reset</Button>
          {hasFoldButton && (
            <Button variant="text" onClick={() => setUnfold(false)} sx={{ display: "flex", gap: 0.5 }}>
              Fold <ExpandLessIcon sx={{ fontSize: 18 }} />
            </Button>
          )}
        </Box>
      )}
    </Paper>
  );
}