// src/pages/RD/features/System_Administration/pages/MonthReport.tsx

import { Box, Paper, Typography, Avatar, Divider } from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import AssessmentIcon from "@mui/icons-material/Assessment";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";

export default function MonthReport() {
  // --- Handlers ---
  const handleDownload = () => {
    console.log("Initiating Month Report download...");
    // Future implementation: Trigger API call to fetch and download the report
  };

  // --- Configurations for Lego Blocks ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Download Report",
      variant: "contained",
      startIcon: <FileDownloadIcon />,
      onClick: handleDownload,
    },
  ];

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 4, background: "#fff", minHeight: "60vh" }}>
        
        {/* Enterprise Information Card Wrapper */}
        <Box 
          sx={{ 
            maxWidth: 650, // Constrain the width so it doesn't stretch awkwardly
            border: "1px solid #E1E4E8", 
            borderRadius: 2, 
            p: 4,
            bgcolor: "#fafafa" 
          }}
        >
          {/* Header Section with Icon and Text */}
          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2.5 }}>
            <Avatar 
              sx={{ 
                bgcolor: "rgba(24, 144, 255, 0.1)", // Subtle enterprise blue background
                color: "#1890ff", 
                width: 56, 
                height: 56 
              }}
            >
              <AssessmentIcon fontSize="large" />
            </Avatar>
            
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: "#333", mb: 0.5 }}>
                System Monthly Report
              </Typography>
              <Typography variant="body2" sx={{ color: "#666", lineHeight: 1.6 }}>
                Export a comprehensive overview of system activities, user operation logs, and performance metrics for the current billing cycle. This data is securely compiled from your database.
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 3, borderColor: "#E1E4E8" }} />

          {/* Action Section with Context */}
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {/* Your global CTA component */}
              <CTASection buttons={CTA_BUTTONS} />
              
              {/* Helper text adds to the "Enterprise" feel */}
              <Typography variant="caption" sx={{ color: "#999" }}>
                Format: .XLSX 
                Approx. Size: 2.5 MB
              </Typography>
            </Box>
          </Box>
          
        </Box>

      </Paper>
    </Box>
  );
}