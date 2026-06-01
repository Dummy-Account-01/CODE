import React, { useState } from "react";
import { IconButton } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

// ----------------------------------------- Field Cell Component -----------------------------------------
// A reusable cell component that mimics the "Label | Value" look
// width: controls how wide this cell is in the row (e.g., "50%", "33.33%")
export const FieldCell = ({
  label,
  value = "",
  width = "100%",
  noBorderRight = false,
}: {
  label: string;
  value?: React.ReactNode;
  width?: string;
  noBorderRight?: boolean;
}) => {
  // State to toggle copy button visibility
  const [isHovered, setIsHovered] = useState(false);

  const handleCopy = () => {
    if (value) {
      // Convert value to string just in case it's a number/node
      navigator.clipboard.writeText(String(value));
    }
  };

  return (
    <div
      style={{
        display: "flex",
        width: width,
        borderRight: noBorderRight ? "none" : "1px solid #E0E0E0",
        boxSizing: "border-box", // Ensures padding/border don't break width
      }}
    >
      {/* Label Side (Grey) */}
      <div
        title={label}
        style={{
          width: "35%",
          backgroundColor: "#F5F5F5",
          padding: "12px",
          display: "flex",
          alignItems: "center",
          borderRight: "1px solid #E0E0E0",
          color: "rgba(0, 0, 0, 0.6)",
          fontSize: "0.85rem",
          fontWeight: 500,
          boxSizing: "border-box",
          cursor: "default",
        }}
      >
        {label}
      </div>

      {/* Value Side (White) */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: "65%", // Approx 8/12 columns
          backgroundColor: "#fff",
          padding: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between", // Pushes content and button apart
          color: "rgba(0, 0, 0, 0.87)",
          fontSize: "0.85rem",
          wordBreak: "break-word",
          boxSizing: "border-box",
          minHeight: "45px", // Ensures consistency if value is empty
        }}
      >
        <span style={{ flex: 1 }}>{value}</span>

        {/* Copy Button (Only visible on hover) */}
        {isHovered && value && (
          <IconButton
            size="small"
            onClick={handleCopy}
            title="Copy"
            sx={{
              padding: "2px",
              color: "#19459D",
              marginLeft: "8px",
              "&:hover": { backgroundColor: "#c0ebffd0" },
            }}
          >
            <ContentCopyIcon style={{ fontSize: "16px" }} />
          </IconButton>
        )}
      </div>
    </div>
  );
};

// ----------------------------------------- Field Row Component -----------------------------------------
// A helper for a Row container
export const FieldRow = ({ 
  children, 
  borderBottom = true 
}: { 
  children: React.ReactNode; 
  borderBottom?: boolean;
}) => (
  <div style={{
    display: 'flex',
    width: '100%',
    borderBottom: borderBottom ? '1px solid #E0E0E0' : 'none',
    boxSizing: 'border-box'
  }}>
    {children}
  </div>
);