// src/pages/RD/features/System_Administration/components/DynamicFieldList.tsx

import { Box, Typography, TextField, Checkbox, Select, MenuItem, Button, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

// ------------------------------------------ Types ------------------------------------------
export type DynamicFieldType = "text" | "textarea" | "checkbox" | "select";

export interface DynamicColumn {
  key: string;
  label?: string; // If omitted across all columns, the header row won't render
  type: DynamicFieldType;
  flex?: number;
  width?: number | string;
  placeholder?: string;
  options?: { label: string; value: string | number }[]; // Used only if type is "select"
}

interface DynamicFieldListProps {
  title: string;
  columns: DynamicColumn[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[]; 
  onChange: (id: string | number, key: string, value: unknown) => void;
  onAdd: () => void;
  onDelete: (id: string | number) => void;
}

// ------------------------------------------ Shared Styles ------------------------------------------
// This softens the default MUI borders to match your elegant table design
const inputStyles = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "#fff",
    transition: "all 0.2s ease-in-out",
    "& fieldset": { borderColor: "#e0e0e0" },
    "&:hover fieldset": { borderColor: "#b0b0b0" },
    "&.Mui-focused fieldset": { borderColor: "#2F75EC" },
  }
};

// ------------------------------------------ Component ------------------------------------------
export default function DynamicFieldList({ 
  title, 
  columns, 
  data, 
  onChange, 
  onAdd, 
  onDelete 
}: DynamicFieldListProps) {
  
  const hasHeaders = columns.some((col) => col.label);

  const renderInput = (col: DynamicColumn, value: unknown, id: string | number) => {
    switch (col.type) {
      case "text":
        return (
          <TextField
            size="small"
            fullWidth
            placeholder={col.placeholder}
            value={(value as string) ?? ""}
            onChange={(e) => onChange(id, col.key, e.target.value)}
            sx={inputStyles}
          />
        );
      case "textarea":
        return (
          <TextField
            size="small"
            fullWidth
            multiline
            rows={2}
            placeholder={col.placeholder}
            value={(value as string) ?? ""}
            onChange={(e) => onChange(id, col.key, e.target.value)}
            sx={inputStyles}
          />
        );
      case "checkbox":
        return (
          <Box sx={{ width: "100%", display: "flex", justifyContent: "center", pt: 0.8 }}>
            <Checkbox
              size="small"
              checked={Boolean(value)}
              onChange={(e) => onChange(id, col.key, e.target.checked)}
              sx={{ 
                p: 0, 
                color: "#d9d9d9",
                "&.Mui-checked": { color: "#2F75EC" } 
              }}
            />
          </Box>
        );
      case "select":
        return (
          <Select
            size="small"
            fullWidth
            displayEmpty
            value={(value as string | number) ?? ""}
            onChange={(e) => onChange(id, col.key, e.target.value)}
            sx={inputStyles}
          >
            {col.placeholder && (
              <MenuItem value="" disabled>
                <Typography variant="body2" sx={{ color: "#aaa" }}>{col.placeholder}</Typography>
              </MenuItem>
            )}
            {col.options?.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ my: 4, p:3, border: "1px solid #e0e0e0", borderRadius: 1 }}>
      {/* Title */}
      <Typography sx={{ fontSize: "1rem", fontWeight: 600, color: "#333", mb: 2.5 }}>
        {title}
      </Typography>

      {/* Header Row */}
      {hasHeaders && data.length > 0 && (
        <Box 
          sx={{ 
            display: "flex", 
            gap: 2, 
            pb: 1.5, 
            mb: 2, 
            px: 1,
            borderBottom: "1px solid #f0f0f0" // Clean dividing line
          }}
        >
          {columns.map((col, idx) => (
            <Box key={idx} sx={{ flex: col.flex, width: col.width }}>
              <Typography 
                sx={{ 
                  fontSize: "0.85rem", 
                  fontWeight: 500, 
                  color: "#777", 
                  textAlign: col.type === "checkbox" ? "center" : "left" 
                }}
              >
                {col.label}
              </Typography>
            </Box>
          ))}
          <Box sx={{ width: 60 }} /> {/* Spacer for Delete column */}
        </Box>
      )}

      {/* Data Rows */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {data.map((row) => (
          <Box key={row.id} sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
            
            {/* Dynamic Cells */}
            {columns.map((col) => (
              <Box key={col.key} sx={{ flex: col.flex, width: col.width }}>
                {renderInput(col, row[col.key], row.id)}
              </Box>
            ))}
            
            {/* Delete Action */}
            <Box sx={{ width: 60, display: "flex", justifyContent: "center", pt: 0.5 }}>
              <IconButton
                onClick={() => onDelete(row.id)}
                size="small"
                sx={{ 
                  color: "#ff4d4f", 
                  "&:hover": { 
                    bgcolor: "rgba(255, 77, 79, 0.08)" // Light red background on hover
                  } 
                }}
              >
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            </Box>
            
          </Box>
        ))}
      </Box>

      {/* Add Action */}
      <Button
        variant="text"
        startIcon={<AddIcon sx={{ fontSize: 18 }} />}
        onClick={onAdd}
        sx={{ 
          color: "#2F75EC", 
          mt: 2, 
          textTransform: "none", 
          fontWeight: 500,
          "&:hover": { bgcolor: "transparent", color: "#1e5abb" },
          px: 1, // Slight padding to align nicely with inputs
        }}
      >
        New Line
      </Button>
    </Box>
  );
}