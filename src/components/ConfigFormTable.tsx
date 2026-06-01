// src/pages/RD/features/System_Administration/components/ConfigFormTable.tsx

import {
  Box,
  Button,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TextField,
  Select,
  MenuItem,
  Chip,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
} from "@mui/material";

import YesNoSwitch from "@/components/YesNoSwitch";

// ------------------------------------------ Types & Interfaces ------------------------------------------

export type InputType = 
  | "text" 
  | "number" 
  | "textarea" 
  | "select" 
  | "multiselect" 
  | "radio" 
  | "yesnoswitch"
  | "custom";

export interface ConfigOption {
  label: string;
  value: string | number;
}

export interface ConfigField {
  name: string;
  label: string;
  type: InputType;
  options?: ConfigOption[] | string[]; // For select, multiselect, and radio
  placeholder?: string;

  // Render prop for complex layouts. It passes the current value, an update function, and all form values.
  renderCustom?: (
    value: unknown, 
    onChange: (newValue: unknown) => void,
    allValues: Record<string, unknown>
  ) => React.ReactNode;
}

interface ConfigFormTableProps {
  title?: string; // Optional table header title
  fields: ConfigField[];
  values: Record<string, unknown>;
  onChange: (name: string, value: unknown) => void;
  onSubmit?: () => void;
  hideSubmitButton?: boolean; 
  children?: React.ReactNode; // Allow custom content injection
  submitButtonText?: string;
}

// ------------------------------------------ Main Component ------------------------------------------

export default function ConfigFormTable({ 
  title, 
  fields, 
  values, 
  onChange, 
  onSubmit, 
  children, 
  submitButtonText = "Submit",
  hideSubmitButton = false,
}: ConfigFormTableProps) {
  
  // Helper to normalize options into an array of objects { label, value }
  const normalizeOptions = (options?: ConfigOption[] | string[]): ConfigOption[] => {
    if (!options) return [];
    return options.map(opt => typeof opt === "string" ? { label: opt, value: opt } : opt);
  };

  // 🟢 The "Brain" of the component: renders the correct input based on type
  const renderInput = (field: ConfigField) => {
    const value = values[field.name];
    const options = normalizeOptions(field.options);

    switch (field.type) {
      case "text":
      case "number":
        return (
          <TextField
            fullWidth
            size="small"
            type={field.type}
            placeholder={field.placeholder}
            value={value ?? ""}
            onChange={(e) => onChange(field.name, e.target.value)}
            sx={{ maxWidth: 400 }}
          />
        );

      case "textarea":
        return (
          <TextField
            fullWidth
            size="small"
            multiline
            rows={3}
            placeholder={field.placeholder}
            value={value ?? ""}
            onChange={(e) => onChange(field.name, e.target.value)}
            sx={{ maxWidth: 600 }}
          />
        );

      case "select":
        return (
          <Select
            size="small"
            displayEmpty
            value={value ?? ""}
            onChange={(e) => onChange(field.name, e.target.value)}
            sx={{ minWidth: 250, maxWidth: 400 }}
          >
            <MenuItem value="" disabled>
              <Typography variant="body2" sx={{ color: "#aaa" }}>{field.placeholder || "Please select"}</Typography>
            </MenuItem>
            {options.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
        );

      case "multiselect":
        return (
          <Select
            multiple
            size="small"
            displayEmpty
            value={Array.isArray(value) ? value : []}
            onChange={(e) => onChange(field.name, e.target.value)}
            sx={{ minWidth: 250, maxWidth: 400 }}
            renderValue={(selected) => {
              if ((selected as string[]).length === 0) {
                return <Typography variant="body2" sx={{ color: "#aaa" }}>{field.placeholder || "Please select"}</Typography>;
              }
              return (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                  {(selected as string[]).map((val) => {
                    const matchedLabel = options.find(o => o.value === val)?.label || val;
                    return (
                      <Chip
                        key={val}
                        label={matchedLabel}
                        size="small"
                        sx={{ borderRadius: 1, height: 24 }}
                        onDelete={() => {
                          // Filter out the deleted chip and update parent state
                          const newArray = (value as string[]).filter((v) => v !== val);
                          onChange(field.name, newArray);
                        }}
                        onMouseDown={(e) => e.stopPropagation()} // Prevents dropdown from opening when deleting
                      />
                    );
                  })}
                </Box>
              );
            }}
          >
            <MenuItem value="" disabled>
              <Typography variant="body2" sx={{ color: "#aaa" }}>{field.placeholder || "Please select"}</Typography>
            </MenuItem>
            {options.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
        );

      case "radio":
        return (
          <RadioGroup
            row
            value={value ?? ""}
            onChange={(e) => onChange(field.name, e.target.value)}
          >
            {options.map((opt) => (
              <FormControlLabel 
                key={opt.value} 
                value={opt.value} 
                control={<Radio size="small" />} 
                label={<Typography variant="body2">{opt.label}</Typography>} 
              />
            ))}
          </RadioGroup>
        );

      case "yesnoswitch":
        return (
          <YesNoSwitch
            checked={Boolean(value)}
            onChange={(_, checked) => onChange(field.name, checked)}
          />
        );

      // Delegate rendering to the field's custom render function
      case "custom":
        if (field.renderCustom) {
          return field.renderCustom(value, (newValue) => onChange(field.name, newValue), values);
        }
        return <Typography color="error">Missing renderCustom for {field.name}</Typography>;

      default:
        return null;
    }
  };

  return (
    <Box sx={{ width: "100%", pt: 2 }}>
      {/* Configuration Table */}
      <TableContainer 
        sx={{ 
          border: "1px solid #e0e0e0", 
          borderBottom: "none", // Bottom border is handled by the last row
          borderRadius: 1 
        }}
      >
        <Table size="small">
          {/* Conditionally render the title row if provided */}
          {title && (
            <TableHead>
              <TableRow>
                <TableCell
                  colSpan={2}
                  sx={{
                    px: 3,
                    py: 2.5,
                    borderBottom: "1px solid #e0e0e0",
                    fontWeight: 600,
                    fontSize: "1rem",
                    color: "#333",
                    bgcolor: "#fff",
                  }}
                >
                  {title}
                </TableCell>
              </TableRow>
            </TableHead>
          )}

          <TableBody>
            {fields.map((field) => (
              <TableRow key={field.name}>
                {/* 🟢 Label Cell (Left Column) */}
                <TableCell
                  component="th"
                  sx={{
                    width: "30%",
                    minWidth: 200,
                    textAlign: "center", // Matches your reference image
                    bgcolor: "#fafafa",  // Very subtle background for the label column
                    color: "#555",
                    borderRight: "1px solid #e0e0e0",
                    borderBottom: "1px solid #e0e0e0",
                    py: 2,
                  }}
                >
                  {field.label}
                </TableCell>
                
                {/* 🟢 Input Cell (Right Column) */}
                <TableCell 
                  sx={{ 
                    borderBottom: "1px solid #e0e0e0", 
                    py: 1.5,
                    px: 3
                  }}
                >
                  {renderInput(field)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Render any custom injected content here */}
      {children}

      {/* Submit Button */}
      {!hideSubmitButton && onSubmit && (
      <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-start" }}>
          <Button variant="contained" onClick={onSubmit} sx={{ px: 4, py: 0.8, textTransform: "none", fontSize: "0.9rem", boxShadow: "none" }}>
          {submitButtonText}
        </Button>
      </Box>
      )}
    </Box>
  );
}