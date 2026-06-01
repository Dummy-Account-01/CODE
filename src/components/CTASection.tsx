import React from "react";
import { Paper, Button, Box, Typography, Link, Tooltip } from "@mui/material";
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

// Define the schema for a single CTA button
export interface CTAButtonConfig {
  label: string;
  variant?: "contained" | "outlined" | "text"; // Default is 'contained' if omitted
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  display?: string;
  // Icons
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  // Specific properties for file upload buttons
  isFileUpload?: boolean;
  onFileUpload?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  acceptFiles?: string; // e.g., ".csv,.xlsx,.xls"
}

// Define the schema for the optional right-side message
export interface CTAMessageConfig {
  type: "warning" | "info" | "success" | "error";
  msg: string;
  linkText?: string;
  onLinkClick?: (event: React.MouseEvent<HTMLButtonElement>) => void; 
  tooltip?: string | React.ReactNode;
}

// Define the props for the component
interface CTASectionProps {
  buttons: CTAButtonConfig[];
  message?: CTAMessageConfig;
}

export default function CTASection({ buttons, message }: CTASectionProps) {

  // Helper to dynamically set colors and icons based on message type
  const getMessageStyles = (type: CTAMessageConfig['type']) => {
    switch (type) {
      case 'warning': return { bg: '#FFF4E5', icon: <WarningAmberIcon fontSize="small" sx={{ color: '#ED6C02' }} /> };
      case 'info': return { bg: '#E5F6FD', icon: <InfoOutlinedIcon fontSize="small" sx={{ color: '#0288D1' }} /> };
      case 'success': return { bg: '#EDF7ED', icon: <CheckCircleOutlinedIcon fontSize="small" sx={{ color: '#2E7D32' }} /> };
      case 'error': return { bg: '#FDEDED', icon: <ErrorOutlineIcon fontSize="small" sx={{ color: '#D32F2F' }} /> };
      default: return { bg: '#F7F8FA', icon: <InfoOutlinedIcon fontSize="small" sx={{ color: '#6B7280' }} /> };
    }
  };

  return (
    <Box sx={{ width: "100%", py: 1 }}>
      <Paper
        elevation={0}
        sx={{
          borderRadius: 1,
          bgcolor: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1.5,
        }}
      >
        {/* LEFT SIDE: Action Buttons */}
        <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
          {buttons.map((btn, index) => {
            // RENDER FILE UPLOAD BUTTON
            if (btn.isFileUpload) {
              return (
                <Button
                  key={index}
                  variant={btn.variant || "contained"}
                  size="small"
                  component="label"
                  disabled={btn.disabled}
                  startIcon={btn.startIcon}
                  endIcon={btn.endIcon}
                >
                  {btn.label}
                  <input hidden accept={btn.acceptFiles} multiple type="file" onChange={btn.onFileUpload} />
                </Button>
              );
            }
            // RENDER STANDARD BUTTON
            return (
              <Button
                key={index}
                variant={btn.variant || "contained"}
                size="small"
                onClick={btn.onClick}
                disabled={btn.disabled}
                startIcon={btn.startIcon}
                endIcon={btn.endIcon}
                sx={{ display: btn.display }}
              >
                {btn.label}
              </Button>
            );
          })}
        </Box>

        {/* RIGHT SIDE: Dynamic Message Block */}
        {message && (
          <Tooltip 
            title={message.tooltip || ""} 
            placement="top" 
            arrow 
            disableHoverListener={!message.tooltip}
          >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 1,
              borderRadius: 1,
              bgcolor: getMessageStyles(message.type).bg,
            }}
          >
            {getMessageStyles(message.type).icon}
            <Typography variant="body2" sx={{ color: "#333", fontWeight: 500 }}>
              {message.msg}
            </Typography>
            {message.linkText && (
              <Link
                component="button"
                variant="body2"
                onClick={message.onLinkClick}
                sx={{ fontWeight: 600, ml: 0.5, textDecoration: "none" }}
              >
                {message.linkText}
              </Link>
            )}
          </Box>
          </Tooltip>
        )}
      </Paper>
    </Box>
  );
}